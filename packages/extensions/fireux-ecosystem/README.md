<!-- packages/extensions/fireux-ecosystem/README.md -->
# fireux-ecosystem

Historical Main App builder. The five Workspace Apps use
[native App configuration](../../../docs/concepts/app-config.md).

[`defineFireuxEcosystem`](src/config.ts) requires a global Main App. It adds the
shared Main App layer and delegates standard assembly to
[`fireux-app`](../fireux-app/README.md). A named Ecosystem package supplies the
App family's Firebase and SSR bindings. Core and standalone consumers may
compose their required modules and layers directly.
