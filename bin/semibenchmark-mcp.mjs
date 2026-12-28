#!/usr/bin/env node
/**
 * SemiBenchmark Intelligence — Local Stdio-to-Streamable-HTTP MCP Bridge
 * Zero external dependencies (Node.js >= 18).
 *
 * Bridges stdio JSON-RPC 2.0 MCP frames (for Claude Desktop, Cursor, Glama Inspector,
 * or offline stdio hosts) directly to https://semibenchmark.com/api/mcp.
 *
 * Optional environment variable:
 *   SEMIBENCHMARK_API_KEY=sb_live_... (unlocks 75-300 MPN BOM audits & full Pro matrices)
 */

import readline from "node:readline";

const ENDPOINT = process.env.SEMIBENCHMARK_MCP_URL || "https://semibenchmark.com/api/mcp";
const API_KEY = (process.env.SEMIBENCHMARK_API_KEY || "").trim();

const rl = readline.createInterface({
  input: process.stdin,
  terminal: false,
});

async function forwardFrame(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      }) + "\n"
    );
    return;
  }

  const isNotification = !Array.isArray(parsed) && parsed.id === undefined;

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": "semibenchmark-mcp-stdio/1.0.0",
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });

    if (res.status === 202 || isNotification) {
      return;
    }

    const text = await res.text();
    if (text && text.trim()) {
      // Ensure single-line JSON-RPC frame on stdout
      const compact = JSON.stringify(JSON.parse(text));
      process.stdout.write(compact + "\n");
    }
  } catch (err) {
    if (!isNotification) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed?.id ?? null,
          error: {
            code: -32603,
            message: `Upstream SemiBenchmark MCP error: ${err instanceof Error ? err.message : String(err)}`,
          },
        }) + "\n"
      );
    }
  }
}

rl.on("line", (line) => {
  void forwardFrame(line);
});
