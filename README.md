# Longevità (slug: `longevita`)

SaaS completo em PT-BR com landing premium + app interno para execução organizada de rotas de renda extra.

## Stack
- Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion
- Prisma + SQLite (obrigatório)
- NextAuth (Google + Credentials)
- Verificação de e-mail via Resend
- Checkout mock com status de assinatura no banco

## Executar localmente
```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run seed
npm run generate:brands
npm run dev
```

Acesse: `http://localhost:3000`

## Fluxo de assinatura mock
1. Usuário vê landing.
2. Faz login/cadastro.
3. Seleciona plano (cria `pending`).
4. Admin ativa no `/admin`.
5. Usuário passa no paywall e usa o app.

## Estrutura
- `app/`: páginas landing, auth, dashboard, rotas, tools, metrics, reports, settings, admin
- `app/api`: endpoints de auth, métricas, assinatura, progresso e admin
- `prisma/`: schema + seed
- `data/`: slugs de marcas e rotas
- `scripts/generate-brand-icons.ts`: gera SVGs locais via simple-icons
- `public/brands`: logos locais

## Observações
- Dashboard/relatórios mostram somente dados inseridos pelo próprio usuário.
- Avaliações na landing são marcadas como **EXEMPLO (pré-lançamento)** para evitar alegações falsas.


## Observação sobre index.html
Este projeto é Next.js; o arquivo `index.html` na raiz é apenas informativo. Para ver o site rode `npm run dev`.
