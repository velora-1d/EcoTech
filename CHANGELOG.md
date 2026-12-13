## 2026-12-14 — Bilingual documentation and feature previews

- Added matching Indonesian/English README files with language links and the owner logo.
- Added three browser captures of actual feature screens with route, revision and SHA-256 evidence.
- Updated verification notes; production integrations and prior QA/legal status remain unverified.

# Changelog

## Unreleased - 2026-12-13

- Add a local UI preview, a manifest-based stack diagram, asset sources, and verification evidence to the commercial README.
- Keep deployment, ZIP packaging, remote push, and final commercial terms pending.

All notable changes to **Eco Tech** are documented in this file.

## [1.0.0] - 2026-12-13

### Security Hardening
- Removed hardcoded `SESSION_SECRET` production fallback in `lib/session.ts`; production now requires an explicit strong `SESSION_SECRET` and validates session payload structure.
- Removed hardcoded `admin123` fallback password for environment-based admin login in `app/actions.ts`; env-admin login is disabled unless `ADMIN_PASSWORD` is explicitly configured and verified with timing-safe comparison.
- Hardened AI vision endpoint (`analyzeTrashImage`) with image size/magic-byte validation, `https://` endpoint validation, 30-second fetch timeout, Zod response schema validation, active category verification, and sanitized error messages.
- Fixed race conditions in `redeemReward` and `approveDisposal` using atomic conditional updates (`stock > 0`, `points >= cost`, `status = 'pending'`) inside database transactions, plus UUID validation, reward expiration checks, and `crypto.randomBytes` voucher codes.
- Hardened file uploads (`lib/upload.ts`, `lib/s3.ts`, `createComplaint`) by removing the hardcoded fallback bucket name, enforcing JPEG/PNG/WebP magic-byte verification, sanitizing object keys, and matching `ContentType` to the detected image format.
- Added `env-admin` guard on `/pengaduan` page to prevent invalid UUID queries and added a 10-second timeout + error handling on `/api/regions/[...slug]`.
- Sanitized `.env.example` by removing default weak passwords and personal staging URLs.

### Documentation & Licensing
- Added `COMMERCIAL-LICENSE.md`, `THIRD-PARTY-NOTICES.md`, `VERSION`, and `CHANGELOG.md`.
- Updated `README.md` with accurate tech stack, security configuration, QA commands, deployment guide, and Velora ID support contacts.
