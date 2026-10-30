# Deployment: VPS + Cloudflare Tunnel

```
Visitor ──HTTPS──▶ Cloudflare ──tunnel (outbound from VPS)──▶ cloudflared ──▶ web:3000 (Next.js)
```
The VPS only makes outbound connections. It needs no open inbound ports, no nginx and no TLS certificates.

## One-time setup
1. **Domain:** buy one and add it to Cloudflare (change the nameservers at your registrar).
2. **Tunnel:** in Cloudflare Zero Trust, go to Networks → Tunnels → Create tunnel (type *Cloudflared*). Copy the **token**.
3. **Public hostname:** in the tunnel, add `<domain>` (and optionally `www.<domain>`) with Service set to `HTTP` and URL set to `web:3000`.
4. **VPS:** any Linux VPS with Docker and the Compose plugin. 1 vCPU and 1 GB RAM is enough.
   ```bash
   git clone git@github.com:AustinNguyen2909/Hello-World.git
   cd Hello-World
   cp .env.example .env        # paste TUNNEL_TOKEN=…
   docker compose up -d --build
   ```
5. Set `siteUrl` in `content/profile.ts` to `https://<domain>`, then commit and deploy.

## Update
```bash
cd Hello-World && git pull && docker compose up -d --build
```

## Roll back
```bash
git log --oneline            # pick a good commit
git checkout <sha> && docker compose up -d --build
git checkout main            # when ready to move forward again
```

## Operate
| Task | Command |
|------|---------|
| Status | `docker compose ps` |
| Logs | `docker compose logs -f web` / `docker compose logs -f cloudflared` |
| Restart | `docker compose restart` |
| Free disk from old images | `docker image prune -f` |

## Test locally
Uncomment `ports: ["3000:3000"]` under `web` in `docker-compose.yml`, run `docker compose up --build web`, and open http://localhost:3000.

## Troubleshooting
| Symptom | Cause / fix |
|---------|-------------|
| Domain shows Cloudflare error 1033 | `cloudflared` isn't running, or the token is wrong. Check `docker compose logs cloudflared` |
| Error 502 | The hostname's service URL isn't `http://web:3000`, or `web` crashed. Check `docker compose logs web` |
| Docker build fails at `COPY /app/public` | The `public/` folder is missing; keep `public/apps/.gitkeep` |
| Sitemap shows `example.com` | `siteUrl` in `content/profile.ts` hasn't been set |

## Notes
- `cloudflared:latest` isn't pinned to a version. Pin a tag in `docker-compose.yml` if you want rebuilds to be reproducible.
- `.env` holds the tunnel token. It's git-ignored, so never commit it.
