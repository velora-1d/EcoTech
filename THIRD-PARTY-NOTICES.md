# Third-Party Open-Source Notices

Eco Tech includes and depends on the following third-party open-source packages. All rights, copyrights, and licenses belong to their respective authors and maintainers.

| Package | Version Range | License | Purpose |
|---|---|---|---|
| `next` | `^15.1.4` | MIT | Fullstack React framework (App Router, Server Actions) |
| `react` / `react-dom` | `^19.0.0` | MIT | UI rendering library |
| `drizzle-orm` | `^0.45.2` | Apache-2.0 | Type-safe SQL ORM for PostgreSQL |
| `drizzle-kit` | `^0.31.10` | Apache-2.0 | Schema migration and push CLI (dev) |
| `pg` | `^8.13.1` | MIT | PostgreSQL client for Node.js |
| `@aws-sdk/client-s3` | `^3.1076.0` | Apache-2.0 | S3 / Cloudflare R2 object storage client |
| `zod` | `^3.24.1` | MIT | Runtime schema validation |
| `tailwindcss` | `^3.4.17` | MIT | Utility-first CSS framework (dev) |
| `postcss` / `autoprefixer` | `^8.5.16` / `^10.4.20` | MIT | CSS post-processing (dev) |
| `typescript` | `^5.7.2` | Apache-2.0 | Static type checker (dev) |
| `eslint` / `eslint-config-next` | `^9.17.0` / `^15.1.4` | MIT | Code linting (dev) |
| `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` | Various | MIT | TypeScript type definitions (dev) |

## External Services & APIs
- **Wilayah Indonesia API (emsifa.com):** Public Indonesian administrative region data proxied via `/api/regions/[...slug]`.
- **OpenAI-Compatible Vision API:** Configurable via `AI_API_BASE` and `AI_API_KEY` for waste image classification.
- **Cloudflare R2 / S3-Compatible Storage:** Configurable via `R2_*` environment variables for complaint evidence uploads.
