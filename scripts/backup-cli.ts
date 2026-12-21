
import { BackupManager } from '../lib/backup-manager'
import { program } from 'commander'

program
    .name('backup-cli')
    .description('Manage local backups for ShivAstra Web')

program
    .command('create')
    .description('Create a new backup')
    .option('-n, --name <name>', 'Name of the backup', 'Manual Backup')
    .action(async (options) => {
        try {
            console.log('Starting Backup Process...')
            const id = await BackupManager.createBackup(options.name)
            console.log(`Backup created successfully: ${id}`)
            process.exit(0)
        } catch (error) {
            console.error('Backup failed:', error)
            process.exit(1)
        }
    })

program
    .command('list')
    .description('List all backups')
    .action(async () => {
        try {
            const backups = await BackupManager.listBackups()
            console.table(backups.map(b => ({
                ID: b.backupId,
                Name: b.name,
                Date: new Date(b.createdAt).toLocaleString(),
                'DB Size': (b.sizes.db / 1024 / 1024).toFixed(2) + ' MB',
                'Uploads Size': (b.sizes.uploads / 1024 / 1024).toFixed(2) + ' MB',
                Warnings: b.warnings.length
            })))
            process.exit(0)
        } catch (error) {
            console.error('List failed:', error)
            process.exit(1)
        }
    })

program
    .command('restore')
    .description('Restore a backup')
    .requiredOption('--id <id>', 'Backup ID to restore')
    .action(async (options) => {
        try {
            // Extra confirmation if interactive? CLI implies intentional.
            console.log(`WARNING: This will overwrite the current database and uploads.`)
            console.log(`Restoring ID: ${options.id}`)
            await new Promise(resolve => setTimeout(resolve, 2000)) // Safety pause

            await BackupManager.restoreBackup(options.id)
            console.log('Restore completed successfully.')
            process.exit(0)
        } catch (error) {
            console.error('Restore failed:', error)
            process.exit(1)
        }
    })

program
    .command('delete')
    .description('Delete a backup')
    .requiredOption('--id <id>', 'Backup ID to delete')
    .action(async (options) => {
        try {
            await BackupManager.deleteBackup(options.id)
            console.log(`Backup deleted successfully: ${options.id}`)
            process.exit(0)
        } catch (error) {
            console.error('Delete failed:', error)
            process.exit(1)
        }
    })

program.parse(process.argv)
