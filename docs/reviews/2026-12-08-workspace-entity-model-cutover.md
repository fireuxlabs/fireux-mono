# Workspace Entity model cutover review

Read-only inventory on 2026-12-08. The [Entity model conventions](../concepts/runtime-filesystem.md#persisted-entity-models)
are the destination contract. User and AppUser retain their stored field
names and types in this slice.

| Firebase project and database | Collection | Documents | Cutover decision |
| --- | --- | ---: | --- |
| `fireux-2005 / fireux` | `projects` | 7 | Five already have flat names, descriptions and owners. The other two have names and descriptions under `identity`. Verify ownership from an authoritative relationship before assigning it. All seven have nested timestamps and an active state. |
| `misebox-78f9c / misebox` | `kitchens` | 19 | Eighteen have flat names and descriptions. One lacks both, including in `identity`. Preserve the archived record and original status through cutover review, along with the App and console bindings and stored theme, orders, integrations and services. |
| `buenohost-ecosystem / buenohost` | `properties` | 1 | The name and valuation are nested. Preserve the amount and currency, publication state, Place relationship, and the App binding. Confirm the description. |
| `granite-ecosystem / granite` | `properties` | 0 | No document writes in this collection. |
| `granite-ecosystem / granite` | `portfolios` | 3 | All have names and notes but no description. Preserve notes as notes and confirm the descriptions. Verify the two existing App bindings against the authority rules. |
| `bringli-b0517 / bringli` | `suppliers` | 1 | The Supplier has a `company_id`, no independent name or description, and no Business record in this database. The referenced Company has audit stamps only. A verified Business link and independent Supplier identity are required. |
| `bringli-b0517 / bringli`, `slap-45389 / slap` | `businesses` | 0 | No Business documents found in these reference databases. The Business source cutover needs to preserve the existing App-scoped access behavior for managed Business creation and access. |

## Proposed copy

For each confirmed document, keep its path and retain existing relationship
IDs. Copy absent flat identity fields from verified sources. For Projects,
the five already-populated flat names and descriptions match their nested
values. Map stored status and visibility to the agreed fields while preserving
distinct information such as a Property's publication state. Review archived
Kitchen data before retiring the old status, since the model exposes `active`
as its lifecycle flag.

Copy native timestamps directly from the nested audit stamps to `created_at`
and `updated_at`. Copy author IDs to `created_by` and `updated_by`. Retain the
original App provenance in the migration preimages.
Creator information is not evidence of ownership on its own. Resolve App and
console bindings from the existing authorities before replacing a descriptor
with an explicit relationship. Keep membership and Team records unchanged.

The review still needs confirmed sources for incomplete identity and
ownership, the binding mapping, and the exact write set. Retain per-document
preimages and expected versions for that write set. Verify the copied values
and recheck both signed-in Workspaces before seeking separate authorization
to retire superseded stored fields.
