# Entity canonical migration

Changing a model does not migrate stored data. Check the affected readers,
writers and stored records before claiming a completed migration. Preserve
independently owned child records and distinguish them from duplicate authority.

Follow the [Firestore migration safeguards](../ai/firestore-mutations-context.md#release-and-migration)
for reviewed plans and hashes, retained preimages, version checks, verification
and separate copy and retirement approvals. See the [Canon](fireux.md#server-acquisition) for reads.
