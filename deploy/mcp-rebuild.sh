#!/bin/sh
# Reconstruye el contenedor MCP si cambió su código (lo sube GitHub Actions a /opt/kumiworks/mcp).
sleep 5
cd /opt/kumiworks || exit 1
new=$(cat mcp/server.mjs mcp/contact.mjs mcp/package.json mcp/package-lock.json mcp/Dockerfile | sha256sum | cut -d" " -f1)
old=$(cat .mcp-hash 2>/dev/null)
[ "$new" = "$old" ] && exit 0
docker compose up -d --build && echo "$new" > .mcp-hash && echo "MCP reconstruido ($new)"
