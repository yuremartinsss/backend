# Deploy no Vercel (Express)

Este repositório está pronto para o Vercel.

## O que foi adicionado
- `api/index.js`: entrypoint Serverless do Vercel que chama o app Express de `src/index.js`.

## Variáveis de ambiente necessárias (Project → Settings → Environment Variables)
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY` (se usar e-mails)
- `LASTLINK_WEBHOOK_TOKEN` (para validar webhooks da Lastlink)

## Testes rápidos após o deploy
- Abra `https://SEU-PROJ.vercel.app/health` → deve retornar 200.
- Abra `https://SEU-PROJ.vercel.app/webhook/logs` → deve responder JSON.
