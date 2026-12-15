# FireUX development

Open [the workspace](../../fireux-mono.code-workspace) or the checkout in VS Code.
Use Vue Official and the App's generated Nuxt declarations. Maintain shared
[development tasks](../../.vscode/tasks.json) and [debug configurations](../../.vscode/launch.json)
directly. Stop the task or its terminal when finished.

From the repository root run `pnpm dev:fireux` or `pnpm dev:misebox`.
For focused checks use the consuming App directory.

```sh
pnpm --dir projects/fireux/fireux-app exec nuxt prepare
pnpm --dir projects/fireux/fireux-app exec vue-tsc --noEmit -p .nuxt/tsconfig.app.json
pnpm --dir projects/fireux/fireux-app exec tsc --noEmit -p .nuxt/tsconfig.server.json
pnpm --dir projects/fireux/fireux-app exec nuxt typecheck
pnpm --dir projects/fireux/fireux-app build
```

For Misebox use `projects/misebox/misebox-app`. The two project checks isolate
client and server diagnostics. [CI](../../.github/workflows/ci.yml) uses
frozen installs at the root and separately in Blank. Run with `CI=1` to
reproduce hosted lifecycle conditions. Each reference App's preparation gates
its own checks. Typecheck failures leave independent builds, lint and package
checks running and still fail the job. Use a clean checkout to confirm results
when local directories affect Nuxt discovery.

Run `pnpm exec eslint <paths>`
and `git diff --check` for affected source. Verify the actual workflow and
access boundaries separately. The [Core Firestore fixture](fixtures/core-firestore/README.md)
documents isolated local checks.

The former test runner, asset checks and release preflight are retired.
A local build does not establish release readiness. Follow the
[release gates](../../docs/roadmaps/fireux-priorities.md#release-and-verification-gates).
