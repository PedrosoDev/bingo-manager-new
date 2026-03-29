# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

```bash
npm test          # Vitest em modo watch
npm run test:run  # Vitest single run (CI)
```

## TDD

Todo código deve ser precedido de testes. Siga o ciclo Red → Green → Refactor: escreva o teste antes, veja falhar, implemente o mínimo para passar, então refatore.

## Stack

- **Next.js 16.2.1** with App Router — this is a newer version with breaking changes from prior releases. Read `node_modules/next/dist/docs/` before writing any Next.js-specific code.
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss`, not the classic `tailwind.config.js` approach)

## Architecture

App Router only — no `pages/` directory. All routes live under `app/`.

- `app/layout.tsx` — root layout with Geist fonts and global CSS
- `app/page.tsx` — home page (currently default scaffold)
- `app/globals.css` — global styles

## Domain

**Bingo** agrupa cartelas e jogos. **Cartelas** são geradas automaticamente com números únicos e QR Code. Um **Jogo** pertence a um Bingo e tem status: `EM_ESPERA → EM_PROGRESSO → FINALIZADO | CANCELADO`.

Padrões de vitória: linha horizontal, vertical, diagonal, quatro quinas, cartela cheia. A verificação é automática a cada número sorteado.

Todos os eventos de jogo geram **logs de auditoria** (criação, mudança de status, números inseridos, vencedores, etc.).

### Arquitetura em camadas
- **Apresentação** — Next.js (admin + página pública sem autenticação)
- **Aplicação** — casos de uso (criar bingo, gerar cartelas, inserir número, verificar vencedores)
- **Domínio** — entidades: `Bingo`, `Jogo`, `Cartela`, `CartelaNoJogo`, `Resultado`, `Log`
- **Infraestrutura** — PostgreSQL + Prisma, geração de PDF e QR Code via libs Node

Eventos internos in-process (ex: `NumeroInserido` → verificar padrões → registrar log). Sem mensageria externa.

## Key Notes

- Tailwind v4 uses a CSS-first configuration (no `tailwind.config.js`). Customizations go in `app/globals.css` using `@theme`.
- Next.js 16 has significant API differences from v13/v14. Always consult `node_modules/next/dist/docs/` — especially `01-app/` for App Router patterns and `03-api-reference/` for component/function signatures.
