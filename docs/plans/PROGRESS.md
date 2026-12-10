# Development Progress

> Durable handoff for Claude sessions. Update this file before stopping work or switching features.

## Current status

- **Last updated:** 2026-12-10
- **Active phase:** Implement -> Verify
- **Active feature:** Frontend integration for public product listing (`GET /api/products`)
- **Status:** Home's best-sellers section now loads products through Axios and TanStack Query. Shared `SpinningLoading` and `ErrorMessage` components are in place, and the eight local images under `src/assets/images` are wired into the Home hero/category sections plus the product-image fallback. The browser still exposes a pending backend CORS configuration for the Vite origin `http://localhost:5173`; the recommended manual next step is a global Spring MVC CORS configuration.

## Completed

- Read the project guide, SRS, use cases, ERD, API specification, architecture document, and current backend/frontend configuration.
- Identified current-versus-target discrepancies: Spring Boot 4.2.0 versus older documentation, missing frontend target dependencies, mock frontend services, and MariaDB-originated V1 versus MySQL target.
- Created root `CLAUDE.md`, project rules, commands, agents, root `.gitignore`, and the protected-file hook script.
- Created [docs/huong_dan_lam_viec_voi_claude_code.md](../huong_dan_lam_viec_voi_claude_code.md) as a practical Vietnamese workflow guide.
- Added `.claude/` and root `CLAUDE.md` to `.gitignore` at the user's request; the local harness is intentionally private.

## Verification

- Confirmed Git ignores `.claude/hooks/protect-files.ps1` and `CLAUDE.md`.
- Frontend `npm run lint` was run from `frontend/shoe-ecommerce`; it exited with code 1 and the command wrapper could not parse the emitted JSON output. Running the installed Oxlint binary directly reported only existing warnings, and the changed integration files passed a focused Oxlint run with no output.
- Frontend `npm run build` was run from `frontend/shoe-ecommerce`; it exited with code 1 because of existing errors in `useChat.ts`, `ProductCard.tsx`, `NotFoundPage.tsx`, and `RegisterPage.tsx`. No errors were reported for the new API/query integration files or the Home image/shared-component changes.
- A focused Oxlint run passed with no output for the new shared components, Home image changes, and product API fallback.
- No application build or test has passed end-to-end yet.
- Existing working-tree changes must be preserved.
- `.claude/settings.json` was not created; the protected-file hook is not active.

## Decisions and constraints

- Only `CUSTOMER` and `ADMIN` roles are in scope.
- Existing Flyway migrations V1 and V2 are immutable.
- Do not add Redux Toolkit, React Hook Form, Zod, Vitest, or other dependencies without a separate approval.
- Do not invent unresolved `TBD-*` business rules.
- Do not read or expose environment secrets.

## Next smallest step

Use the workflow in the new Claude Code guide for the first real feature. If application verification is needed, run the narrow frontend lint/build and backend test checks from their own directories. Do not enable the hook unless a future session explicitly decides to configure `.claude/settings.json`.

## Relevant plans

- [Feature plan template](_feature-template.md)
- [Claude Code workflow guide](../huong_dan_lam_viec_voi_claude_code.md)
- [Project guide](../thi_t_l_p_claude_code_cho_shoe_e_commerce.md)
