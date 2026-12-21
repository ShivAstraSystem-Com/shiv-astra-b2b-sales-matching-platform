import { execFile } from 'child_process';
import { promisify } from 'util';
import { isDemoMode } from './demo-mode';

const execFileAsync = promisify(execFile);

interface GitCommit {
    hash: string;
    shortHash: string;
    message: string;
    author: string;
    date: string;
    filesChanged: number;
}

interface GitStatus {
    hasChanges: boolean;
    changedFiles: number;
    branch: string;
}

export class GitManager {
    static async createCommit(message: string): Promise<{ success: boolean; hash?: string; error?: string }> {
        if (isDemoMode()) {
            return { success: false, error: 'Git commit/push operations are disabled in Demo Mode.' };
        }
        try {
            const cleanMessage = message.trim().slice(0, 200);
            if (!cleanMessage) {
                return { success: false, error: 'Commit message is required.' };
            }

            const status = await this.getStatus();
            if (!status.hasChanges) {
                return { success: false, error: 'No changes to commit' };
            }

            await execFileAsync('git', ['add', '.']);
            const { stdout: commitOut } = await execFileAsync('git', ['commit', '-m', cleanMessage]);
            const hashMatch = commitOut.match(/\[.*?\s+([a-f0-9]+)\]/);
            const hash = hashMatch ? hashMatch[1] : 'unknown';

            await execFileAsync('git', ['push']);
            return { success: true, hash };
        } catch (error: any) {
            if (error.code === 'ENOENT' || error.code === 127) {
                return { success: false, error: 'Git not available in this environment' };
            }
            return { success: false, error: error.message };
        }
    }

    static async getRecentCommits(limit = 10): Promise<GitCommit[]> {
        try {
            const safeLimit = Math.max(1, Math.min(50, Math.floor(Number(limit) || 10)));
            const { stdout } = await execFileAsync('git', [
                'log',
                `-${safeLimit}`,
                '--format=%H|%h|%s|%an|%ai|',
                '--shortstat',
            ]);

            const commits: GitCommit[] = [];
            const lines = stdout.trim().split('\n');
            let i = 0;
            while (i < lines.length) {
                const commitLine = lines[i];
                if (!commitLine) {
                    i++;
                    continue;
                }
                const [hash, shortHash, message, author, date] = commitLine.split('|');
                let filesChanged = 0;
                if (i + 1 < lines.length && lines[i + 1].includes('file')) {
                    const filesMatch = lines[i + 1].match(/(\d+) files? changed/);
                    filesChanged = filesMatch ? parseInt(filesMatch[1], 10) : 0;
                    i += 2;
                } else {
                    i++;
                }
                commits.push({
                    hash,
                    shortHash,
                    message,
                    author,
                    date: new Date(date).toLocaleString(),
                    filesChanged,
                });
            }
            return commits;
        } catch {
            return [];
        }
    }

    static async getStatus(): Promise<GitStatus> {
        try {
            const { stdout: branchOut } = await execFileAsync('git', ['branch', '--show-current']);
            const { stdout: statusOut } = await execFileAsync('git', ['status', '--porcelain']);
            const lines = statusOut.trim().split('\n').filter(Boolean);
            return {
                hasChanges: lines.length > 0,
                changedFiles: lines.length,
                branch: branchOut.trim() || 'main',
            };
        } catch {
            return { hasChanges: false, changedFiles: 0, branch: 'main' };
        }
    }

    static async pullLatest(): Promise<{ success: boolean; error?: string }> {
        if (isDemoMode()) {
            return { success: false, error: 'Git pull operations are disabled in Demo Mode.' };
        }
        try {
            await execFileAsync('git', ['pull']);
            return { success: true };
        } catch (error: any) {
            if (error.code === 'ENOENT' || error.code === 127) {
                return { success: false, error: 'Git not available in this environment' };
            }
            return { success: false, error: error.message };
        }
    }
}
