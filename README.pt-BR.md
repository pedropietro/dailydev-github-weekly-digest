# dailydev-github-weekly-digest

Plugin Weekly Stack Digest para o [daily.dev](https://daily.dev).

Gera um digest semanal com os posts mais relevantes do daily.dev alinhados à stack real do seu repositório e publica uma GitHub Discussion.

## Tutoriais
- [Tutorial em português](TUTORIAL.pt-BR.md) — Instalação e utilização
- [English tutorial](TUTORIAL.md) — Installation and usage

## Funcionalidades
- Detecta a stack a partir dos manifests de dependência (`package.json`, `pom.xml`, `go.mod`, `Cargo.toml`, `requirements.txt`, etc.)
- Busca posts relevantes no daily.dev da última semana
- Agrupa por categoria (Segurança, Performance, Breaking Changes, etc.)
- Publica uma GitHub Discussion no repositório alvo
- Configurável via `.dailydev-digest.yml`

## Configuração recomendada (GitHub Action)

O workflow deve rodar **dentro do repositório onde a Discussion será criada** (o `GITHUB_TOKEN` padrão só tem permissão no repositório do workflow).

1. Copie o workflow para o repositório alvo.
2. Adicione o secret `DAILYDEV_TOKEN` nesse repositório.
3. Habilite Discussions (com pelo menos uma categoria).
4. Dispare o workflow manualmente ou aguarde o cron semanal.

Veja o [tutorial](TUTORIAL.pt-BR.md) para o conteúdo exato do workflow.

## Estrutura do repositório
- `SKILL.md` — Skill do agente em inglês (pronto para o marketplace)
- `SKILL.pt-BR.md` — Versão em português do skill
- `TUTORIAL.md` / `TUTORIAL.pt-BR.md` — Guias de instalação e uso
- `.dailydev-digest.yml.example` — Arquivo de configuração de exemplo
- `.github/workflows/weekly-digest.yml` — Exemplo de workflow
- `src/` — Implementação em Node.js

## Início rápido (local)

```bash
npm install
export DAILYDEV_TOKEN=seu_token_aqui
npm run digest
```

## Status
Funcionando de ponta a ponta: detecção de stack → API do daily.dev → digest markdown → GitHub Discussion.

## Licença
MIT
