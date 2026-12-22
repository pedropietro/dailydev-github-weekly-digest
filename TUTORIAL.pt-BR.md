# Weekly Stack Digest — Tutorial de Instalação e Utilização

Este guia mostra como instalar e usar o **Weekly Stack Digest** para o daily.dev.

## O que ele faz

A ferramenta lê os arquivos de dependência do seu repositório, busca posts relevantes no daily.dev da última semana e gera um digest em markdown agrupado por categoria (Breaking Changes, Segurança, Performance, etc.).

## Pré-requisitos

- Node.js 18 ou superior
- Um token de acesso pessoal do daily.dev
- (Opcional) Token do GitHub, se quiser publicar Discussions automaticamente no futuro

## 1. Instalação

### Opção A — Clonar o repositório

```bash
git clone https://github.com/pedropietro/dailydev-github-weekly-digest.git
cd dailydev-github-weekly-digest
npm install
```

### Opção B — Usar como ferramenta local

Depois de clonar e instalar, você pode executar de qualquer repositório:

```bash
node /caminho/para/dailydev-github-weekly-digest/src/index.js
```

## 2. Obter um token do daily.dev

1. Acesse [daily.dev](https://daily.dev) e faça login.
2. Vá em Configurações → API / Personal Access Tokens (ou siga a documentação da Public API).
3. Crie um token e copie-o.

## 3. Uso básico

```bash
export DAILYDEV_TOKEN=seu_token_aqui
npm run digest
```

Ou diretamente:

```bash
DAILYDEV_TOKEN=seu_token_aqui node src/index.js
```

O script irá:
1. Detectar tecnologias a partir de `package.json`, `go.mod`, `Cargo.toml`, etc.
2. Buscar posts correspondentes no daily.dev
3. Imprimir um digest em markdown pronto para uso no terminal

## 4. Configuração (opcional)

Copie o arquivo de exemplo:

```bash
cp .dailydev-digest.yml.example .dailydev-digest.yml
```

Edite o `.dailydev-digest.yml` para alterar:
- Número de posts
- Dias de lookback
- Categorias
- Mínimo de upvotes

## 5. Usando com um agente de código (Claude Code, Cursor, Codex, etc.)

1. Aponte seu agente para o arquivo `SKILL.md` (ou `SKILL.pt-BR.md`) deste repositório.
2. Ou instale via o marketplace da comunidade daily.dev (depois de submetido).
3. Peça ao agente: “Gere o digest da stack desta semana”.

## 6. GitHub Action (agendada)

O repositório inclui um skeleton de workflow em `.github/workflows/weekly-digest.yml`.

Para ativar:
1. Adicione um secret no repositório chamado `DAILYDEV_TOKEN`.
2. Ajuste o cron se necessário.
3. Complete o TODO no workflow para chamar o script.

## Exemplo de saída

```markdown
# Weekly Stack Digest – Semana de 22/12

Digest automático baseado nas dependências deste repositório e nos posts mais relevantes do daily.dev.

## Breaking Changes & Migrations
- [Título do post](https://daily.dev/posts/...) — resumo curto · ↑ 42 · 💬 15

## Segurança
- ...
```

## Solução de problemas

- **Nenhuma tag detectada**: Certifique-se de executar o comando dentro de um repositório que tenha arquivos de dependência.
- **Erros de API**: Confirme se o `DAILYDEV_TOKEN` é válido e tem as permissões necessárias.
- **Digest vazio**: Tente aumentar o `lookback_days` na configuração.

## Próximos passos

- Submeter o plugin no marketplace do daily.dev usando o `SKILL.md`.
- Ajustar `src/fetch-posts.js` com os endpoints exatos da API do daily.dev.
- Adicionar publicação automática em GitHub Discussions.

---

Para a versão em inglês, veja [TUTORIAL.md](TUTORIAL.md).
