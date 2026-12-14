# PROFISAFE — Ética, Segurança e Responsabilidade

Aplicação educativa em React para estudar postura ética, normas de segurança, uso responsável de informações e ferramentas, reconhecimento de erros e amadurecimento profissional.

## Requisitos
- Node.js 18 ou superior
- npm

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `profisafe` no VS Code.
3. Abra o terminal nessa pasta.
4. Execute:

```bash
npm install
npm run dev
```

5. Acesse o endereço local mostrado pelo Vite (normalmente http://localhost:5173).

## Gerar versão de produção

```bash
npm run build
```

Os arquivos prontos para publicação serão criados na pasta `dist`.

## Publicar gratuitamente na Vercel
1. Envie o projeto para um repositório GitHub.
2. Entre em https://vercel.com e importe o repositório.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Clique em Deploy.

## Funcionalidades
- 10 casos práticos com situação, atitude responsável e lição.
- Busca de casos.
- Simulador interativo de decisões.
- Quiz com 6 perguntas e resultado.
- Painel de progresso.
- Tema claro e escuro.
- Layout responsivo para computador e celular.
- Progresso dos casos salvo no navegador via LocalStorage.

Observação: o progresso e o tema ficam salvos no navegador/dispositivo utilizado. O projeto não possui login nem banco de dados.
