# CoinPilot database backups

The GitHub Actions workflow `.github/workflows/supabase-backup.yml` creates a daily encrypted logical backup of the Supabase application database.

## One-time setup

In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `SUPABASE_DB_URL`: the database connection string from Supabase Dashboard → Project Settings → Database → Connection string. Use the direct connection string if available; otherwise use the session pooler connection string and its matching port/mode. Replace the password placeholder locally before saving. Never commit or paste this value into chat.
- `BACKUP_ENCRYPTION_PASSPHRASE`: a unique, randomly generated passphrase of at least 24 characters. Store it safely outside GitHub as well. Without it, encrypted backups cannot be opened.

Do not put either value in repository files, workflow YAML, issues, or pull requests.

## Schedule and retention

- Runs daily at 02:30 UTC.
- Can also be started manually from **Actions → Supabase encrypted database backup → Run workflow**.
- Uploads only the AES-256 encrypted archive as a GitHub Actions artifact.
- Artifacts are retained for 30 days. Download and store important backups in a separate secure location if longer retention is required.

## What's included and what's not

The archive contains logical PostgreSQL dumps for database roles, application schema, and table data as exported by the Supabase CLI. It is not a complete Supabase project backup. In particular, it does not back up Auth users, Storage object files, Edge Functions, project secrets/environment variables, or other managed platform configuration. Keep separate recovery/export procedures for those resources.

The workflow runs on GitHub-hosted runners and does not require Docker on the user's computer. The Supabase CLI uses the runner's Docker environment for database dump operations.

## Restore outline

1. Download the encrypted artifact from the successful workflow run.
2. On a trusted computer with GnuPG installed, decrypt it using the same passphrase:
   `gpg --output coinpilot-db-backup.tar.gz --decrypt coinpilot-db-<run-id>-<attempt>.tar.gz.gpg`
3. Extract the archive and review the SQL files before restoring.
4. Restore into the intended Supabase project using the current Supabase CLI restore guidance. Test restoration in a separate project first; do not run SQL against production without reviewing it.

A successful workflow run and a non-empty encrypted artifact confirm export and encryption completed; they do not prove a restore has been tested. A restore drill should be performed separately.
