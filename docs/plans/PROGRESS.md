# Development Progress

> Durable handoff for Claude sessions. Update this file before stopping work or switching features.

## Current status

- **Last updated:** 2026-12-14
- **Active phase:** Implement -> Verify
- **Active feature:** Product detail API and frontend product detail integration
- **Status:** Product detail now uses numeric IDs, the API specification matches `/api/products/{productId}`, response ordering is explicit across API DTOs, the frontend detail page loads the real product API, and the frontend production build now passes. Phase 1 testing is scoped to `ProductServiceTest`; the test was created but has not been executed yet. Reviews and rating data remain mock until the separate Reviews API is implemented.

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
- Backend `mvnw.cmd compile` passed on 2026-12-13 after product detail mapping and response ordering changes. The earlier MapStruct category warning was resolved by mapping `category.parentId` explicitly; Maven still emitted the same non-blocking 401 metadata warnings.
- Focused Oxlint passed with no output for the changed product detail, route, card, cart, order, and hero files.
- Frontend `npm run build` was rerun after product detail integration and was initially blocked by unrelated existing errors in `useChat.ts`, auth pages, and missing auth/common modules. Those import and unused-variable errors were fixed without changing behavior; `npm run build` passed on 2026-12-13. Vite emitted only a non-blocking chunk-size warning.
- Frontend `npm run build` was run after the full catalog/ProductListPage integration; it remained blocked by existing TypeScript errors in `useChat.ts`, `ProductCard.tsx`, `NotFoundPage.tsx`, and `RegisterPage.tsx`. No TypeScript errors were reported for the changed catalog, filter, navigation, or ProductListPage files.
- Focused Oxlint completed for the changed catalog/filter files with one existing-style `react(set-state-in-effect)` warning in `ProductFilterBar.tsx` and no errors.
- No frontend automated test script exists yet; frontend `npm run build` is now passing. Backend compile is passing, but no database-backed end-to-end test has been run.
- `ProductServiceTest` was added as the focused phase 1 test; it has not been run in this session because the developer will execute it from IntelliJ.
- Existing working-tree changes must be preserved.
- `.claude/settings.json` was not created; the protected-file hook is not active.

## Decisions and constraints

- Only `CUSTOMER` and `ADMIN` roles are in scope.
- Existing Flyway migrations V1 and V2 are immutable.
- Do not add Redux Toolkit, React Hook Form, Zod, Vitest, or other dependencies without a separate approval.
- Do not invent unresolved `TBD-*` business rules.
- Brand navigation/filtering will use `brandId`; the current `brands` schema/entity has no `slug`, so no brand slug migration is added in this checkpoint.
- Product detail URLs use the numeric product ID (`/products/:id` and `/api/products/{productId}`); product and category slugs remain available for catalog data and category URLs where the contract supports them.
- `@JsonPropertyOrder` is applied to all current API DTOs and common response wrappers so serialized JSON follows the declared contract order; the request filter is annotated too for consistency.
- Do not read or expose environment secrets.

## Next smallest step

Run `ProductServiceTest` from IntelliJ. If it passes, phase 1 backend testing is complete for the current scope. If IntelliJ reports a compilation or Mockito error, fix that focused test before moving to the next feature. Do not enable the hook unless a future session explicitly decides to configure `.claude/settings.json`.

## Relevant plans

- [Feature plan template](_feature-template.md)
- [Claude Code workflow guide](../huong_dan_lam_viec_voi_claude_code.md)
- [Project guide](../thi_t_l_p_claude_code_cho_shoe_e_commerce.md)
