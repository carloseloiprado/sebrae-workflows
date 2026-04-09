# Rede Aqui Tem Sebrae — Gestão de Workflows

Protótipo de aplicação web para gestão dos fluxos de trabalho da Rede Aqui Tem Sebrae (Sebrae Minas).

## Stack
- React 18 + TypeScript + Vite
- Lucide React (ícones)
- CSS puro com variáveis de design system
- Dados mockados, sem backend

## Rodar localmente
```bash
npm install
npm run dev
# Acesse http://localhost:5173
```

## Build
```bash
npm run build   # saída em /dist
```

## Estrutura
```
src/
├── data/mockData.ts              # dados mockados, tipos TS
├── components/
│   ├── Sidebar.tsx               # menu lateral colapsável
│   ├── StatusBadge.tsx           # badge colorido de status
│   └── NewSolicitationModal.tsx  # modal de abertura de solicitação
├── pages/
│   ├── Dashboard.tsx             # página inicial
│   └── WorkflowPage.tsx          # página de cada fluxo
├── App.tsx                       # roteamento por estado
└── App.css                       # design system completo
```

## Fluxos
| Fluxo | Etapas |
|---|---|
| Novo Ponto da Rede | 8 |
| Indicação de Agente | 6 |
| Atualização de Dados | 5 |
| Indisponibilidade Temporária | 5 |
| Rescisão de Parceria | 6 |
| Desligamento de Agente | 5 |
