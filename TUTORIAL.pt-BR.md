# Weekly Stack Digest — Tutorial de Instalação e Utilização

Este guia mostra como instalar e usar o **Weekly Stack Digest** para o daily.dev.

## O que ele faz

A ferramenta lê os arquivos de dependência do seu repositório, busca posts relevantes no daily.dev da última semana e gera um digest em markdown agrupado por categoria. Também pode publicar o digest como uma GitHub Discussion.

## Pré-requisitos

- Node.js 18 ou superior
- Um token de acesso pessoal do daily.dev
- Um repositório GitHub com Discussions habilitadas

## 1. Instalação local

```bash
git clone https://github.com/pedropietro/dailydev-github-weekly-digest.git
cd dailydev-github-weekly-digest
npm install
```

```bash
export DAILYDEV_TOKEN=seu_token_aqui
npm run digest
```

## 2. Recomendado: GitHub Action no repositório alvo

O workflow deve ficar **no repositório onde a Discussion deve aparecer** (o `GITHUB_TOKEN` padrão não consegue criar Discussions em outros repositórios).

### Passos

1. Habilite Discussions no repositório alvo e crie pelo menos uma categoria (ex.: General).
2. Adicione o secret `DAILYDEV_TOKEN`.
3. Crie `.github/workflows/weekly-digest.yml` com o seguinte conteúdo:

```yaml
name: Weekly Stack Digest

on:
  schedule:
    - cron: '0 12 * * 1'  # Toda segunda-feira às 12:00 UTC
  workflow_dispatch:

jobs:
  digest:
    runs-on: ubuntu-latest
    permissions:
      discussions: write
      contents: read

    steps:
      - name: Checkout this repository (stack source)
        uses: actions/checkout@v4
        with:
          path: target-repo

      - name: Checkout digest tool
        uses: actions/checkout@v4
        with:
          repository: pedropietro/dailydev-github-weekly-digest
          path: digest-tool

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        working-directory: digest-tool
        run: npm install

      - name: Generate and publish digest
        working-directory: digest-tool
        env:
          DAILYDEV_TOKEN: ${{ secrets.DAILYDEV_TOKEN }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          REPO_ROOT: ${{ github.workspace }}/target-repo
          REPO_OWNER: ${{ github.repository_owner }}
          REPO_NAME: ${{ github.event.repository.name }}
        run: node src/index.js
```

4. Dispare o workflow manualmente na aba Actions para testar.

## 3. Configuração (opcional)

Copie `.dailydev-digest.yml.example` para `.dailydev-digest.yml` no repositório alvo para personalizar número de posts, dias de lookback, categorias etc.

## Solução de problemas

- **No Discussion category found**: Habilite Discussions e crie uma categoria.
- **Erros de permissão**: Certifique-se de que o workflow roda no mesmo repositório onde a Discussion é criada.
- **Digest vazio**: Verifique se existem arquivos de dependência e se o `DAILYDEV_TOKEN` é válido.

---

Para a versão em inglês, veja [TUTORIAL.md](TUTORIAL.md).
