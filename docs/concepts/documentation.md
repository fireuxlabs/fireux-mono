# Documentation ownership

Updated: 2026-12-06
Ref: 69d39fd9b
Role: documentation convention

**Documentation is maintained, not accumulated.** Give each fact, decision,
and instruction one authoritative home. Link to it from other documents.
When a decision changes, replace the superseded guidance and keep the
history in Git.

## Document roles

| Home | Responsibility |
| --- | --- |
| `AGENTS.md` | Operating rules. Package instructions cover the exceptions and requirements owned by that package. |
| `README.md` | What the repository or package owns, how to start, and where to find architecture, source, and checks. |
| `docs/concepts/` | Current architecture, terminology, and responsibility boundaries. |
| `docs/roadmaps/` | Current checkpoint, next work, open decisions, and release blockers. |
| `docs/ai/` and scoped living context | Durable task guidance and pointers to authoritative owners and source. |
| `docs/handoffs/` | Context transfer. Carry any durable decision to its owner and keep the handoff as dated evidence. |
| `docs/reviews/` | Verification and acceptance evidence, with the scope and result of checks. |
| Source | Actual implemented behavior. Add prose when it explains meaningful intent, ownership, or an operating constraint. |

[AGENTS.md](../../AGENTS.md) leads to the [root README](../../README.md),
then to the owner README, local instructions, and source. The
[public reference](../../packages/extensions/fireux-docs/README.md) explains
supported developer APIs and working examples. The owning App retains release
authority.

## Decision status

- **Agreed** describes approved intent. State it once at its authoritative home.
- **Implemented** describes behavior supported by the current source. Checks
  establish only the behavior and environments they exercised.
- **Proposed** and **deferred** describe open or parked work. Keep them visibly
  separate from current implementation requirements.
- **Superseded** guidance leaves active documentation. Git retains the earlier
  wording and dated reviews retain their evidence.

## Size guidelines

| Document | Suggested length |
| --- | ---: |
| Root `AGENTS.md` | About 100 lines |
| Package `AGENTS.md` | About 30 lines |
| Package README | 100–200 lines |
| Concept document | 100–200 lines |
| Active AI context | 100–150 lines |

Use these ranges as review prompts. When a document grows, check for
duplicated content, obsolete guidance, and sections owned elsewhere. Splitting
repeated material across several files leaves the maintenance problem intact.

## Maintaining a checkpoint

A development slice includes updating the owning guidance and retiring any
text the change makes obsolete. Update the roadmap in place when the checkpoint
moves. Keep completed narratives and verification in their evidence homes
and leave a link when useful.

Use `Updated`, `Ref`, and `Role` on living contexts and concept maps.
`Ref` identifies the reviewed source baseline. Preserve current inbound links
or repoint them, and pin historical links when the previous wording matters.
Keep Codex Map IDs while their concepts serve a purpose. Verify links, anchors,
applicable consumer checks, and `git diff --check`.
