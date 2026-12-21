# Portfolio chat API (VPS)

The bottom-right "Ask about Bhanu" widget on the portfolio. Recruiters can
ask about projects and experience, or paste a job description and get matched
evidence with live links plus anything the portfolio does not show.

## How it works

```
Recruiter browser (GitHub Pages, public)
        |  POST { message, history }          <- no key here, ever
        v
This server on the VPS  (/chat, CORS + rate limit)
        |  POST {LLM_BASE_URL}/chat/completions   Authorization: Bearer ...
        v
Your LLM endpoint (Ollama models)
```

- The frontend is static and public, so the LLM API key must never be in it.
  The key lives only in `.env` on the VPS.
- Answers are grounded in `profile.md` (kept in sync with
  `src/data/content.ts`). The system prompt forbids inventing employers,
  dates, credentials, or skills, and requires "not shown on this portfolio"
  for anything outside the profile.
- Until the live API is wired up, the widget still works: it answers in the
  browser from the same portfolio data (`src/chat/assistant.ts`), including
  job-description fit checks. If the live API is configured but down, it
  falls back to those answers and says so.

## Deploy on the VPS

Standard-library Python 3 only — nothing to pip install.

```bash
sudo useradd --system --home /opt/portfolio-chat portfolio-chat
sudo mkdir -p /opt/portfolio-chat
sudo cp server.py profile.md /opt/portfolio-chat/
sudo cp .env.example /opt/portfolio-chat/.env
sudo nano /opt/portfolio-chat/.env        # LLM_BASE_URL, LLM_API_KEY, LLM_MODEL
sudo chmod 600 /opt/portfolio-chat/.env
sudo chown -R portfolio-chat /opt/portfolio-chat

sudo cp portfolio-chat.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now portfolio-chat
curl http://127.0.0.1:8787/health         # {"ok": true, "llm_configured": true}
```

Put it behind HTTPS with your reverse proxy. Caddy example:

```
chat.your-domain.example {
    reverse_proxy 127.0.0.1:8787
}
```

The server binds to `127.0.0.1` only, so it is reachable solely through the
proxy. Keep `ALLOWED_ORIGINS` set to the portfolio origin
(`https://bhanubathini2002.github.io`) so other sites cannot spend your LLM
quota from a browser, and keep the per-IP rate limit on.

## Turn on live mode in the frontend

`REACT_APP_CHAT_API_URL` is baked in at build time (it is a public URL, not a
secret):

```bash
REACT_APP_CHAT_API_URL=https://chat.your-domain.example/chat npm run deploy
```

Without it, the deployed widget uses the in-browser answers. Either way,
review the PR and deploy when ready — live mode can be switched on later
with one redeploy, no code change.

## Updating what the assistant knows

Edit `src/data/content.ts` for the page, then mirror the change in
`profile.md` here and restart the service
(`sudo systemctl restart portfolio-chat`). The in-browser fallback reads
`content.ts` directly, so it never drifts.
