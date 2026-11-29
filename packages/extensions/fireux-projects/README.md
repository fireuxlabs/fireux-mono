# fireux-projects

The [native Project layer](layer/) is consumed as `fireux-projects/layer`
by the [FireUX developer App](../../../projects/fireux/fireux-app/README.md).
The authenticated Firebase UID is the Project owner. Collection and exact Detail
check that owner on the server independently of AppUser membership. Creation
requires an existing User profile and the approved local emulator. The generated
Firestore document ID is used in the detail route. The layer owns three APIs
and four Project components.

## Historical Project implementation

The historical module and `fireux-projects/legacy-layer` implemented Project identity, membership-bound
access, Team, Test, Calendar and Workspace views. The FireUX ecosystem
installed the module when Project Workspace was selected. The previous
platform App supplied its own HTTP adapters and coordinated App and Ecosystem
creation. Its runtime at checkpoint `001aac66d` is the reference for those
control routes and their associated tests.

See [the module](src/module.ts), [historical Project source](src/runtime/project)
and [package composition](../../../docs/concepts/runtime-package.md).
