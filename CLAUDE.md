# CLAUDE.md - netflix-clone-frontend

Read `AGENT.md` first: it holds the project rules. At the start of every session read `../llm-wiki/index.md` and `../llm-wiki/wiki/status.md`. They are a short, current summary of the project and cost far fewer tokens than the full brief. Read `../netflix-clone-agent-prompt.md` only when the wiki has no answer or looks wrong. Work only on the current version and step.

When a step, decision or version is finished, update the wiki as described in `../llm-wiki/CLAUDE.md`.

## Commands

Run from this directory. Node 22 or newer is required.

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` (http://localhost:5173, `/api` is proxied to the backend on 8080) |
| Tests once | `npm test` |
| Tests in watch mode | `npm run test:watch` |
| One test file | `npx vitest run src/features/auth/LoginForm.test.tsx` |
| Type check and build | `npm run build` |
| Lint | `npm run lint` |
| Generate API types | `npm run gen:api` (the backend must be running on 8080) |

## Conventions

- TypeScript is strict. Do not use `any`.
- `src/api/schema.d.ts` is generated from the backend OpenAPI document. Never edit it or write API types by hand.
- Every HTTP request in a test needs an MSW handler. A request without a handler fails the test. Shared handlers live in `src/test/handlers.ts`, test specific ones use `server.use(...)`.
- Components get server data through TanStack Query hooks in `src/features/<feature>/`, not through `fetch` inside components.
- Test names describe behavior and use Given / When / Then comments.
- Styling uses Tailwind classes only. The mobile app will use the same class names through NativeWind.
- The project uses TypeScript 7. `openapi-typescript` needs TypeScript 5, so `gen:api` runs it through `npx` with its own TypeScript. Do not add it to the dependencies.

## Commit gate

Do not run `git commit` or `git push` until the user says so. When asked to "prepare the commit", run the `mattpocock-skills:code-review` skill first, then write the commit messages and descriptions and wait for approval. Details are in `AGENT.md`.

## Before you finish a step

1. `npm test`, `npm run build` and `npm run lint` all pass.
2. The summary for the user lists what was done and what is next, then waits for approval.
