# AGENTS

## Mandatory Dev Checklist

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `npm run test`

## Quick Guide

- Stack: React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- Node: 22+
- Install: `npm install`
- Dev server: `npm run dev`

## Code Map

- App entry: `src/main.tsx`
- Screen flow: `src/App.tsx`
- Game state + persistence: `src/hooks/useBingoGame.ts`
- UI components: `src/components/`
- Pure game logic: `src/utils/bingoLogic.ts`
- Logic tests: `src/utils/bingoLogic.test.ts`
- Questions: `src/data/questions.ts`
- Tailwind/theme: `src/index.css`

## Project Rules

- Keep bingo mechanics pure in `src/utils/bingoLogic.ts`.
- Keep side effects/state orchestration in hooks/components.
- Preserve immutable board updates.
- Center square (index 12) is free and starts marked.
- Keep localStorage schema/version compatibility in `useBingoGame`.

## Existing Customizations

- Agents: `.github/agents/`
- Prompts: `.github/prompts/`
- Instructions:
  - `.github/instructions/frontend-design.instructions.md`
  - `.github/instructions/tailwind-4.instructions.md`

## Reference Docs

- [README.md](README.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
- [workshop/GUIDE.md](workshop/GUIDE.md)