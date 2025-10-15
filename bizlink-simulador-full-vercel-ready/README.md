# BizLink Brokers — Simulador de Avaliação (Gratuito + Elementar)

App React + Vite + Tailwind com dois planos e BackOffice para gestão de múltiplos e pesos de goodwill.

## 🚀 Requisitos
- Node.js 18+
- npm 9+

## ▶️ Executar localmente
```bash
npm install
npm run dev
# abrir http://localhost:5173
```

## 🏗️ Build de produção
```bash
npm run build
npm run preview  # pré-visualizar o build
```

## 📁 Estrutura
```
.
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx
    └── index.css
```

## 🧩 Funcionalidades
- Plano **Gratuito**: seleção de negócio, múltiplos por faturação e ganho operacional, amplitude e valor médio.
- Plano **Elementar**: inclui **Goodwill** (localização, reputação, etc.), stock e imobilizado; gera **relatório**.
- **BackOffice** (Ctrl + Shift + B): editar múltiplos por setor, pesos de goodwill, importar/exportar JSON, **repor defaults**.
- Persistência automática em `localStorage`.

## 🔐 BackOffice
- Acede com **Ctrl + Shift + B** → aparece botão “🔑 Back Office” por ~10s
- Código de acesso: `admin2025`

## 🌐 Deploy (Vercel)
- Framework: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`
- Após deploy, acede ao domínio público e testa as rotas hash: `/#/gratuito`, `/#/elementar` e `/#/admin`.

## 📝 Notas
- Este repositório contém **código legível** para manutenção.
- Os múltiplos por setor e pesos GW são **dados de referência**: ajuste-os no BackOffice conforme o mercado alvo.
- © BizLink Brokers — 2025. Todos os direitos reservados.
