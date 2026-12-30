# orcazap_politicas_vercel_page

Site oficial dos documentos legais do aplicativo OrçaZap (Next.js, App Router, TypeScript).

| Rota | Conteúdo |
|---|---|
| `/` | Apresentação e links |
| `/privacidade` | Política de Privacidade |
| `/termos` | Termos de Uso |
| `/sitemap.xml`, `/robots.txt` | Gerados no build |

## Antes de publicar

1. Preencha os valores entre colchetes em `lib/site.ts`.
2. Faça a revisão jurídica dos textos.
3. Ao mudar um documento, atualize `updatedAt` e `updatedAtLabel` em `lib/site.ts`.
4. Se o app mudar (compras, login, backup próprio, novos SDKs), revise os textos e o
   formulário de Segurança dos dados da Play Console.

## Rodar localmente (Node 20.9 ou superior)

```powershell
npm install
npm run dev
```

## Validar

```powershell
npm run typecheck
npm run build
npm start
```

## Publicar na Vercel

Importe o repositório em vercel.com/new. O Next.js é detectado automaticamente, sem
configuração extra. `NEXT_PUBLIC_SITE_URL` (ver `.env.example`) só é necessário se o
endereço oficial for diferente do domínio de produção que a Vercel atribui.
