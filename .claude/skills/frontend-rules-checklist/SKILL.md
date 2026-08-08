---
name: frontend-rules-checklist
description: Provides a full React/Next.js frontend engineering handbook reference — tech stack, project architecture, folder structure, naming conventions, UI rules, component rules, state management, API rules, auth, routing, forms/validation, error/loading/empty states, performance, accessibility, security, testing, git workflow, code review checklist, and docs standards. Only use this skill when the user explicitly asks for "the frontend rules", "the handbook", "the checklist", a specific section by name (e.g. "UI rules", "API rules", "routing rules"), or asks to generate/regenerate this reference. Do not trigger automatically just because a project involves frontend work — wait for an explicit request.
---

# Frontend Engineering Handbook
React + Next.js Development Standards

Only consult this skill when the user explicitly asks for it (see description). If the user asks for just one section (e.g. "API rules" or "just the tech stack"), return only that section — don't dump the whole handbook.

## 1. Tech Stack

| Area | Use | Avoid |
|---|---|---|
| Framework | Next.js App Router (SSR/SSG) | CRA / pure CSR SPA |
| Language | TypeScript | JavaScript for large apps |
| Styling | Tailwind CSS + CSS Modules | Inline styles as primary approach |
| UI Library | Radix UI / shadcn/ui | Random/unaudited UI kits |
| Forms | React Hook Form + Zod | Manual form state handling |
| Server State | React Query | `useEffect` fetching everywhere |
| Global State | Zustand | Redux unless actually required |
| API | Axios instance / fetch wrapper | API calls inside components |
| Icons | Lucide React | Multiple icon libraries mixed |
| Tables | TanStack Table | Custom-built large tables |
| Charts | Recharts | Heavy chart libs without need |
| Notifications | Sonner | Multiple toast libraries |
| Fonts | Self-hosted fonts | Direct third-party CDN linking |
| Testing | Vitest + Playwright | No testing |

## 2. Project Architecture

- Organize code by feature, not by file type alone.
- Keep business logic outside UI components.
- Build reusable components; avoid one-offs where a shared one would do.
- Avoid circular dependencies between modules.
- Shared logic belongs in common folders; feature-specific logic stays inside its feature folder.

## 3. Folder Structure

```
app/
components/
    ui/
    common/
    layout/
features/
    auth/
    events/
    submissions/
    people/
hooks/
services/
store/
schemas/
types/
utils/
constants/
assets/
```

- Shared components → `components/ui`
- Feature components → `features/*`
- `services/` only handles API calls — no business logic.
- `hooks/` only contains reusable logic — not one-off page state.
- Constants should never be duplicated across files.

## 4. Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Components | PascalCase | `EventCard.tsx`, `SubmissionTable.tsx` |
| Hooks | camelCase, `use` prefix | `useEvents.ts`, `useDebounce.ts` |
| Services | kebab/dot + `.service` | `event.service.ts`, `user.service.ts` |
| Functions | camelCase, verb-first | `fetchEvents()`, `createSubmission()` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_UPLOAD_SIZE`, `DEFAULT_PAGE_SIZE` |
| Types/Interfaces | PascalCase | `interface Event`, `type Submission` |

## 5. UI Rules

- One component = one responsibility; split when a component does more than one job.
- Prefer reusable components over one-off duplicates.
- Keep UI and logic separate (presentational vs. container/logic).
- Never hardcode colors or spacing — use design tokens.
- Use Tailwind consistently rather than mixing styling approaches.
- Every interactive element must have hover, focus, active, and disabled states.
- Every button and link must show `cursor: pointer` on hover; disabled buttons must show `cursor: not-allowed` (not pointer) and must not fire click handlers.
- Never leave a clickable element with the default `cursor: auto` — if it's interactive, the cursor must say so.
- Mark every required form field with a visible indicator (e.g. `*` plus an accessible "required" label) — not color alone, so it isn't lost for screen readers or colorblind users. Keep the symbol and placement consistent across the whole app.
- Every page must support loading, empty, error, and success states.
- Use `next/image` (or equivalent) for automatic optimization, resizing, and lazy loading — avoid raw `<img>` tags for content images.
- Set explicit `width`/`height` (or `aspect-ratio`) on every image to reserve space and prevent layout shift while it loads.
- Lazy-load offscreen images by default; only eagerly load above-the-fold/hero images.
- Show a placeholder while loading — blurred low-res placeholder or skeleton, never a blank gap.
- Serve modern formats (WebP/AVIF) with fallback, and responsive sizes (`srcset`)  instead of one oversized image for all viewports.
- Handle broken/failed image loads with a fallback image or graceful placeholder — never a broken-image icon.

## 6. Component Rules

- Components should ideally stay under ~250 lines.
- Extract repeated JSX into shared components.
- Avoid prop drilling beyond 2–3 levels — use composition or context instead.
- Prefer composition over inheritance.
- Avoid unnecessary props — don't over-parameterize a component "just in case".
- Memoize (`React.memo`, `useMemo`, `useCallback`) only after profiling shows a need — don't over-memoize by default.
- Keep components reusable rather than tightly coupled to one page's data shape.

## 7. State Management

**Local state** (`useState`) — modal open/close, dropdown, input value.

**Global state** (Zustand) — theme, sidebar, authentication, language. Reserve for true client/UI state only.

**Server state** (React Query) — events, users, profile, submissions, and any server-fetched data.

- Never duplicate React Query data into Zustand (or any global store) — the query cache is the source of truth for server data.
- Normalize store shape for related entities (avoid deeply nested duplicated objects) so updates don't require rewriting large trees.

## 8. API Rules

- Never call `fetch`/`axios` directly inside components — always go through a centralized API layer.
- One service per resource (e.g. `event.service.ts`).
- Use a shared Axios instance with base URL and interceptors.
- Handle errors centrally rather than duplicating try/catch UI in every component.
- Type every response (TypeScript interfaces or a schema validator like Zod) — don't trust the shape blindly.
- Validate request payloads before sending.
- Use environment variables for endpoints/keys — never hardcode, never expose secrets in frontend code.
- Implement request cancellation for abandoned/superseded requests.
- Debounce search-as-you-type requests to avoid race conditions and excess calls.
- Version and document API contracts; don't let frontend and backend silently drift out of sync.

**Store, loading, empty & Suspense specifics:**
- Keep server-fetched data in the query cache (React Query), not copied into global state.
- Every request needs a distinct loading indicator — prefer skeleton screens over spinners for content areas (less layout shift). Distinguish initial load (full skeleton) from background refetch (subtle inline indicator).
- Every list/collection needs an explicit empty state — differentiate "no data yet" vs. "no results for this filter/search" vs. "error occurred"; each needs its own message, not one generic blank state.
- Use `Suspense` boundaries for code-split routes/components so lazy chunks show a fallback instead of a blank screen; pair with error boundaries so a thrown fetch error is caught, not silent. Keep boundaries granular (per section) so one slow request doesn't blank the whole page.

## 9. Authentication & Authorization

**Authentication**
- Store tokens securely (httpOnly cookies preferred over localStorage where possible).
- Refresh expired tokens transparently.
- Logout clears all cached data (query cache + store), not just the token.
- Handle 401 responses globally (one interceptor, not per-request handling).
- Redirect to the originally intended page after login.

**Authorization**
- Protect routes with a shared guard/wrapper, not per-page ad hoc checks.
- Hide unauthorized menu items/actions in the UI.
- Backend is always the source of truth for permissions — frontend checks are UX only.
- Never rely on frontend-only permission checks for actual security.

## 10. Routing Rules

- Use Next.js App Router (or React Router config) — avoid scattering route strings across the app.
- Centralize route paths as constants, not repeated hardcoded strings.
- Lazy-load route-level components (code splitting) to keep the initial bundle lean.
- Keep page components thin — they compose smaller components, not hold all the logic.
- Add `loading.tsx`, `error.tsx`, and `not-found.tsx` (or equivalents) for every route tree.
- Define nested layouts (header/sidebar/footer) once at the route-tree level, not repeated per page.
- Add proper meta tags/title per route for SEO-relevant pages, especially with SSR/SSG.

## 11. Forms & Validation

Use React Hook Form + Zod.

- Validate before submit; show inline errors near the relevant field.
- Disable the submit button while submitting (prevent double-submit).
- Trim whitespace on text inputs before validation/submission.
- Preserve entered values after a validation error — never clear the form.
- Mark required fields consistently (see UI Rules).

## 12. Error, Loading & Empty States

**Loading** — skeleton screens for content; small inline loaders for background refetch; dedicated loaders for infinite scroll.

**Empty** — differentiate no data / no results (filtered) / no permission — each gets its own message and, where relevant, a next action.

**Error** — friendly user-facing messages; offer a retry action; log unexpected errors for diagnostics; never expose raw stack traces to the user.

## 13. Performance

- Lazy-load heavy components; use dynamic imports.
- Optimize images (proper sizing, modern formats, lazy loading offscreen).
- Virtualize long lists/tables.
- Debounce search and other high-frequency input handlers.
- Avoid unnecessary re-renders (see Component Rules).
- Monitor and optimize bundle size (code splitting, tree shaking, avoid duplicate deps).

## 14. Accessibility

- Full keyboard navigation for all interactive elements.
- Screen-reader support via semantic HTML and proper labels.
- Visible focus states on every focusable element.
- Color contrast meets WCAG AA (4.5:1 text, 3:1 large text/UI).
- Use ARIA only when semantic HTML isn't sufficient.

## 15. Security

- Never expose API keys or secrets in frontend code.
- Validate file uploads (type, size) both client- and server-side.
- Sanitize user input; escape HTML to prevent XSS.
- Apply CSRF protection where applicable.
- Never trust frontend validation alone — backend must re-validate everything.

## 16. Testing

- **Unit**: components, hooks, utilities.
- **Integration**: forms, API interactions.
- **End-to-end**: login, navigation, CRUD flows.
- **Accessibility**: axe-core.
- **Performance**: Lighthouse CI.

## 17. Git Workflow

Branches: `feature/login`, `feature/events`, `bugfix/sidebar`, `hotfix/api`

Commit prefixes: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `test:`, `chore:`

- Small, focused commits.
- One feature per PR.
- Clear, descriptive commit messages — never "fix stuff".

## 18. Code Review Checklist

- [ ] TypeScript passes
- [ ] ESLint passes
- [ ] No `console.log` left in
- [ ] Loading state exists
- [ ] Empty state exists
- [ ] Error state exists
- [ ] Responsive
- [ ] Accessible
- [ ] API errors handled
- [ ] Components reusable, not duplicated
- [ ] Documentation updated

## 19. Documentation Standards

Every feature should document: purpose, API endpoints, state management approach, permissions, business rules, and known limitations.

## 20. General Best Practices

- Keep code readable; prefer simplicity over cleverness.
- Follow DRY where it genuinely reduces duplication (not reflexively).
- Avoid premature optimization.
- Remove dead code and commented-out blocks.
- Use environment variables for all environment-specific config.
- Keep dependencies updated.
- Write maintainable code first, optimize second.
- Document non-obvious decisions.
- Leave the codebase better than you found it.

## Core Principles

1. Simplicity over complexity.
2. Reusability over duplication.
3. Accessibility by default.
4. Performance from the beginning.
5. Security is everyone's responsibility.
6. Consistency across the codebase.
7. Test critical functionality.
8. Maintainability over shortcuts.
9. Backend is the source of truth.
10. Build software for the next developer, not just yourself.

## Generating a document

If the user wants this as a shareable file, use the `docx` skill to produce a Word document with the requested section(s). Save to `/mnt/user-data/outputs/` and present it.
