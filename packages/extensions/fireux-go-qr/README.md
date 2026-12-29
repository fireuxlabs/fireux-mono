<!-- packages/extensions/fireux-go-qr/README.md -->
# FireUX Go QR

Go QR owns QR provider integration and its module registration. Verify provider and target authority before use.

Start at the [module entry](src/module.ts) and check the consuming App for enabled behavior.

The [Go QR preview](../../../projects/fireux/go-qr/nuxt.config.ts) generates
URL and text codes locally at `/solutions/url` and `/solutions/text`.
It does not register the historical document and tool routes. The iframe,
storage, slug, billing and provider identity contracts require separate
verification before restoring uploads or shared links. Keep checking the
historical source independently of the public preview.

The App's [local tool selector](../../../projects/fireux/go-qr/app/components/GoQr/Provider/Tools.vue)
renders URL or text input locally. It does not send credentials to an iframe.
The excluded document handler requires an explicitly bound Admin storage
bucket. A bucket alone does not establish upload authority. Keep those
routes excluded until provider admission and storage ownership are verified.
Run the [offline checks](../../../tests/go-qr.test.js) with `node --test tests/go-qr.test.js`.

Use `pnpm --filter go-qr-app run build` for a Node preview. To package the
Gen 2 function declared in [firebase.json](../../../projects/fireux/go-qr/firebase.json),
run `pnpm --filter go-qr-app run build:firebase`. Both commands replace the
App’s `.output` directory. Neither deploys it.
