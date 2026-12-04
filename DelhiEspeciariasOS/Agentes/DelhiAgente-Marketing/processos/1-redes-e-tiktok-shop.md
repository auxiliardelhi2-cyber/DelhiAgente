# Passo 1: Redes e TikTok Shop

## Fonte

Instagram e TikTok: Windsor.ai, **somente leitura** (ferramenta de buscar dados; nunca as de ação ou envio de arquivos). TikTok Shop: **Bling** (seção abaixo).

| Conector Windsor | Conta | Campos usados |
|---|---|---|
| `instagram` | delhiespeciarias | `date`, `views`, `reach`, `accounts_engaged`, `total_interactions`; posts: `timestamp`, `media_type`, `media_permalink`; seguidores: `followers_count` |
| `tiktok_organic` | Delhi Especiarias | `date`, `video_views`, `likes`, `comments`, `shares`, `profile_views` |

O painel já puxa esses dados sozinho. Neste passo você **confere** os números e **extrai** o que vai para o resumo.

## O que extrair (semana analisada)

- Instagram: visualizações, interações, posts publicados, seguidores (hoje), dias desde o último post.
- TikTok: visualizações, curtidas.
- TikTok Shop (Bling, só atendidos): pedidos, vendas em R$ e ticket médio.
- Para cada número: variação **contra a semana anterior**. A média de 4 semanas fica desativada enquanto o Windsor estiver no plano de teste, que só guarda 30 dias de histórico. Não tente calculá-la nem a marque como pendente.

## TikTok Shop: pelo Bling, só pedidos atendidos (Brayan, 30/11/2026)

Desde 30/11/2026 o TikTok Shop vem do **Bling** (conector oficial, somente leitura), não mais do Windsor: o Windsor trazia dias faltando (na semana de 23/11, 22 pedidos e R$ 893,80 contra 38 pedidos no Bling).

- **Busca:** `listSalesOrders` com `idLoja` **205653222** (TikTok Shop), `dataInicial` e `dataFinal` da semana (datas exatas), `fields` `id, numero, data, total, situacao`, `buscar_tudo` true.
- **Conta só pedidos atendidos:** situação **9 = "Atendido"** (conferido no Bling em 30/11/2026). Pedidos em aberto (6), em andamento (15), cancelados (12) e outros ficam fora. Decisão do Brayan: "leve em consideração somente os pedidos atendidos".
- **Extraia:** pedidos atendidos, total em R$ (soma de `total`) e ticket médio (total ÷ pedidos). O `total` do Bling é o total do pedido e pode incluir frete: chame de "vendas (Bling)", não de GMV.
- **Pedidos ainda não atendidos:** os últimos dias da semana podem ter pedidos que viram "Atendido" depois. Na segunda, se houver pedidos da semana ainda em aberto ou em andamento, escreva quantos são ("+3 ainda em aberto"), sem somá-los.
- **Variação:** contra a semana anterior, buscada do mesmo jeito (só atendidos).
- Se o Bling não responder, escreva "TikTok Shop: sem dados nesta semana (Bling não respondeu)" e não use outra fonte.
- O card do TikTok Shop no painel ainda lê o Windsor (o agente não altera o código do painel): quando o Windsor parar, o card fica sem dados e vale o número do resumo semanal.

## Como buscar

- Use sempre **datas exatas** (`date_from` e `date_to`), não períodos prontos como "últimos 7 dias".
- Confira se a resposta trouxe exatamente os 7 dias da semana analisada. Se faltar ou sobrar um dia (datas deslocadas), repita a busca. Se o problema continuar, registre no resumo.

## Checagens

- **Variação acima de 50%** em relação ao último resumo vira "ponto de atenção", com uma hipótese marcada como hipótese. Exemplo: "Hipótese: subiu porque houve 2 posts".
- Dia com valor vazio: anote e não corrija por conta própria.
- **Interações negativas no Instagram** (ex.: −1) vêm da própria plataforma (curtidas desfeitas). Não corrija e só cite no resumo se mudarem o total da semana.
- **Zero na semana inteira** em uma fonte: trate como possível falha de coleta, não como queda. Escreva "conferir: possível falha de coleta" e não calcule variação para essa fonte.
- **Se o Windsor não responder**, registre: "Redes: sem dados nesta semana (Windsor não respondeu)".
