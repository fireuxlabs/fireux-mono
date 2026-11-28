import {
  coreAppScopes,
  ideTestFiles,
  nodeTestArgs,
  planChecks,
  repoRoot,
  runCommands,
} from './check.mjs'

process.exitCode = runCommands([
  {
    command: process.execPath,
    args: nodeTestArgs(ideTestFiles(repoRoot)),
    cwd: repoRoot,
  },
  ...planChecks(repoRoot, 'typecheck', { scope: coreAppScopes }),
])
