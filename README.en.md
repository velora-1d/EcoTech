<p align="center">
  <img src="docs/assets/velora-logo.jpg" alt="Velora ID" width="180" />
</p>

[Bahasa Indonesia](README.md) | [English](README.en.md)

# Velora EcoTech SmartWaste

## Overview

Support waste management, environmental education, and rewards programs.

Velora ID, Your Digital Solution Partner. Bandung, Indonesia.

## Features

- Homepage, guides, and service information

- Waste camera/identification flow with AI integration

- Rewards and leaderboard

- Complaints and account management

## Application previews

These screenshots show the running application with local demo data or sample content bundled in the repository. They do not verify live payment, messaging, AI, or production integrations.

### Dashboard / homepage

![Velora EcoTech SmartWaste: Dashboard / homepage](docs/assets/overview.png)

### Main feature

![Velora EcoTech SmartWaste: Main feature](docs/assets/feature-main.png)

### Results / data management

![Velora EcoTech SmartWaste: Results / data management](docs/assets/feature-result.png)

[Verification notes](docs/VERIFICATION.md) · [Asset sources](docs/ASSET-SOURCES.md)

## Tech stack

![Velora EcoTech SmartWaste: stack](docs/assets/stack-diagram.png)

| Component | Manifest version/range |
|---|---|
| `next` | `^15.1.4` |
| `react` | `^19.0.0` |
| `typescript` | `^5.7.2` |
| `tailwindcss` | `^3.4.17` |
| `drizzle-orm` | `^0.45.2` |
| `pg` | `^8.13.1` |

## System requirements

Use Node.js and a package manager compatible with package.json and the lockfile. The local preview environment used Node.js 26.15.0; dependency failures remain documented rather than treated as compatibility guarantees.

- A separate development/test database and local storage; configure external services only for the features you use.

## Installation

```bash
npm ci
cp .env.example .env
```

## Environment

Review the complete .env.example before starting. Keep credentials out of Git and use a dedicated test database. Key settings include:

- `DATABASE_URL`

- `SESSION_SECRET`

- `NEXT_PUBLIC_APP_URL`

- `AI_API_KEY`

- `R2_BUCKET_NAME`

Optional storage, messaging, payment, and AI settings are described in the template. Enable only the integrations needed for your deployment.

## Database setup

Prepare a separate empty database. Review migrations, schemas, and seeders before running them; keep a baseline/backup so demo changes can be restored.

```bash
npm run db:migrate
```

Create demo users through the supported signup/seeder/provisioning flow and verify their roles. Never use production records for screenshots or run a reset/fresh seeder against a populated production database.

## Running the application

```bash
npm run dev
```

Use the local address printed by the development server. Sign in with an account created in your test environment to view protected screens.

## Testing and verification

```bash
npm run build
```

The commands above are available checks, not a claim that every check passed. Use an isolated test database. Actual preview results, runtime blockers, and checks performed in this session are recorded in the verification notes.

## Deployment

Build the application and use the deployment adapter/configuration committed to this repository. Configure environment variables in the hosting platform, protect secrets, enable HTTPS, and test authentication, data access, and integrations in staging before production.

## Troubleshooting

- Database driver missing: match the installed extension/driver to the connection configuration and test environment.

- Missing table/column: check migration consistency with the current schema on an empty demo database.

- Login loads but the dashboard fails: check the account, roles, session, tenant configuration, and database access.

- Images or CSS fail to load: check the build, public/storage, asset sources, and CDN connectivity.

## License and attribution

[COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) contains draft commercial terms with status PENDING OWNER APPROVAL. Preserve applicable open-source licenses and the notices in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Third-party product names and logos remain the property of their owners. Commercial pricing and marketing approval remain pending; documentation is not a legal or security certification.

## Support

Velora ID, Bandung, Indonesia.

- Website: https://ve-lora.my.id

- GitHub: https://github.com/velora-1d

- WhatsApp: https://wa.me/6285117776596

- Email: velora648@gmail.com
