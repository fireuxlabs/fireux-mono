# FairTrace ecosystem

The [binding](src/config/firebase/ecosystem.config.ts) exported by
`fireux-fairtrace/ecosystem` owns the Ecosystem ID and Firebase settings.
The dedicated Firebase project is `fairtrace-ecosystem`. The named database
`fairtrace` uses Standard edition in native mode in `eur3`. The
[Rules](src/config/firebase/firestore.rules) deny direct client access.
The [Firebase CLI configuration](src/config/firebase/firebase.json) selects
only this named database. Protected operations use Nitro and Core Admin.
The [App](../../../projects/fairtrace/fairtrace-app/README.md)
owns its Web registration and runtime ID. [Agency](../../extensions/fireux-agencies/README.md)
owns domain operations.
