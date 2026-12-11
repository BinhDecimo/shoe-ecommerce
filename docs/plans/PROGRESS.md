# Development Progress

> Durable handoff for Claude sessions. Update this file before stopping work or switching features.

## Current status

- **Last updated:** 2026-12-11
- **Active phase:** Implement -> Verify
- **Active feature:** Catalog specification APIs and frontend catalog loading
- **Status:** Backend lookup APIs and dynamic product filtering are implemented. Frontend catalog API types, Axios lookup functions, TanStack Query hooks, real Header navigation, URL-synchronized product filters, real ProductListPage data, loading/error states, and backend pagination metadata are now wired. Remaining work is end-to-end browser verification and cleanup of pre-existing frontend build errors.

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
- Backend `mvnw.cmd compile` passed on 2026-12-11 after the ProductService refactor. Maven emitted non-blocking 401 metadata warnings for two configured remote repositories.
- Frontend `npm run build` was run after the full catalog/ProductListPage integration; it remained blocked by existing TypeScript errors in `useChat.ts`, `ProductCard.tsx`, `NotFoundPage.tsx`, and `RegisterPage.tsx`. No TypeScript errors were reported for the changed catalog, filter, navigation, or ProductListPage files.
- Focused Oxlint completed for the changed catalog/filter files with one existing-style `react(set-state-in-effect)` warning in `ProductFilterBar.tsx` and no errors.
- No application build or test has passed end-to-end yet.
- Existing working-tree changes must be preserved.
- `.claude/settings.json` was not created; the protected-file hook is not active.

## Decisions and constraints

- Only `CUSTOMER` and `ADMIN` roles are in scope.
- Existing Flyway migrations V1 and V2 are immutable.
- Do not add Redux Toolkit, React Hook Form, Zod, Vitest, or other dependencies without a separate approval.
- Do not invent unresolved `TBD-*` business rules.
- Brand navigation/filtering will use `brandId`; the current `brands` schema/entity has no `slug`, so no brand slug migration is added in this checkpoint.
- Product `slug` and category `slug` remain the human-readable identifiers for product/category URLs and filters where the contract supports them.
- Do not read or expose environment secrets.

## Next smallest step

Use the workflow in the new Claude Code guide for the first real feature. If application verification is needed, run the narrow frontend lint/build and backend test checks from their own directories. Do not enable the hook unless a future session explicitly decides to configure `.claude/settings.json`.

## Relevant plans

- [Feature plan template](_feature-template.md)
- [Claude Code workflow guide](../huong_dan_lam_viec_voi_claude_code.md)
- [Project guide](../thi_t_l_p_claude_code_cho_shoe_e_commerce.md)
