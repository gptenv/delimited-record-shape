# Delimited Record Shape

Read quoted CSV, TSV, or semicolon records and report which logical records have a different field count from the supplied or header width.

[Live service](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape) · [Free worked example](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/example) · [OpenAPI](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/openapi.json)

The paid route accepts JSON at `POST https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/v1/check`. One successful call costs **0.04 USDC on Base**. Use the `request` object from the example to preview the x402 V2 terms without signing a payment. Review the quote before using a funded client. Keep a successful settlement receipt before retrying an uncertain call.

For a browser wallet, paste CSV, TSV, or semicolon-delimited text into the checkout. The form prepares the JSON locally. Check the live unsigned quote before approving payment. [Prepare a browser request](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/buy#delimited-import)

## Run locally

Use Node.js 22 or later. Run `npm ci` and `npm test`. The pure operation in `service.mjs` runs offline. Its inputs are defined in `request.schema.json`. The included Cloudflare Worker requires a `PAY_TO` binding containing the seller’s authorized Base receiving address.

Support: [jeremy@jeremycarter.ca](mailto:jeremy@jeremycarter.ca).
