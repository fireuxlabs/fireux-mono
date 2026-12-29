<!-- projects/slap/interlaken-bike-tours/README.md -->
# Interlaken Bike Tours prototype

FireUX visitor App. `nuxt.config.ts` owns its Apps That Slap identity, selected
capabilities and preview indexing policy. Authored tour/destination facts and
page metadata live in `app/content`; the website has no runtime Ignition brief
or assembly.

- `pnpm dev`: local preview on port 3035.
- `pnpm build` builds the public itinerary and direct enquiry preview.
- `pnpm typecheck` includes the Business booking store and the tour adapter.
- `firebase.json` describes the existing Hosting target. Deployment is separate.

The App inherits Core through `fireux-slap/nuxt`. Visitors can view tours,
destinations and the existing operator presentation. `/book` opens the guide
enquiry form with the selected tour. No reservation is made. Production
booking routes return 503 before storage or Calendar access. Only the
explicit local development test below enables the reservation form.

The [tour adapter](server/utils/tour-booking-store.ts) binds the configured Business
to Core’s server database. The [emulator test](../../../tests/booking-store.test.js)
uses the actual tour workflow with a fictional Calendar. It checks competing
requests, stale schedules, cleanup before an external effect, and lock retention
after an uncertain result. The HTTP preview does not select this adapter.
Verify Business admission, the target database and Calendar ownership before
enabling live reservations.

The prototype targeted the historical `fireux-app` bundle and earlier Core
management, SEO and PWA features. App-owned public tour pages
use the App's native `default` layout and existing native page compositions; shared runtime routes retain their owning layouts. The App has no separate site-wide CSS system. `components/Booking/Index.vue` is registered by Nuxt as `Booking` and owns the visitor booking adapter UI.
The App-owned `useTourBooking` adapter supplies the shared `BookingsSurface`.
It validates the confirmed API response and passes the host’s reference, group,
price, local departure/timezone and catalogue meeting point through the shared
receipt-details contract. A failed or malformed completion remains uncertain;
repeating that intent in the current form does not send another request.
This in-memory protection ends on reload.

Enquiry controls open a prepared WhatsApp/email draft; they do not persist
enquiries or send messages. Instant confirmation is limited to the isolated local test.

The historical hosted setup required `APP_DOMAIN` and this App's `NUXT_FIREBASE_APP_ID`.
Firebase web identity: `1:884456976096:web:a44e8e83518ee57f0d2a85`.
Infrastructure: project `slap-45389`, database `slap`, region `europe-west1`.
The current public preview does not initialise browser Auth, App membership
or Business booking management.

Content and bundled photos were inspected from the existing business website on
2026-10-21. Sources: [home](https://www.interlakenbiketours.com/),
[Panorama](https://www.interlakenbiketours.com/interlaken-panorama-tour),
[Lauterbrunnen](https://www.interlakenbiketours.com/lauterbrunnen-valley-tour),
[Giessbach](https://www.interlakenbiketours.com/giessbach-waterfalls-tour),
[guide](https://www.interlakenbiketours.com/about-us), and
[contact](https://www.interlakenbiketours.com/contact-8).
The Giessbach card and detail page use the route facts from the business's
Giessbach page. Ratings were inconsistent across source pages and are not
reproduced. Review facts, photography permissions, pricing, contact routing
and policies with the operator before public release.

The landing presents the tour comparison, reasons to ride, bike rental,
destinations, guide and enquiry. Tour content has one owner in
`app/content/tours.ts`; cards and detail pages consume it. The enquiry component
owns its local draft for rental, bespoke and direct enquiries. Tour details and
the homepage CTA open `/book` for fixed-price booking.

The following describes the historical Core integration. The current Core
no longer supplies the PWA controller or its storage controls.

PWA metadata was served by Core at `/manifest.webmanifest` from the configured
App identity and palette; there is no competing static manifest. Icons in `public/img/app/pwa` are resized exports of the original
business logo (source: the existing site, Wix media
`a7aafb_b2d699a1140641ed8892f9dca953c004~mv2.png`). The maskable export adds safe
white padding. The favicon uses the existing mountain/bicycle artwork.

Core `/legal#browser-storage` gives browser installation instructions and
contains the collapsed app-specific install and offline controls. Its installed status
describes the current window. Offline support is a separate explicit choice:
Core stores an App-specific preference and caches only a self-contained reconnect
HTML page. Live App pages/data, API/auth responses and queued writes are excluded;
live data and actions need a connection. Fresh visits create no PWA registration
or cache; later visits may resume the saved choice. Disable offline support
removes the preference, owned worker and cache, while Update and reload
deliberately applies a waiting worker. An already-open page may retain worker
control until reloaded or closed.

The public layout uses the Core header, with Blog and Products available in its
navigation. It consumes Core `FireLayoutsSharedPlatformFooter` for FireUX attribution
and platform disclosures, and exposes the shared account entrance. Home and tour
pages use Core SEO composables for canonical URLs, social previews and JSON-LD.
The prototype deliberately configures noindex/disallow policy; Core filters its
sitemap accordingly. Indexability is a release choice, not a claim about ranking.

App-owned `app/content/seo.ts` supplies route titles and descriptions from
the same tour/destination content. Core owns canonical, social, JSON-LD, robots
and sitemap transport. The preview origin and noindex/disallow policy are
explicit in `nuxt.config.ts`. The prototype origin is
`https://interlaken-bike-tours-prototype.web.app`; it must not inherit a local
APP_DOMAIN into canonical identity. English is the sole crawlable language;
spoken guide languages do not establish translated pages. Search measurement
is planned, not connected. The existing business website remains the public
reference until a separately approved launch and migration.

Inspect rendered metadata, sitemap exclusions, missing-tour status, manifest and robots locally.
Verify booking and Calendar boundaries without live provider writes.

## Client and launch scope

Interlaken Bike Tours is the private guided-tour business. Yellow Velo is a
separate business with its own App. Confirm the launch scope with the Bike Tours
client before adding payments or booking channels. The reported need to
coordinate GetYourGuide, Booking.com and Viator remains unverified as an
integration requirement.

## Local booking test

Set `BOOKINGS_LOCAL_TEST=true` in the ignored App `.env` and restart `pnpm dev`
to exercise `/book` without Business or Google credentials. The server selects
`server/utils/tour-booking-local.ts` only when both Nuxt development mode and
that explicit flag are active. Production requires a direct enquiry.

The adapter uses the existing tour workflow and shared confirmation lifecycle,
with in-memory daily reservations and Calendar events. Future dates start open
at 09:00; a confirmed date becomes unavailable. References start with `local-`.
Restarting the server clears test bookings. This does not write Firestore or Google
Calendar and does not test provider credentials or durable persistence.

Verify confirmation, conflict and validation locally.

## Business Workspace

The public preview does not extend `fireux-businesses/layer`. The
[Business handlers](../../../packages/extensions/fireux-businesses/server/api/workspace/business/)
retain profile reads and changes. Access requires current App membership and
the corresponding Business grant. Team roster entries do not grant account access.
The Business can use Free. No Ben Business record is created by a source build.
Legacy Company data requires the reviewed migration plan before releasing the
new source against an existing Company-backed database.

## Booking management

The former `/workspace/business/bookings` page has retired. The
[Bookings handlers](../../../packages/extensions/fireux-bookings/src/runtime/server/api/workspace/business/bookings/)
remain in source. The [management operations](../../../packages/extensions/fireux-bookings/src/runtime/server/business/management.ts)
check Business authority for availability changes and paged private reads.
They import retired Core helpers. Verify those operations and schedule revision
checks with an isolated Business before enabling operator access. Closing a day
must preserve existing reservations.

Set server-only `BOOKINGS_BUSINESS_ID` to Ben's actual Business document id before
accepting public bookings. The public browser cannot choose that owner. New records,
settings and locks live beneath that Business. Legacy `interlaken_tour_bookings`
and `interlaken_tour_booking_days` are not read or automatically migrated.
Google Calendar credentials are still required for live availability and events.

## Local email notifications

Local bookings compose `fireux-notifications` after confirmation. Messages are
captured by default; inspect them at `/dev/booking-notifications`. The route and
API require development mode and `BOOKINGS_LOCAL_TEST=true`. Set
`BOOKINGS_TEST_EMAIL_FROM` and `BOOKINGS_TEST_EMAIL_TO` in the ignored `.env`.

For an authorized SMTP test, configure `NOTIFICATIONS_SMTP_HOST`,
`NOTIFICATIONS_SMTP_PORT` (465 or 587), `NOTIFICATIONS_SMTP_USER`, and
`NOTIFICATIONS_SMTP_PASSWORD`, then explicitly set `BOOKINGS_TEST_EMAIL_SEND=true`
and restart. Keep all credentials server-only. Gmail needs an eligible app
password or an OAuth integration; do not use the ordinary account password.

Email failure does not undo a confirmed booking. Captures and delivery state
are process-local and clear on restart. This hook is disabled in production;
a durable notification outbox is required before production sending.
