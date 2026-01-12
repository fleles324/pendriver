# Golden Dragon Soar

Aplicação web simples e profissional para exibir informações de contato quando um pendrive é encontrado. O foco é facilitar a devolução, com uma interface clara, acessível e otimizada para compartilhamento.

![Capa](public/placeholder.svg)

## Visão Geral
- Página inicial com dados de contato: nome, e‑mail, telefone e WhatsApp
- UI moderna com Tailwind + shadcn/ui (Radix)
- Metatags SEO e Open Graph configuradas
- Tipografia Inter e suavização de fontes habilitada

## Stack
- React 18 + Vite 6 (TypeScript)
- Tailwind CSS + shadcn/ui (Radix UI)
- React Router
- React Query (infra pronta para futuras integrações)
- lucide-react para ícones

## Requisitos
- Node.js 18+ (recomendado 20+)
- pnpm ou npm

## Instalação

```bash
# usando pnpm
pnpm install

# ou npm
npm install
```

## Desenvolvimento

```bash
# inicia o servidor de desenvolvimento
pnpm dev
# ou
npm run dev
```

Servidor padrão: http://localhost:5173/

## Build e Preview

```bash
# gera build de produção
pnpm build
# ou
npm run build

# faz preview do build
pnpm preview
# ou
npm run preview
```

## Scripts úteis
- dev: inicia o Vite no modo desenvolvimento
- build: cria artefatos de produção em dist/
- lint: executa ESLint no projeto
- preview: serve dist/ para verificação local

## Estrutura de Pastas (essencial)
- [index.html](file:///c:/Users/User/dyad-apps/golden-dragon-soar/index.html): metatags, favicon e fonte
- [src/main.tsx](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/main.tsx): bootstrap da aplicação
- [src/App.tsx](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/App.tsx): provedores e rotas
- [src/pages/Index.tsx](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/pages/Index.tsx): página principal
- [src/components/LostPendriveContact.tsx](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/components/LostPendriveContact.tsx): componente de contato
- [src/globals.css](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/globals.css): estilos globais e tokens

## Personalização
- Contatos: edite os dados no componente [LostPendriveContact.tsx](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/components/LostPendriveContact.tsx)
- SEO: ajuste título e metadescrição em [index.html](file:///c:/Users/User/dyad-apps/golden-dragon-soar/index.html)
- Cores e tipografia: modifique tokens em [globals.css](file:///c:/Users/User/dyad-apps/golden-dragon-soar/src/globals.css)

## Deploy
Esta aplicação é estática e pode ser hospedada em qualquer CDN (Vercel, Netlify, GitHub Pages etc.).

### Vercel (recomendado)
1. Faça push para um repositório (GitHub, GitLab ou Bitbucket)
2. Importe o projeto no Vercel
3. Build automático com `vite build` e saída em `dist/`
4. O arquivo `vercel.json` já está presente para ajustes finos caso necessário

## Acessibilidade
- Links de ação (e‑mail, telefone e WhatsApp) com ícones e rótulos claros
- Contraste adequado e foco na legibilidade

## Segurança e Privacidade
- Este projeto não coleta dados pessoais nem faz rastreamento
- As informações de contato estão visíveis por design para facilitar devoluções

## Créditos
- Feito com Dyad, Vite, React e shadcn/ui

## Licença
Projeto público sem licença declarada. Se desejar usar ou adaptar, entre em contato com o autor.
