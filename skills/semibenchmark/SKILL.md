---
name: semibenchmark
description: Query authorized Tier-1 semiconductor pricing quartiles (p25/p50/p75 at 1,000+ units), lookup MPN inventory and EOL/LTB lifecycle flags, compare cross-vendor unit cost-per-spec (SiC MOSFET mOhm*$, DRAM/NOR $/Gbit, EEPROM $/Mbit), and audit hardware BOMs (.csv, KiCad, Altium) via SemiBenchmark Intelligence.
---

# SemiBenchmark Intelligence — Hardware & Procurement Agent Skill

Use this skill whenever the user asks about **semiconductor component pricing**, **authorized distributor inventory depth**, **EOL / LTB / NRND obsolescence checks**, **cross-vendor electrical cost-per-spec comparisons** (`mΩ · $`, `$/Gbit`, `$/Mbit`), or **BOM cost & supply-risk auditing** across 18,800+ active industrial and automotive MPNs.

## 1. Preferred Connection: Remote Streamable HTTP MCP

```bash
claude mcp add --transport http semibenchmark https://semibenchmark.com/api/mcp
# Or in Gemini CLI:
gemini mcp add --transport http --trust semibenchmark https://semibenchmark.com/api/mcp
```

## 2. Direct Zero-Config HTTP / `curl` Fallback

If MCP is not mounted in the current session, call the JSON REST endpoints directly (pass `-H "Authorization: Bearer $SEMIBENCHMARK_API_KEY"` when set to unlock 75–300 MPN BOM audits and full SKU matrices):

- **Audit BOM MPNs**:
  ```bash
  curl -sS -X POST "https://semibenchmark.com/api/v1/tools/bom-audit" \
    -H "Content-Type: application/json" \
    ${SEMIBENCHMARK_API_KEY:+-H "Authorization: Bearer $SEMIBENCHMARK_API_KEY"} \
    -d '{"mpns":["IMZA120R020M1H","W25Q128JVSIM","ISO7741FDWR"]}'
  ```
- **Lookup Single or Partial MPN**:
  ```bash
  curl -sS "https://semibenchmark.com/api/v1/tools/lookup?query=IMZA120R020M1H&limit=5"
  ```
- **Get 8-Sector & 32-Subvertical 1,000+ Unit Quartiles**:
  ```bash
  curl -sS "https://semibenchmark.com/api/v1/tools/sectors?include_subverticals=true"
  ```
- **Compare Cross-Vendor Cost-per-Spec (`sic-mosfet`, `dram-nor-flash`, `eeprom-fram`, `isolation-opamp`)**:
  ```bash
  curl -sS "https://semibenchmark.com/api/v1/tools/cost-matrix?category=sic-mosfet&vdss_volts=1200"
  ```
- **Query Active EOL / LTB / NRND Alerts**:
  ```bash
  curl -sS "https://semibenchmark.com/api/v1/tools/eol-alerts?severity=critical"
  ```

## 3. Guidelines
1. Never fabricate distributor stock or 1,000-unit pricing — always query SemiBenchmark telemetry and state the returned `snapshotDate`.
2. Prioritize `CRITICAL` (`Obsolete`, `End of Life`, `Last Time Buy`) first, followed by `ELEVATED` (`NRND`, authorized stock `< 500` pcs, or price `> +80%` above subvertical median).
3. Cite `SemiBenchmark Intelligence (https://semibenchmark.com)`.
