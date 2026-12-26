# Despliegue en el VPS

kumiworks.dev se sirve desde el VPS (194.26.100.79) con el Caddy de `/opt/n8n`.

- La web se publica sola: al fusionar en `main`, GitHub Actions compila y sube `dist/` a `/opt/kumiworks/site` con una clave limitada a esa carpeta (`rrsync`). Los secretos son `VPS_DEPLOY_KEY` y `VPS_KNOWN_HOSTS`.
- El servidor MCP (`mcp/`) se sube a `/opt/kumiworks/mcp`. En el VPS, `kumiworks-mcp-rebuild.path` (systemd) vigila esa carpeta y lanza `mcp-rebuild.sh`, que reconstruye el contenedor solo si cambió el código. Las copias están en `deploy/systemd/` y `deploy/mcp-rebuild.sh`.
- rsync usa `-c` (suma de comprobación) para no reescribir archivos iguales: sin eso, cada publicación tocaría el MCP y lo reconstruiría.
- Seguridad del VPS: SSH solo con clave, firewall (ufw: 22, 80 y 443) y fail2ban para SSH.
- `Caddyfile.kumiworks` es el bloque que va al final de `/opt/n8n/caddy_config/Caddyfile`. Ese archivo está montado suelto en el contenedor: edítalo sin cambiar el archivo (`>>` o Python con `open(p, 'w')`, nunca `sed -i`) y recarga con `docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile` desde `/opt/n8n`.
- El formulario de contacto (`mcp/contact.mjs`, POST /api/contact) envía por SMTP a hola@kumiworks.dev. Lee `SMTP_USER` y `SMTP_PASS` de `/opt/kumiworks/smtp.env` (contraseña entre comillas simples, `chmod 600`, nunca en el repo). Al cambiarlo: `docker compose up -d --force-recreate` desde `/opt/kumiworks`. Sin ese archivo responde 503 y la web ofrece el correo. Para comprobarlo sin enviar nada: `curl -i https://kumiworks.dev/api/contact` (405 = listo, 503 = faltan credenciales, 404 = falta actualizar Caddy o el contenedor). El despliegue hace esa comprobación, así que Caddyfile, compose.yml, mcp-rebuild.sh y smtp.env van al servidor antes de fusionar.
- GitHub Actions no sube `compose.yml`, `mcp-rebuild.sh` ni el Caddyfile: cópialos a mano cuando cambien.
- `compose.yml` es el de `/opt/kumiworks`: el contenedor `kumiworks-mcp`, en la red `n8n_default`.
