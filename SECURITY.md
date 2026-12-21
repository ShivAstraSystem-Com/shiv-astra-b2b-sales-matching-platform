# Security Policy

## Reporting a Vulnerability
If you discover a security vulnerability in this repository, please report it privately to the repository maintainers (or via GitHub Private Vulnerability Reporting once enabled by the organization). Do **not** open a public GitHub issue with exploit details.

Please include:
- A concise description of the issue and affected component/route.
- Steps to reproduce in an isolated local demo environment.
- Suggested remediation if available.

## Security Expectations for Self-Hosting
- Always set a strong random `JWT_SECRET` (at least 32 characters).
- Never enable `DEMO_MODE=true` in production (`NODE_ENV=production` actively refuses demo auth and demo seeding).
- Configure `N8N_WEBHOOK_SECRET` and `ELEVENLABS_WEBHOOK_SECRET` before exposing inbound webhook endpoints.
- Restrict `/admin/*` access via verified HTTPS + Cloudflare Access (`TRUST_CLOUDFLARE_ACCESS=true` with explicit `MASTER_ADMIN_EMAILS` / `ADMIN_EMAILS` allowlists) or an external identity provider.
- Review [docs/SECURITY_RELEASE_REPORT.md](docs/SECURITY_RELEASE_REPORT.md) for current hardening status and known limitations.
