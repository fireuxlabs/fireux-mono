<!-- packages/ecosystem/fireux-fairtrace/README.md -->
# FairTrace ecosystem

FairTrace gives an individual investigator a [Client Workspace](../../extensions/fireux-clients/README.md).
Use fictional test data only.

The [binding](src/config/firebase/ecosystem.config.ts) exported by
`fireux-fairtrace/ecosystem` owns the Ecosystem ID and Firebase settings.
The dedicated Firebase project is `fairtrace-ecosystem`. The named database
`fairtrace` uses Standard edition in native mode in `eur3`. The
[Rules](src/config/firebase/firestore.rules) allow a signed-in user to get a
Client referenced by their `fairtrace-app` AppUser and read its immediate
Tasks while the Client exists. All client writes and other reads are denied.
The [Firebase CLI configuration](src/config/firebase/firebase.json) selects
only this named database. Protected operations use Nitro and Core Admin.
The [App](../../../projects/fairtrace/fairtrace-app/README.md)
owns its Web registration and runtime ID. Client uses reference type `client`
and collection `clients`. There is no Agency alias or migration. Preserve
old Agency references for later reconciliation. They neither grant Client
access nor block first Client creation.
