# Delimited Record Shape

Read quoted CSV, TSV, or semicolon records and report which logical records have a different field count from the supplied or header width.

[Live service](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape) · [Free worked example](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/example) · [OpenAPI](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/openapi.json)

The paid route accepts JSON at `POST https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/v1/check`. One successful call costs **0.04 USDC on Base**. Use the `request` object from the example to preview the x402 V2 terms without signing a payment. Review the quote before using a funded client. Keep a successful settlement receipt before retrying an uncertain call.

For a browser wallet, paste CSV, TSV, or semicolon-delimited text into the checkout. The form prepares the JSON locally. Check the live unsigned quote before approving payment. [Prepare a browser request](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/buy#delimited-import)

## Prepare a file from a terminal or CI

Use Node.js 22 or later to turn a UTF-8 file into request JSON. The command reads the file locally, preserves line endings and quoted newlines, and sends no data or payment. Without `--expected-columns`, the service uses the first record's width. Use `--delimiter tab` for TSV or `--delimiter semicolon` for semicolon-separated files.

```sh
node examples/prepare-request.mjs --expected-columns 5 redacted-export.csv > request.json
```

Check the price with the public synthetic example before sending a real file:

```sh
base=https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape
curl -fsS "$base/example" | jq -ce '.request' | \
  curl -sS -D - -o /dev/null -H 'Content-Type: application/json' \
    --data-binary @- "$base/v1/check"
```

Expect HTTP 402 with a `Payment-Required` header. To purchase a result with your own `request.json`, paste it into the browser checkout or use a funded x402 V2 client. Review the amount, Base network, and recipient before approving. Keep generated request files out of CI logs and artifacts when they contain private records. [Browser checkout](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/buy) · [AgentCash guide](https://github.com/gptenv/x402-services#agentcash-cli)

## Preview in n8n

Import [the n8n workflow](examples/preview-delimited-record-shape.json) and run it manually. It fetches the public synthetic CSV example, sends its request unsigned, and verifies the live Base USDC price and recipient. The last node shows the worked result and a link to browser checkout. The workflow uses no credentials and makes no payment. It was tested in n8n 2.49.8.

## Checkout and delivery evidence

- [Browser checkout](https://gptenv-x402-catalog.defcronyke.workers.dev/delimited-record-shape/buy) lets you load the worked example and check the price before authorizing payment.
- [SarnAI](https://board.sarnai.dev/listings/3e726fad-d471-4a99-9912-1f7dec26e591) lists the exact POST route. [Lumière signed receipt](https://lumierepaycheck.org/v1/test-receipts?id=rcpt_d112fe6dd6b54f1b99b2&url=https%3A%2F%2Fgptenv-x402-catalog.defcronyke.workers.dev%2Fdelimited-record-shape%2Fv1%2Fcheck) records an independent paid test.

## Run locally

Use Node.js 22 or later. Run `npm ci` and `npm test`. The pure operation in `service.mjs` runs offline. Its inputs are defined in `request.schema.json`. The included Cloudflare Worker requires a `PAY_TO` binding containing the seller’s authorized Base receiving address.

Support: [jeremy@jeremycarter.ca](mailto:jeremy@jeremycarter.ca).
