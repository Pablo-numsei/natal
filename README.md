# Uma correspondência para Karina

Uma experiência de Natal em React + Vite, com ambientação medieval fantástica, envelope com lacre e carta em pergaminho.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `src/components/ChristmasScene.jsx`: cenário de inverno.
- `src/components/Snowfall.jsx`: partículas de neve leves em CSS.
- `src/components/Envelope.jsx`: envelope e interação de abertura.
- `src/components/ScrollLetter.jsx`: pergaminho e conteúdo da carta.
- `src/styles/`: estilos separados por responsabilidade.

## Notas de desempenho

- Cenário desenhado em CSS, sem imagens pesadas ou canvas.
- Quantidade limitada de partículas.
- Animações de entrada com Motion.
- Suporte a `prefers-reduced-motion`.
- Layout responsivo com foco em dispositivos móveis.

O texto atual da carta é um rascunho e deve ser personalizado antes da entrega.
