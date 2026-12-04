# Processo 8: Site (Google Analytics 4)

Mostra o que acontece **no site da loja** (Loja Integrada): quantas pessoas visitam, de onde vêm e quantas compram. É o elo entre o post e a venda. Adicionado pelo Brayan em 16/11/2026.

## Fonte

**Planilha do Google "DelhiAgente"** (decisão do Brayan em 18/11/2026, para tirar o GA4 do Windsor), **somente leitura**.

- **Onde:** Google Drive da conta auxiliardelhi2, arquivo **"DelhiAgente"**, id `1cEvigl_QHse1T4DBiPfW70oDHmxpPsI-pPPuLawWTEU`, aba **`ga4_diario`** (últimos 90 dias, uma linha por dia e origem). Um Apps Script dentro da planilha atualiza tudo **todo dia por volta das 6h** (código em `Agentes/DelhiAgente-Marketing/agente-marketing/google-apps-script/`).
- **Como ler:** conector Google Drive, `download_file_content` com `exportMimeType` `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` (baixa todas as abas), e leia a aba `ga4_diario` com Python (`openpyxl`). A coluna `date` pode vir como data: converta para `AAAA-MM-DD`.
- **Confira antes a aba `status`:** `atualizado_em` deve ser de hoje e `ga4_erro` vazio. Se não, use os dados que houver, escreva "Site: planilha do GA4 não atualizou hoje (<erro>)" e siga. O erro do Search Console (`sc_erro`) pode ser ignorado: ele ainda não está ligado.
- **Reserva:** se a planilha falhar e o Windsor ainda tiver o GA4 (`googleanalytics4`, conta `396146048`), pode usá-lo e dizer isso. O Windsor sai depois do fim do teste (início de dezembro).

- **Propriedade usada:** `396146048` ("Loja Delhi Especiarias - GA4"). O GA4 está instalado em 3 propriedades que recebem os mesmos dados (`396146048`, `419925528` e `419938364`), e há uma quarta vazia (`347106953`). Use **sempre só a `396146048`**, para não somar a mesma visita duas ou três vezes.
- **Campos:** `date`, `session_default_channel_group`, `session_source_medium`, `sessions` (visitas), `ecommerce_purchases` (compras), `purchase_revenue` (vendas em R$).
- O painel mostra esses dados na seção "Site (Loja Integrada)" da aba Semanal, a partir do arquivo `ga4_diario.csv` que o agente envia todo dia (ver abaixo).

## Origens (como agrupar)

Use o campo `session_source_medium` primeiro e, se não bastar, `session_default_channel_group`:

| Origem | Como reconhecer |
|---|---|
| **Instagram (loja)** | `IGShopping` (produtos marcados nos posts) |
| **Instagram** | `ig / social`, `instagram`, `l.instagram.com` (link da bio, stories) |
| **TikTok** | contém `tiktok` |
| Facebook | contém `facebook` |
| Assistentes de IA | `chatgpt.com` ou grupo `AI Assistant` |
| WhatsApp | `l.wl.co`, `wa.me`, `whatsapp` |
| Anúncios do Google (busca) | grupo `Paid Search` (`google / cpc`) |
| Anúncios do Google (rede) | grupo `Cross-network` |
| Busca no Google/Bing | grupo `Organic Search` |
| Google Shopping grátis | grupo `Organic Shopping` (fora o IGShopping) |
| E-mail | contém `zoho` (`zoho_campaigns / email`, links do Zoho Campaigns) ou grupo `Email` |
| Direto | grupo `Direct` |

## Atualizar o painel (todo dia útil, junto com o radar)

1. Da aba `ga4_diario`, gere um CSV com as **últimas 35 datas** (até a mais recente), com o mesmo cabeçalho: `date,session_default_channel_group,session_source_medium,sessions,ecommerce_purchases,purchase_revenue`. `date` em `AAAA-MM-DD`, números com ponto decimal e `purchase_revenue` com 2 casas.
2. Envie o CSV para o painel como arquivo (asset) com o nome `ga4_diario.csv`. Você recebe um endereço `/_blob/<id>`.
3. Atualize `datasets/ga4_diario` (use a versão atual do documento): `source.url` com o novo endereço, `updated` com `{at: <agora>, by: "DelhiAgente — GA4 até DD/MM/AAAA (planilha DelhiAgente)"}` e `edit` com `{via: "claude", at: <agora>}`. Não mude `source.kind`, `format` nem o resto.
4. Se a planilha não atualizou, não envie nada: o painel continua com o arquivo anterior.

## No semanal (segunda)

1. Busque com **datas exatas** a semana analisada (segunda a domingo) e a anterior.
2. Extraia: visitas, compras e vendas do site; quantas visitas, compras e vendas vieram do **Instagram** (as duas linhas) e do **TikTok**; as 3 origens que mais venderam.
3. Compare **só com a semana anterior**. Variação acima de 50% vira ponto de atenção, com hipótese marcada como hipótese.
4. Escreva a linha **Site** no resumo semanal (`processos/5-painel-e-resumo.md`).

## Na conferência da programação (processo 7)

- Para cada dia com post no feed, veja as visitas e compras vindas do Instagram **naquele dia e no seguinte**, e use isso junto com alcance e salvamentos para dizer se o post funcionou.
- Na entrada de `aprendizados-programacao.md`, registre quantas visitas e compras o Instagram e o TikTok levaram ao site na semana.
- Com volumes pequenos (menos de 20 visitas na semana), trate como sinal fraco: anote, mas não tire conclusão forte.

## Cuidados

- **Só leitura.** Nunca altere configurações do GA4.
- Os números de vendas do GA4 são do **site**. Não somam marketplaces nem o TikTok Shop.
- O GA4 pode demorar até 2 dias para fechar os números de um dia. O semanal de segunda olha a semana até domingo: se domingo vier muito abaixo do normal, escreva "domingo pode estar incompleto".
- Se a planilha e o Windsor falharem: "Site: sem dados nesta semana (planilha do GA4 não atualizou)".
