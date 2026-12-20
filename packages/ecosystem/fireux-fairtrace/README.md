# FairTrace ecosystem

The [Firebase binding](src/config/firebase/ecosystem.config.ts) supplies the
local demo project and named database to the [FairTrace App](../../../projects/fairtrace/fairtrace-app/README.md).
The App composes native layers directly. [Agency](../../extensions/fireux-agencies/README.md)
owns domain operations. The [local fixture](../../../tools/ide/fixtures/fairtrace/)
supplies the emulators and an active global App document scoped to `fairtrace`.
There is no hosted target.
