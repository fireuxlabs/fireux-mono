# Entity Collection Page family

Use the [Canon](fireux.md#presentation) for composition and the
[domain owner](entities.md#entity-and-workspace-patterns) for record scope.
Search, layout and selection grant no access.

If filtering or pagination is present, distinguish loaded results from the
complete scope. Keep empty results, unavailable data and errors distinguishable.
Preserve accessible controls and truthful status when a request fails.

## Naming and verification

Use Entity Collection Page for the route family. Name components for the work
they actually perform. Reserve `published` for publication eligibility and
`protected` for restricted access. Do not use `Public` to name ordinary
website routes, Entities, endpoints, DTOs or components. Protocol terms such
as `Cache-Control: public` retain their meaning. Existing registered names
change with their consumers. See the
[runtime convention](runtime-filesystem.md#domain-component-surfaces).

Check the affected interaction in the consuming App.
