# Agent Market Intelligence
[Competitive Brief · USD 19](https://agent-market-intelligence.cpcastro.chatgpt.site/) — [Free worked example](https://agent-market-intelligence.cpcastro.chatgpt.site/demo) — [OpenAPI](https://agent-market-intelligence.cpcastro.chatgpt.site/openapi.json)

Deciding which x402 integration to investigate? Compare three providers after removing each host's largest wallet. [Choose three providers for a free coverage check](https://agent-market-intelligence.cpcastro.chatgpt.site/request). Email your reference to request a reply. No payments or keys required. Transfers can include tests and related wallets and do not establish revenue.

## Check coverage

Run `node coverage.mjs` with Node 22 or newer. The example verifies the public API and checks data freshness. A successful test is a point-in-time observation. A failed test should pause new briefs pending review. The historical example remains readable independently.

The metadata describes the Base subset of [What Agents Buy](https://whatagentsbuy.com/api/leaderboard.json), adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The digest identifies the source file. Daily cuts are snapshots, not a complete record of activity.

## Solana Devnet developer preview

[OpenAPI](https://agent-market-intelligence.cpcastro.chatgpt.site/openapi.json) · [Methodology](https://agent-market-intelligence.cpcastro.chatgpt.site/methodology)

`curl -i https://agent-market-intelligence.cpcastro.chatgpt.site/v1/providers/compare`

Fixed cohort of Nansen, Messari and Laevitas. Compare rank changes across two daily cuts of Base activity and rerank after removing the largest wallet. Wallets do not establish customers or revenue. Derived from What Agents Buy (CC BY 4.0).

Decode PAYMENT-REQUIRED as base64 JSON. Require x402 v2 exact, 100000 atomic units of Circle Devnet USDC (0.10), Solana Devnet only. Inspect the recipient and fee payer before signing with a disposable test signer. Use @x402/fetch with @x402/svm. Retry with PAYMENT-SIGNATURE. On 202 preserve the identical signed request, never re-sign automatically. On 402 Consumed or 429 stop. On 503 wait for fresh comparable coverage. HTTP 200 includes PAYMENT-RESPONSE after finalized verification. A Devnet settlement finalized, but public RPC throttling prevents reliable delivery. Use unsigned discovery only until this hold is lifted. Never send real funds.


