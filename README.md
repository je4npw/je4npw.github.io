# Jean Patrick Wilhvock (`je4npw`) — Portfólio Pessoal

[![Netlify Status](https://api.netlify.com/api/v1/badges/5dfd2193-d685-43e2-b9aa-1541b64e758b/deploy-status)](https://app.netlify.com/sites/je4npw/deploys)

Site pessoal e portfólio técnico publicado em [je4npw.netlify.app](https://je4npw.netlify.app), apresentando minha atuação como **Cientista da Computação, fundador/arquiteto do SaaS GITER RT e consultor de TI & Gestão** em Joinville/SC.

## Stack

- **Next.js 16** (App Router com `output: "export"` para deploy estático)
- **React 19** + **TypeScript 5.9**
- **Tailwind CSS v4** (dual-theme com dark mode padrão e tipografia `Inter` + `JetBrains Mono`)
- **Lucide React** para ícones leves
- **Netlify** (`netlify.toml` configurado para publicar `./out` com redirecionamentos 301 e cabeçalhos de segurança)

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build Estático e Validação

```bash
npm run typecheck
npm run lint
npm run build
```

O build estático é gerado em `./out`.

## Manutenção de Conteúdo

Todo o conteúdo editorial (projetos, estudos de caso, stack, trajetória e canais de contato) está centralizado em `src/data/portfolio.ts`.
