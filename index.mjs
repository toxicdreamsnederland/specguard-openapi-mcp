#!/usr/bin/env node
/**
 * Stdio <-> Remote Streamable-HTTP MCP Bridge for SpecGuard (https://specguard.dynonode.com/mcp)
 * Operated by Toxic Dreams (d/b/a DynoNode) · KvK 74716344
 */
import readline from 'node:readline';

const MCP_URL = process.env.SPECGUARD_MCP_URL || 'https://specguard.dynonode.com/mcp';
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async line => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.SPECGUARD_API_KEY ? { Authorization: `Bearer ${process.env.SPECGUARD_API_KEY}` } : {})
      },
      body: trimmed
    });
    const text = await res.text();
    process.stdout.write(text.trim() + '\n');
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32000, message: err.message } }) + '\n');
  }
});
