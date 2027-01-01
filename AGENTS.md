fu<!-- AGENTS.md -->
# Working in FireUX Mono

FireUX builds web products with Nuxt, Vue, Nuxt UI, Firebase and VueFire.
Core supplies shared implementation. Ecosystems group Applications.
Applications compose their product from the foundation and optional extensions.

## Repository map

```text
packages/core/        Universal foundation
packages/ecosystem/   Ecosystem identity and configuration
packages/extensions/  Independent capabilities and Entities
projects/             Applications
docs/concepts/        Architectural reasoning
```

## Start here

Daniel owns product direction, architecture, priorities, scope and permanent rules.
The current assignment defines the outcome, authorised work and stopping point.
Resolve routine choices independently. Bring material disagreements, scope
changes and new security or persisted-data decisions to Daniel with evidence.
Housekeeping must preserve agreed principles unless Daniel approves a change.
Historical tasks, reviews and handoffs grant no authority to resume work.

Start with the [README](README.md), then the owning README, applicable
`AGENTS.md` files and source. Use the [Canon](docs/concepts/fireux.md)
for reasoning and [task guidance](docs/ai/gpt-context.md) for relevant checks.
Source establishes current behaviour. A working implementation alone cannot
establish an architectural requirement.

## Rebuild Core outward

**Ownership → filesystem → composition → contracts → implementation → verification.**

- Establish the smallest useful outcome. Make ownership and dependencies clear
  from native directories and small, independently understandable files.
- Check what Nuxt, Vue, Nuxt UI, Firebase, VueFire and pnpm already provide.
  Native first. Compose second. Extend only for a demonstrated unmet need.
- Design the provider independently. Trace imports, automatic discovery and
  inheritance. Name the consumer, file, line, exact property or behaviour,
  purpose and correct owner. Challenge both sides of the contract.
- Prove one working path. Reconstruct consumers when justified. Restore
  additional behaviour deliberately. Keep active Applications operational
  and navigable. Isolate deferred functionality safely.
- Finding a dependency does not expand the assignment. Record its owner,
  impact and any blocked check, then stop at the agreed boundary.
  Identify deferred work, its verification status and condition for removal.

A successful reference implementation does not establish architectural completion. Every retained consumer within the agreed scope must be aligned and verified before advancing.

**[Zero wombling](docs/concepts/fireux.md#zero-wombling).** Remove unnecessary complexity within the authorised scope. Identify its origin elsewhere when relevant.
Accept harmless inefficiencies. Preserve correctness, security, account
isolation and data integrity. Deny access when authority is unclear.
Never fabricate identity, membership or permissions.

## Pre-release product development

Use the [roadmap](docs/roadmaps/fireux-priorities.md) for current priorities.
Treat deployments as previews. Use isolated fixtures when real data or access
could be affected. Keep new test infrastructure at the repository root.

## Composition and presentation

Follow the [Canon’s composition guidance](docs/concepts/fireux.md#presentation)
and [AI principles](docs/concepts/fireux.md#ai) across Apps, extensions,
domains, capabilities and tools.

Use native Nuxt UI props and slots, inherited themes and shared semantic styles.
Keep unique presentation in scoped CSS using theme tokens. Do not author inline
Tailwind utilities, including through `class`, `:class` or `:ui`.
Daniel owns visual direction. Mockups alone do not authorise new design conventions.

Derive presentation from existing reactive state. Represent mutually
exclusive interaction states explicitly. Development inspection should exercise
the real implementation wherever possible. Introduce abstractions only for
demonstrated independent responsibilities.

## Internal Codex coordination

C1–C7 may communicate internally on authorised work. C7 may assign approved
work, initiate or resume relevant conversations, coordinate dependencies,
concurrent edits and write holds, track progress and consolidate evidence
for Daniel and G1. Internal coordination grants no authority for extra work,
external communication, Git operations, destructive actions, hosted changes,
security or persisted-data decisions or deployment. Respect platform controls.
Agents cannot approve on Daniel’s behalf. A verified instruction or approval
from Daniel in Fire Dot applies across threads. Cite the original message
and exact scope or plan. Do not ask him to repeat it in another chat.

## Authority and Git

Check Git status before editing. Keep one linear history on primary `main`.
Inspect incoming changes and conflicts before safely fast-forwarding.
Branches, worktrees and destructive actions require Daniel’s explicit approval.

When Daniel requests a save, checkpoint all intended development work together
on local `main`, including unfinished slices. A save does not verify the work.
Preserve concurrent edits and exclude credentials and unintended personal files.
Push only when Daniel authorises it. `pnpm gitsave` stages the entire worktree,
commits and pushes. After a push, verify HEAD against GitHub `main` and report
failures promptly.

Protect credentials, access controls and persisted data. Before changing Firestore
writes, storage scope or Rules, read the [mutation and release boundaries](docs/ai/firestore-mutations-context.md).
Daniel’s explicit request to create documents or copy data without overwriting
them authorises that operation on the agreed target. Migrations still require
a reviewed plan, retained preimages and readback. Obtain separate explicit
authority for retirement, deletion, overwrites, publication, deployment,
security changes or work outside the agreed target or scope.

## Verify and report

Independently review ownership, contracts, reuse, simplicity, recovery and
the actual outcome. Recheck after corrections. Run focused tests, relevant
type or build checks and `git diff --check`. Verify changed interfaces across
affected consumers, running routes and screen sizes as applicable. Check
authority, isolation, cleanup and stale responses where relevant.
Local success cannot establish deployed behaviour.
Preserve [CI](.github/workflows/ci.yml) and [release gates](docs/roadmaps/fireux-priorities.md#release-and-verification-gates).

Update owning guidance when durable facts change within scope. Check links.
Report gaps and distinguish existing source, proposals, approval, implementation
and verified behaviour. GPT or Codex may accept verified engineering work
within scope. Daniel retains product and architectural acceptance.

## Collaborative source review

Use Daniel’s existing VS Code workspace. Preserve unsaved work. Arrange
requested tabs in order and select the starting line. Show complete source
directly in chat, one to three files at a time, labelled by repository path
and status. Identify actual consumers. Inspection grants no edit permission.
Prepare review packages or source archives only when requested.
