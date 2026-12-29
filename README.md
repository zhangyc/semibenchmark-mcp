# SemiBenchmark Intelligence — MCP Server & Hardware BOM Audit Skill

[![Add to Claude](https://img.shields.io/badge/Add_to-Claude-D97757?logo=claude&logoColor=white)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=SemiBenchmark&connectorUrl=https%3A%2F%2Fsemibenchmark.com%2Fapi%2Fmcp%2Fpro)
[![mcptry](https://mcptry.com/badge/com.semibenchmark/intelligence)](https://mcptry.com/servers/com.semibenchmark/intelligence)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/zhangyc/semibenchmark-mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/zhangyc/semibenchmark-mcp/badges/score.svg)](https://glama.ai/mcp/servers/zhangyc/semibenchmark-mcp)
[![Glama Remote Connector](https://glama.ai/mcp/connectors/com.semibenchmark/intelligence/badges/score.svg)](https://glama.ai/mcp/connectors/com.semibenchmark/intelligence)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Official **Model Context Protocol (MCP)** server (`2025-06-18` / `2025-03-26` Streamable HTTP + local `stdio` bridge), **OpenAPI 3.1 Action schema**, and **Agent `SKILL.md`** for **[SemiBenchmark Intelligence](https://semibenchmark.com)** — daily Tier-1 authorized semiconductor pricing quartiles (`p25 / p50 / p75` at 1,000+ units), cross-vendor unit cost-per-spec matrices (`mΩ · $`, `$/Gbit`, `$/Mbit`), active `EOL / LTB / NRND` obsolescence flags, and production BOM supply-risk auditing across **18,800+ active industrial & automotive MPNs**.

- **Homepage & Research Portal**: [https://semibenchmark.com](https://semibenchmark.com)
- **Interactive AI Connectors Setup Hub**: [https://semibenchmark.com/connectors](https://semibenchmark.com/connectors)
- **8-Sector & 32-Subvertical Quartile Indices**: [https://semibenchmark.com/indices](https://semibenchmark.com/indices)
- **Cross-Vendor Unit Cost-per-Spec Matrices (`mΩ·$`, `$/Gbit`)**: [https://semibenchmark.com/benchmarks](https://semibenchmark.com/benchmarks)
- **Production BOM Watch & Vector PDF Audit**: [https://semibenchmark.com/bom-watch](https://semibenchmark.com/bom-watch)

---

## Quickstart (Zero Install — Remote Streamable HTTP)

### 1. Claude Code CLI
```bash
# Public Free Tier (8 sectors, 32 subverticals, MPN lookup, up to 5-MPN BOM spot audit)
claude mcp add --transport http semibenchmark https://semibenchmark.com/api/mcp

# Pro / Team Tier (75–300 MPN full BOM audits & complete SKU matrices)
claude mcp add --transport http semibenchmark https://semibenchmark.com/api/mcp \
  --header "Authorization: Bearer sb_live_YOUR_API_KEY"
```

### 2. Claude Web (`claude.ai`) & ChatGPT Web (`chatgpt.com`)
- **Free Authless Endpoint**: `https://semibenchmark.com/api/mcp` *(Select "No Authentication")*
- **OAuth 2.1 + PKCE Pro Endpoint**: `https://semibenchmark.com/api/mcp/pro` *(Automatic RFC 9728 / 8414 / 7591 popup sign-in)*

### 3. Gemini CLI & Google Antigravity
```bash
gemini mcp add --transport http --trust semibenchmark https://semibenchmark.com/api/mcp
```

### 4. Cursor / Windsurf / VS Code (`mcp.json`)
```json
{
  "mcpServers": {
    "semibenchmark": {
      "url": "https://semibenchmark.com/api/mcp"
    }
  }
}
```

### 5. Local `stdio` Bridge (for stdio-only MCP clients)
```json
{
  "mcpServers": {
    "semibenchmark": {
      "command": "npx",
      "args": ["-y", "github:zhangyc/semibenchmark-mcp"],
      "env": {
        "SEMIBENCHMARK_API_KEY": "sb_live_OPTIONAL_PRO_KEY"
      }
    }
  }
}
```

### 6. Install as an Agent Skill (`Claude Code` / `Codex` / `Cursor` / `Antigravity`)
```bash
npx skills add zhangyc/semibenchmark-mcp
# or directly via curl:
mkdir -p .claude/skills/semibenchmark && \
curl -fsSL https://semibenchmark.com/skill.md -o .claude/skills/semibenchmark/SKILL.md
```

---

## 6 Read-Only Semiconductor Intelligence Tools

All tools declare `readOnlyHint: true`, `destructiveHint: false`, and `idempotentHint: true` for zero-interruption multi-step agent execution:

| Tool | Description | Free Quota | Pro / Team (`OAuth` or `API Key`) |
| :--- | :--- | :--- | :--- |
| `get_sector_benchmarks` | 1,000+ unit `p25 / p50 / p75` USD pricing quartiles, authorized stock depth & EOL counts across 8 sectors and 32 subverticals | Full 8 Sectors & 32 Subverticals | Full Dataset + Higher Throughput |
| `lookup_mpn_benchmark` | Exact/fuzzy MPN lookup across 18,800+ active chips with 1+ / 1k+ pricing, `% vs subvertical median`, and lifecycle flag | Up to 5 matches / call | Up to 25 matches / call |
| `audit_bom_risk_and_cost` | Batch production BOM audit flagging `Obsolete / EOL / LTB / NRND` risks, thin authorized pools (`<500` pcs), and overpayment vs median | Up to 5 MPNs / call | **75 MPNs** (Pro) / **300 MPNs** (Team) |
| `get_cost_per_spec_matrix` | Normalized electrical figure-of-merit matrices: SiC MOSFET `mΩ · $`, DRAM/NOR `$/Gbit`, EEPROM `$/Mbit`, Isolation/Op-Amp savings (defaults to Tier-1 Global Brands) | Top 3 Leaders Preview | Full Filterable SKU Matrices |
| `get_eol_and_supply_alerts` | Active industrial & automotive MPNs flagged `Obsolete`, `End of Life`, `Last Time Buy`, or `NRND` | Summary + 5 Sample Alerts | Complete 500+ MPN Risk Feed |
| `get_weekly_intelligence_brief` | Current weekly research executive summary and top entity-consolidated manufacturer benchmarks | Full Public Brief | Full Public Brief |

---

## Try Online via Glama & MCP Inspector

You can inspect SemiBenchmark's tool schemas, check its quality score, and test live calls right in your browser before installing:
- **Glama MCP Server Listing**: [https://glama.ai/mcp/servers/zhangyc/semibenchmark-mcp](https://glama.ai/mcp/servers/zhangyc/semibenchmark-mcp)
- **Glama Remote Connector**: [https://glama.ai/mcp/connectors/com.semibenchmark/intelligence](https://glama.ai/mcp/connectors/com.semibenchmark/intelligence)
- **Online MCP Inspector**: Test live JSON-RPC calls at [Glama MCP Inspector](https://glama.ai/mcp/inspector) or directly on [semibenchmark.com/connectors](https://semibenchmark.com/connectors)

---

## OpenAPI 3.1 (ChatGPT Custom GPT Actions & xAI Grok)

Import directly from URL in **ChatGPT Custom GPTs** (*Configure → Actions → Import from URL*) or xAI Grok tool definitions:
- `https://semibenchmark.com/openapi.json`

## License

MIT © [SemiBenchmark Intelligence](https://semibenchmark.com)
