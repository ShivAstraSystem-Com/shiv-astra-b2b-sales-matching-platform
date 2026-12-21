import { execFile } from 'child_process';
import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { promisify } from 'util';
import * as dotenv from 'dotenv';
import { isDemoMode } from './demo-mode';

dotenv.config();

const execFileAsync = promisify(execFile);

const PROJECT_ROOT = process.cwd();
const BACKUPS_DIR = path.resolve(PROJECT_ROOT, 'backups', 'local');
const UPLOADS_DIR = path.resolve(PROJECT_ROOT, 'public', 'uploads');
const ENV_FILE = path.resolve(PROJECT_ROOT, '.env');

const SAFE_BACKUP_ID_RE = /^[a-zA-Z0-9_-]{3,120}$/;

function resolveSafeBackupPath(backupId: string): string {
    if (!SAFE_BACKUP_ID_RE.test(backupId)) {
        throw new Error('Invalid backup identifier.');
    }
    const resolved = path.resolve(BACKUPS_DIR, backupId);
    if (!resolved.startsWith(BACKUPS_DIR + path.sep)) {
        throw new Error('Invalid backup path.');
    }
    return resolved;
}

function assertBackupAllowed(): void {
    if (isDemoMode()) {
        throw new Error('Backup create/restore/delete operations are disabled in Demo Mode.');
    }
}

interface BackupManifest {
    backupId: string;
    createdAt: string;
    name: string;
    dbPathActive: string;
    uploadsPathActive: string;
    includes: string[];
    sizes: {
        db: number;
        uploads: number;
        total: number;
    };
    counts: {
        pages?: number;
        sections?: number;
    };
    warnings: string[];
}

export class BackupManager {
    static async init() {
        if (!existsSync(BACKUPS_DIR)) {
            await fs.mkdir(BACKUPS_DIR, { recursive: true });
        }
    }

    static async createBackup(name: string, _isAuto = false): Promise<string> {
        assertBackupAllowed();
        await this.init();

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const sanitizedName = name.replace(/[^a-zA-Z0-9-_]/g, '_').slice(0, 60) || 'backup';
        const backupId = `${timestamp}__${sanitizedName}`;
        const backupPath = resolveSafeBackupPath(backupId);

        await fs.mkdir(backupPath);
        await fs.mkdir(path.join(backupPath, 'db'));
        await fs.mkdir(path.join(backupPath, 'uploads'));
        await fs.mkdir(path.join(backupPath, 'env'));

        const warnings: string[] = [];
        let dbSize = 0;
        let uploadsSize = 0;

        // 1. Database Backup (safe execFile without shell interpolation)
        try {
            const dumpPath = path.join(backupPath, 'db', 'dump.backup');
            const dbUrl = process.env.DATABASE_URL;
            if (!dbUrl) throw new Error('DATABASE_URL is not defined');

            await execFileAsync('pg_dump', [dbUrl, '-Fc', '-f', dumpPath]);

            const stats = await fs.stat(dumpPath);
            dbSize = stats.size;
        } catch (error: any) {
            warnings.push('Database dump failed: ' + error.message);
        }

        // 2. Uploads Backup
        try {
            if (existsSync(UPLOADS_DIR)) {
                await fs.cp(UPLOADS_DIR, path.join(backupPath, 'uploads'), { recursive: true });
                const getDirSize = async (dir: string): Promise<number> => {
                    const files = await fs.readdir(dir, { withFileTypes: true });
                    let size = 0;
                    for (const file of files) {
                        const filePath = path.join(dir, file.name);
                        if (file.isDirectory()) {
                            size += await getDirSize(filePath);
                        } else {
                            const stats = await fs.stat(filePath);
                            size += stats.size;
                        }
                    }
                    return size;
                };
                uploadsSize = await getDirSize(path.join(backupPath, 'uploads'));
            } else {
                warnings.push('Uploads directory not found');
            }
        } catch (error: any) {
            warnings.push('Uploads copy failed: ' + error.message);
        }

        // 3. Env Key Inventory (values stripped completely — never snapshot secrets)
        try {
            if (existsSync(ENV_FILE)) {
                const envContent = await fs.readFile(ENV_FILE, 'utf-8');
                const keysOnly = envContent
                    .split('\n')
                    .map((line) => line.trim())
                    .filter((line) => line && !line.startsWith('#') && line.includes('='))
                    .map((line) => `${line.split('=')[0].trim()}=<REDACTED>`)
                    .join('\n');
                await fs.writeFile(path.join(backupPath, 'env', '.env.keys'), keysOnly);
            } else {
                warnings.push('.env file not found');
            }
        } catch (error: any) {
            warnings.push('Env key inventory failed: ' + error.message);
        }

        // 4. Manifest
        const manifest: BackupManifest = {
            backupId,
            createdAt: new Date().toISOString(),
            name: sanitizedName,
            dbPathActive: 'DATABASE_URL',
            uploadsPathActive: 'public/uploads',
            includes: ['db', 'uploads', 'env-keys'],
            sizes: {
                db: dbSize,
                uploads: uploadsSize,
                total: dbSize + uploadsSize,
            },
            counts: { pages: 0 },
            warnings,
        };

        await fs.writeFile(path.join(backupPath, 'manifest.json'), JSON.stringify(manifest, null, 2));
        await this.pruneBackups();
        return backupId;
    }

    static async listBackups(): Promise<BackupManifest[]> {
        await this.init();
        const backups = await fs.readdir(BACKUPS_DIR);
        const manifests: BackupManifest[] = [];

        for (const backupId of backups) {
            if (!SAFE_BACKUP_ID_RE.test(backupId)) continue;
            try {
                const manifestPath = path.join(resolveSafeBackupPath(backupId), 'manifest.json');
                if (existsSync(manifestPath)) {
                    const content = await fs.readFile(manifestPath, 'utf-8');
                    manifests.push(JSON.parse(content));
                }
            } catch {
                // Skip invalid entries
            }
        }

        return manifests.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    static async restoreBackup(backupId: string): Promise<boolean> {
        assertBackupAllowed();
        const backupPath = resolveSafeBackupPath(backupId);
        if (!existsSync(backupPath)) {
            throw new Error('Backup not found');
        }

        await this.createBackup(`SAFETY_BEFORE_RESTORE_${backupId}`, true);

        const dumpPath = path.join(backupPath, 'db', 'dump.backup');
        const dbUrl = process.env.DATABASE_URL;
        if (!dbUrl) throw new Error('DATABASE_URL is not defined');

        if (existsSync(dumpPath)) {
            await execFileAsync('pg_restore', ['--clean', '--if-exists', '-d', dbUrl, dumpPath]);
        } else {
            const fallbackSqlPath = path.join(backupPath, 'db', 'dump.sql');
            if (!existsSync(fallbackSqlPath)) {
                throw new Error('DB Dump not found in backup');
            }
            await execFileAsync('psql', [dbUrl, '-f', fallbackSqlPath]);
        }

        const sourceUploads = path.join(backupPath, 'uploads');
        if (existsSync(sourceUploads)) {
            await fs.rm(UPLOADS_DIR, { recursive: true, force: true });
            await fs.mkdir(UPLOADS_DIR, { recursive: true });
            await fs.cp(sourceUploads, UPLOADS_DIR, { recursive: true });
        }

        return true;
    }

    static async deleteBackup(backupId: string): Promise<boolean> {
        assertBackupAllowed();
        const backupPath = resolveSafeBackupPath(backupId);
        if (!existsSync(backupPath)) {
            throw new Error(`Backup not found: ${backupId}`);
        }

        await fs.rm(backupPath, { recursive: true, force: true, maxRetries: 3, retryDelay: 500 });
        if (existsSync(backupPath)) {
            throw new Error('Failed to delete backup directory.');
        }
        return true;
    }

    static async pruneBackups() {
        const backups = await this.listBackups();
        const MAX_BACKUPS = 15;
        const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
        const now = Date.now();

        const sorted = backups.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        const last15Ids = new Set(sorted.slice(0, MAX_BACKUPS).map((b) => b.backupId));

        for (const backup of sorted) {
            const age = now - new Date(backup.createdAt).getTime();
            if (!last15Ids.has(backup.backupId) && age >= MAX_AGE_MS) {
                const safePath = resolveSafeBackupPath(backup.backupId);
                await fs.rm(safePath, { recursive: true, force: true });
            }
        }
    }
}
