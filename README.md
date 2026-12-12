# SpecGuard — OpenAPI 3.0/3.1 Linter, Breaking Diff, Instant Mock & MCP 2025-11-25 Server

[![MCP 2025-11-25](https://img.shields.io/badge/MCP-2025--11--25-10b981)](https://specguard.dynonode.com/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)

Deterministic **OpenAPI 3.0 / 3.1 (YAML & JSON)** contract linter, **OWASP API Security Top 10 (API1–API8)** autofix engine, **SemVer Breaking-Change Diff**, **Instant HTTPS Mock Server**, and **OpenAPI → MCP 2025-11-25 Tool Compiler** by **Toxic Dreams (d/b/a DynoNode)**.

- **Web Workbench & Instant Mocks:** https://specguard.dynonode.com/
- **Remote Streamable-HTTP MCP Endpoint:** `https://specguard.dynonode.com/mcp`
- **Glama Ownership Metadata:** https://specguard.dynonode.com/.well-known/glama.json
- **Support:** info@dynonode.com

---

## MCP Tools (4 Non-Overlapping `readOnlyHint` Tools)

| Tool | Description |
| :--- | :--- |
| `specguard_lint_openapi` | Parses OpenAPI 3.0/3.1 YAML or JSON specs, audits OWASP API1 BOLA, API2 Auth, API3 BOPLA (`additionalProperties: false`), and API4 Rate Limits, computing Readiness & OWASP Grade (`A–F`) with copy-paste autofix patches. |
| `specguard_diff_breaking_changes` | Diffs two OpenAPI specs and detects removed routes, newly required query/body fields, narrowed types, and removed `2xx` responses with SemVer bump recommendation (`major` / `minor` / `patch`). |
| `specguard_compile_mcp_tools` | Compiles OpenAPI REST operations into strict-typed `MCP 2025-11-25` tool schemas (`additionalProperties: false`, `outputSchema`, `annotations`). |
| `specguard_generate_mock_payload` | Resolves an OpenAPI path/method operation and `$ref` schemas to synthesize a deterministic HTTP status + JSON mock payload. |

---

## Quick Connect (`MCP 2025-11-25`)

```json
{
  "mcpServers": {
    "specguard": {
      "type": "streamable-http",
      "url": "https://specguard.dynonode.com/mcp"
    }
  }
}
```

Or run the lightweight zero-dependency stdio bridge locally:

```bash
npx -y github:toxicdreamsnederland/specguard-openapi-mcp
```

---

## Tiers & Explicit Hard Caps (No Seat Tax)

- **Free Instant Preview:** Up to `40` operations + `50` live mock requests / 24h at https://specguard.dynonode.com/
- **Pro API & Hosted Mock (`€19/mo`):** Max `10` active mock servers · `25,000` mock requests/mo · `500` CI lint/diff runs/mo · max `250` operations/spec
- **Release & Migration Pack (`€49 once`):** Max `1,000` CI runs (365d) · `50,000` mock requests · Signed Evidence + MCP Bridge ZIP
- **Team API Governance (`€149/yr`):** Max `25` active mock servers · `100,000` mock requests/mo · `2,500` CI runs/mo · max `500` operations/spec

*Operated by Toxic Dreams (d/b/a DynoNode) · KvK 74716344 · BTW NL002407479B40 · Dirk Boutsstraat 22, 5753 BD Deurne, NL*
