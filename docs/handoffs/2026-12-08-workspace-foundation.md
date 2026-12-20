# FireUX — Workspace Foundation

2026-12-08 · Alpha 5 handover from FireUX Core Foundation Rebuild

## Checkpoint

The commit introducing this handover records the current implementation on
`main`. This is an acquisition checkpoint with downstream alignment pending.
Use the [roadmap](../roadmaps/fireux-priorities.md#current-checkpoint) for
ongoing work and [AGENTS.md](../../AGENTS.md) for operating rules. This handover
records evidence and follow-up work.

## Agreed foundation

- [Core Auth, Firebase and Firestore](https://github.com/fireuxlabs/fireux-mono/blob/a38acc0e4f95fd0ed669e4796ab6e4e3f8f923e6/packages/core/fireux-core/README.md#auth-user-and-appuser)
  owns connectivity and exposes `{ user, ready, uid, anonymous }` through `useAuth()`.
  Anonymous sign-in waits for Firebase session restoration and is explicitly
  invoked by a consuming experience. Apps configure their deployment targets.
- [Entity vocabulary and composition](../concepts/entities.md#entity-and-workspace-patterns)
  defines Detail, Collection and Data. User and AppUser expose `detail`
  with `data`, `status`, and `error` through private Detail composables.
  Their native Nuxt reads use the existing authenticated transport and
  verify response identity. AppUser also checks configured App identity.
- The [Workspace architecture](../concepts/workspace.md) uses native Vue context,
  Nuxt routing and Nuxt UI. Start with the simplest working experience.
  Follow the zero-wombling rule in AGENTS.md and align consumers to the
  agreed contract as their slices are approved.

## Verification and next work

- The installed Firebase SDK resolved `authStateReady()` in a signed-out
  local check. User and AppUser contract checks used Vue refs and stubbed
  Nuxt acquisition to verify gating and stale identity rejection.
- Earlier hosted tests on `misebox-78f9c / misebox` demonstrated named
  Firestore reads, Google sign-in, protected identity reads and sign-out on
  the previous contract. Reverify on this checkpoint. The new anonymous
  operation, browser acquisition and two-account switching remain unverified.
- Existing Auth views still expect retired actions. User and AppUser views
  expect the former flat acquisition and creation contracts. Workspace and
  other downstream consumers still reference `accountId` or flat Entity
  data. Typechecking is expected to fail until these are aligned.
- Begin with **Auth → User → AppUser → Entity → Workspace**. Align the
  read-only identity path first. Anonymous User provisioning and automatic
  membership creation are unimplemented. Keep current server authorization
  and consent requirements until their owning slices are reviewed. Leave
  selection, switching and additional operations for later.
