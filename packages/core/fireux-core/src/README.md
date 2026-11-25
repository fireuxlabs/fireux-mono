# Core source

| Entry | Responsibility |
| --- | --- |
| [`nuxt.config.ts`](nuxt.config.ts) | Single active native Nuxt layer. |
| [`app/`](app/) | Vue components discovered by Nuxt. |
| [`shared/`](shared/) | Canonical entity types and constants. |
| [`server/`](server/) | Trusted readers, HTTP entrypoints and running-App Firebase connection. |
| [`runtime/`](runtime/README.md) | Retained source outside the native layer's discovery path. |
| [`module.ts`](module.ts) | Separately installed Core module. |
| [`config/`](config/README.md), [`types/`](types/), [`utils/`](utils/) and [`test/`](test/) | Existing configuration, contracts, utilities and verification. |

Blank and Misebox extend `fireux-core/layer` and do not install the Core
module. Their identity, Firebase target, root and page composition stay local.
