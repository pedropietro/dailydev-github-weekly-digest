# Weekly Stack Digest

Gera um digest semanal com os posts mais relevantes do daily.dev alinhados à stack real do repositório e publica (ou atualiza) uma GitHub Discussion.

## Quando usar
- Usuário pede "gerar digest", "weekly digest", "atualizar stack digest" ou "digest da stack".
- Execução agendada (GitHub Action, cron ou bot).

## Passos

1. Identifique o repositório (contexto atual ou `owner/repo` informado).

2. Leia os manifests de dependência na raiz (e workspaces, se existirem):
   - `package.json` (+ lockfile)
   - `go.mod`
   - `Cargo.toml`
   - `requirements.txt` / `pyproject.toml`
   - `pom.xml` / `build.gradle` / `build.gradle.kts`

3. Extraia as 5–10 tags/tecnologias mais relevantes.  
   Ignore dependências de desenvolvimento muito específicas, a menos que o arquivo `.dailydev-digest.yml` diga o contrário.

4. Busque no daily.dev os posts da última semana (ou período definido na config) para essas tags.  
   Ordene por engajamento (upvotes + comentários). Limite ao número máximo configurado (padrão 10).

5. Agrupe os posts nas categorias (só inclua a categoria se tiver pelo menos um post):
   - Breaking Changes & Migrations
   - Segurança
   - Performance
   - Developer Experience
   - Outros destaques

6. Gere o markdown no formato abaixo e publique ou atualize a Discussion.

## Formato da Discussion

```markdown
# Weekly Stack Digest – Semana de {{DD/MM}}

Digest automático baseado nas dependências deste repositório e nos posts mais relevantes do [daily.dev](https://daily.dev).

## Breaking Changes & Migrations
- [Título](https://daily.dev/posts/...) — resumo curto · ↑ {{upvotes}} · 💬 {{comentários}}

## Segurança
- ...

## Performance
- ...

## Developer Experience
- ...

---
*Gerado automaticamente · Configuração em `.dailydev-digest.yml` · Powered by daily.dev*
```

## Regras
- Use apenas dados reais retornados pela API do daily.dev. Nunca invente posts ou resumos.
- Sempre inclua o link original do post.
- Respeite o arquivo `.dailydev-digest.yml` da raiz do repositório quando ele existir (max_posts, categorias, lookback_days, ignore_dev_dependencies, etc.).
- Se houver menos de 3 posts relevantes, deixe isso claro no digest.
- Prefira atualizar a Discussion da semana em vez de criar uma nova, quando `update_existing: true`.

## Configuração opcional
Se existir `.dailydev-digest.yml` na raiz, leia e aplique as opções de agendamento, categorias, limites e menções.
