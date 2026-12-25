# Solana RugCheck & DEX Liquidity MCP (`io.github.FOBRYN/solana-rugcheck-mcp`)

Remote **Streamable HTTP Model Context Protocol (MCP)** server for Solana SPL / Token-2022 rug checks, mint & freeze authority audits, Raydium/PumpSwap DEX liquidity previews, and dual-rail Solana SPL USDC x402 API discovery.

- **Remote MCP Endpoint:** `https://chainlens-web.dlagdhi.workers.dev/mcp/solana`
- **Official MCP Registry:** `io.github.FOBRYN/solana-rugcheck-mcp`
- **x402 Dual-Rail Pro API:** [`https://chainlens-x402-api.dlagdhi.workers.dev`](https://chainlens-x402-api.dlagdhi.workers.dev)
- **Starter Kits Store (`$9–$19 USDC`):** [`https://chainlens-web.dlagdhi.workers.dev/store`](https://chainlens-web.dlagdhi.workers.dev/store)

## Connect in Any MCP Client

```json
{
  "mcpServers": {
    "solana-rugcheck": {
      "url": "https://chainlens-web.dlagdhi.workers.dev/mcp/solana"
    }
  }
}
```

## Tools (5)

| Tool | Purpose |
| --- | --- |
| `quick_solana_token_check` | Fast SPL/Token-2022 rug-risk check (mint/freeze authority, permanent delegate, transfer fee) + x402 `/api/v1/solana/rug-score` upgrade |
| `check_solana_mint_authorities` | Live `jsonParsed` Solana RPC authorities, decimals, supply & extensions + x402 `/api/v1/solana/token-audit` upgrade |
| `get_solana_dex_liquidity` | Live DexScreener Solana-filtered pairs (Raydium, PumpSwap, Orca, Meteora) + FDV/liquidity ratio |
| `list_solana_paid_x402_apis` | Live dual-rail Solana SPL USDC x402 v2 paid endpoints (PayAI gas-sponsored) |
| `get_solana_agent_kits` | Non-custodial Solana & Base USDC developer kits (`$9–$19 USDC`) |

## License

MIT
