# dailydev-github-weekly-digest

Plugin Weekly Stack Digest para o [daily.dev](https://daily.dev).

Gera um digest semanal com os posts mais relevantes do daily.dev alinhados à stack real do seu repositório e publica (ou atualiza) uma GitHub Discussion.

## Tutoriais
- [Tutorial em português](TUTORIAL.pt-BR.md) — Instalação e utilização
- [English tutorial](TUTORIAL.md) — Installation and usage

## Funcionalidades
- Detecta a stack a partir dos manifests de dependência (`package.json`, `go.mod`, `Cargo.toml`, `requirements.txt`, etc.)
- Busca posts relevantes no daily.dev da última semana
- Agrupa por categoria (Breaking Changes & Migrations, Segurança, Performance, Developer Experience, etc.)
- Publica ou atualiza uma GitHub Discussion
- Configurável via `.dailydev-digest.yml`

## Estrutura do repositório
- `SKILL.md` — Skill do agente em inglês (pronto para o marketplace)
- `SKILL.pt-BR.md` — Versão em português do skill
- `TUTORIAL.md` / `TUTORIAL.pt-BR.md` — Guias de instalação e uso
- `.dailydev-digest.yml.example` — Arquivo de configuração de exemplo
- `.github/workflows/weekly-digest.yml` — Skeleton da GitHub Action
- `src/` — Implementação em Node.js
  - `src/index.js` — Entrada do CLI
  - `src/extract-stack.js` — Detecta a stack
  - `src/fetch-posts.js` — Busca na API do daily.dev
  - `src/generate-digest.js` — Gera o markdown
- `LICENSE` — Licença MIT

## Início rápido

```bash
npm install
export DAILYDEV_TOKEN=seu_token_aqui
npm run digest
```

Veja o [tutorial completo em português](TUTORIAL.pt-BR.md) para instruções detalhadas.

## Status
Estágio inicial. O skill está pronto para submissão no marketplace do daily.dev. Os scripts Node.js fornecem uma base funcional (os endpoints da API podem precisar de ajuste).

## Licença
MIT
