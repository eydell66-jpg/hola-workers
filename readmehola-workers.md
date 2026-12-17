# hola-workers

Primer despliegue de una app Next.js en Cloudflare Workers con
@opennextjs/cloudflare. Una sola página con mi nombre y la fecha de build.

**URL pública:** https://hola-workers.fernanda-tueste.workers.dev

## Local

    npm install
    npm run dev        # desarrollo
    npm run preview    # como Worker, en local

## Despliegue

    npx wrangler login
    npm run deploy