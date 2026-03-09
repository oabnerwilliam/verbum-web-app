# Verbum Web App

Aplicação web React adaptada do projeto React Native Verbum para estudo bíblico.

## Tecnologias

- React 19
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- React Icons

## Instalação

```bash
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

## Build para produção

```bash
npm run build
```

## Preview da build

```bash
npm run preview
```

## Estrutura do Projeto

```
src/
├── core/
│   ├── components/     # Componentes reutilizáveis
│   ├── constants/      # Dados mockados
│   └── styles/         # Tema e tipografia
├── features/
│   ├── quiz/           # Funcionalidades de quiz
│   └── roadmap/        # Funcionalidades de roadmap
└── pages/              # Telas principais
```

## Adaptações do Mobile para Web

- Componentes React Native convertidos para HTML/CSS
- StyleSheet convertido para Tailwind CSS
- Expo Router substituído por React Router DOM
- Componentes nativos adaptados para web (View → div, Text → span/p, etc.)
- Ícones do Expo Vector Icons substituídos por React Icons
- Navegação adaptada para URLs web
