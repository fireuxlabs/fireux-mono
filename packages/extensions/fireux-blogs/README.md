<!-- packages/extensions/fireux-blogs/README.md -->
# FireUX Blogs

The [native BlogPost](entities/BlogPost/) belongs to the [Nuxt layer](nuxt.config.ts).
The configured reader uses public, slug-keyed `blogs` and approved translations. Publishing stays with the historical module.

[Create](entities/BlogPost/server/create.ts) and [Update](entities/BlogPost/server/update.ts)
validate editorial content and review confirmations. Drafts use an immutable
slug, App visibility and server-written audit stamps. [POST and PATCH](server/api/blog-post/)
require the Auth and Firestore emulators and verify the current AppUser’s
`admin` role inside each transaction. Hosted authoring returns HTTP 503.

Blogs owns reusable editorial records and publishing integration.

Start at the [server registration](src/config/module/server-config.ts) and check the consuming App for enabled behavior.
