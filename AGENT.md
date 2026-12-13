# AGENT.md - netflix-clone-frontend

Rules for any coding agent working in this repository. Project goal: learn Netflix's real architecture step by step. The main goal is learning, not shipping. The backend lives in `../netflix-clone-backend` and defines the API contract through OpenAPI.

The full brief is `../netflix-clone-agent-prompt.md`. The task board is https://github.com/users/bilalbyg/projects/1.

## Working rules

1. **One step at a time.** Finish a step, summarize it, wait for approval.
2. **Plan before code.** Present a short plan first: which tests, which components, why.
3. **Explain the why.** A new library or pattern needs an ADR in `docs/decisions/` with the problem, the alternatives and the reason.
4. **Do not assume.** If a decision is not in the brief, list the options with pros and cons and ask.
5. **Ask before changing a decision** in the decisions table of the brief.
6. **A feature starts after its backend API is stable.** Regenerate types with `npm run gen:api` before using a new endpoint.

## TDD

Red, Green, Refactor.

1. **Red:** write a failing test and run it. Show that it really fails.
2. **Green:** write the simplest code that passes.
3. **Refactor:** clean up while the tests stay green.

- No production code without a test.
- Test behavior the user sees, with React Testing Library queries by role and text, not implementation details.
- Mock the network with MSW only. Do not mock `fetch` directly.
- Browser flows such as register, pick a profile, open a film and watch are covered by Playwright in `e2e/`.

## Git rules

Commit history must show the TDD cycle: a `test` commit, then a `feat` commit, then an optional `refactor` commit.

Commit messages:
- Written in English.
- Format: `type: description`, for example `test: add failing test for login form validation`.
- **No parentheses anywhere in the message.** That also means no scope, so write `feat: add profile picker` and not `feat(profiles): ...`.
- The description says what was done, in the imperative mood, so a reader understands the change without opening the diff. Add a body when the why is not obvious.
- The type must match the real change:

| Type | Use for |
|---|---|
| `feat` | New behavior for users |
| `test` | Adding or changing tests only |
| `fix` | Fixing a bug |
| `refactor` | Restructuring without behavior change |
| `docs` | Documentation and ADRs |
| `chore` | Build, dependencies, tooling, configuration |
| `perf` | Performance improvement |
| `ci` | CI configuration |

- Reference the issue with a number such as `#15` in the body or as the last line: `Closes #15` closes it on the commit that finishes the issue. Keep that line free of parentheses too.
- **Never create a commit until the user says so.** "Prepare the commit" means: run the `mattpocock-skills:code-review` skill on the pending changes, fix or report its findings, and write the commit messages and descriptions, then wait. Only "commit it" (or similar) from the user triggers `git commit`. Never push without being asked either.
- Never commit `.env` files or secrets.

Versions: when a version is complete, update `CHANGELOG.md` and create a tag such as `v1.0.0`.

## Definition of done for a step

- `npm test`, `npm run build` and `npm run lint` pass.
- API types are generated from the current OpenAPI document.
- `docs/architecture.md` updated when structure changed, ADR written for new decisions.
- Task board card moved: Backlog, Plan bekliyor, Kırmızı, Yeşil, İncelemede, Bitti.
