<!-- packages/extensions/fireux-ai/README.md -->
# fireux-ai

Image, text, and document processing for FireUX domain capabilities. The
package owns provider transport, execution modes, and shared presentation.
See the [research context](docs/ai/research-context.md) for industry research.

## Document processing

[`runFireuxAiDocumentExtraction`](src/runtime/server/utils/document-ai.server.ts)
processes supplied document sources and returns complete, empty, or failed
evidence for each. The domain supplies the request, result reader, merge
policy, and schema. The provider receives only bounded task input. The domain
retains source access, review, and authorized writes.

The provider-backed mode handles billable execution. The simulator is for
development. The development-only [Codex transport](src/runtime/server/utils/fireux-ai-codex.server.ts)
accepts serialized input and up to eight ordered JPEG, PNG or WebP pages
of up to 12 MB each. Supply image bytes, never caller-selected paths. The CLI
runs in a temporary directory and removes its files on completion. Images
require ChatGPT sign-in and are sent to the service using the Codex allowance.
This is not offline inference. Keep credentials out of browser
payloads, bound file and provider work, and preserve explicit processing and
usage approval. See the [Menu extraction example](../fireux-kitchens/src/runtime/menu/server/ai/extraction.ts)
in the earlier runtime. A business inbox remains a product proposal.
