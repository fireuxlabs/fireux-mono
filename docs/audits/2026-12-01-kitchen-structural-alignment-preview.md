# Misebox Kitchen structural alignment preview

Target is `misebox-78f9c/misebox`. This plan uses the [November 23 snapshot](2026-11-23-kitchen-data-dump.md).
La Tap is excluded. These changes are for review and have not been applied.

For each exact `kitchens/{id}` below, propose adding the listed `slug` and
`visible`, plus `description: ""` where absent. The currency column is a
preservation check. Each ID remains the document key.

| Document ID | Add slug | Add visible | Preserve currency |
| --- | --- | --- | --- |
| `5dGJgdjDv7Zi0tjva61O` | `friiites-interlaken` | `false` | `CHF` |
| `BY9NaJFU9LVjBYVVNDRJJYk5KVJ2` | `by9najfu9lvjbyvvndrjjyk5kvj2` | `false` | Absent |
| `ChIJ6RBpW5mkj0cRvErajCfCTlA` | `hooters` | `false` | `CHF` |
| `ChIJ93_ggY-jj0cRTCyLcfBuK2w` | `luna-piccante` | `true` | `CHF` |
| `ChIJB9hXz0elj0cRzyznIpWVFN8` | `indian-gourmet-restaurant-interlaken` | `false` | `CHF` |
| `ChIJE-GP3-Kjj0cRzAv0WviwcsY` | `baeren-ringgenberg` | `true` | `CHF` |
| `ChIJGR6JR805jkcREU0bp-9yfRI` | `restaurant-dahlholzli` | `false` | `CHF` |
| `ChIJJRK8XSeue0gRAvddTH8ORtQ` | `old-pint-pot` | `false` | `GBP` |
| `ChIJWcym7tulj0cRb3N2twqVj1U` | `interlaken-pizza` | `false` | `CHF` |
| `ChIJ_d_DUp2kj0cRvFDMxuOXPXo` | `little-thai` | `false` | `CHF` |
| `ChIJbb-8EJqkj0cRaTZzUz6bnsY` | `husi-bierhaus` | `false` | `CHF` |
| `ChIJcUsl4xejj0cRbug8Ds7VHNc` | `seehotel-bonigen` | `false` | `CHF` |
| `ChIJeX7lv9S_hEcRsNrcSBiCGa8` | `rothorngipfel` | `false` | `CHF` |
| `ChIJiaQnB9OPj0cRERKcpQeDAaQ` | `indian-gourmet-restaurant-pizzeria` | `false` | `CHF` |
| `ChIJmXacLZqkj0cRw7jhIozyjkE` | `hotel-metropole` | `false` | `CHF` |
| `bergwelt-grindelwald` | `bergwelt-grindelwald` | `false` | `CHF` |

Before a write, re-read all 16 exact documents. Require the saved nested slug
and visibility to match the reviewed sources and report conflicts with existing
top-level values. Preserve existing valid content. Verify slug uniqueness in the
public routing scope before approving the batch. Retain protected preimages and
use update-time preconditions. Preserve historical fields, document IDs,
subcollections, relationships and lifecycle states, including archived Bergwelt.

Names and owner IDs are absent in the snapshot. A verified Place or operator can
supply the name. Ownership requires independent evidence. Require a separate
review of exact values before adding either field. A Place-style Kitchen key is
insufficient evidence for `place_id`. Bären has historical Place provenance and
its exact Place relationship remains to be confirmed. Leave currency absent
where the snapshot has no currency and no operator has provided one.
