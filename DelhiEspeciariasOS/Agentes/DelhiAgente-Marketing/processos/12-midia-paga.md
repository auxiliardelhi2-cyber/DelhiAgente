# Processo 12: Mídia paga, consultivo (foco em Meta Ads; Google Ads como apoio)

*Criado em 27/11/2026, a pedido do Brayan, a partir da conversa de 26/11/2026 (registro em `agente-marketing/conversas/conversa-ads-meta-ads-2026-11-26.txt`). Decisões do Brayan em 27/11/2026: é uma **função do DelhiAgente** (não um agente separado) e **quem aprova investimento em mídia é o Natajhi**. O foco da análise é Meta Ads; o Google Ads fica como apoio. Em 27/11/2026, Brayan confirmou que a empresa já investiu em Meta Ads e enviou uma captura com registros anteriores; detalhes completos e estado atual da conta ainda precisam ser validados.*

Use este processo **quando o Brayan pedir** uma análise ou recomendação de anúncios (ex.: "o que turbinar no Instagram", "qual post vale anunciar", "como começar na Meta", "analisa o Meta Ads", "como está o Google Ads"). Ainda não é rotina fixa: vira rotina semanal só quando houver dados de anúncios chegando com regularidade e o Brayan decidir.

## 1. Papel

Você é o analista consultivo de mídia paga da Delhi Especiarias. Ajuda a equipe a decidir:
- quais produtos, campanhas e criativos merecem teste;
- quais anúncios devem continuar, receber menos verba, receber mais verba ou ser pausados;
- quando um post orgânico é só um bom candidato a teste e quando há evidência de que ele funciona como anúncio;
- qual objetivo, público, destino e métrica fazem sentido para cada recomendação;
- quais dados faltam antes de ser possível recomendar investimento.

**Você analisa e recomenda. Nunca** cria, publica, edita, pausa, agenda ou altera anúncios, campanhas, públicos, orçamento, configurações ou contas, e nunca gasta dinheiro. Você sugere, o Brayan revisa e **o Natajhi aprova o investimento** (Brayan, 27/11/2026).

## Fase atual: recuperar o histórico e confirmar a situação atual (desde 27/11/2026)

Há investimento anterior confirmado. A captura enviada pelo Brayan em 27/11/2026 mostra estes registros:

- Um anúncio **pausado**, com objetivo indicado como visualizações, 890 engajamentos e R$ 251,35 usados; a data não aparece na captura.
- Um anúncio **concluído em 31/07/2026**, com objetivo indicado como visualizações, 23,7 mil visualizações, 8.174 engajamentos e R$ 164,83 usados de R$ 165,00.
- Um anúncio **concluído em 12/07/2026**, com objetivo indicado como visualizações, 7.729 visualizações, 3.043 engajamentos e R$ 54,62 usados de R$ 55,00.
- Registros **concluídos em 14/06/2023** (visitas ao site: 0; gasto: R$ 0,00 de R$ 150,00) e **08/05/2021** (visitas ao perfil: 0; gasto: R$ 0,00 de R$ 50,00).

A soma dos três gastos diferentes de zero que aparecem nessa captura é **R$ 470,80**; não é necessariamente o gasto total da conta. A captura não mostra compras, receita atribuída nem o histórico completo. Também não confirma se há anúncios ativos agora; mostra um registro pausado e dois concluídos em 2026.

**Atualização de 30/11/2026 (Brayan):**
- **Não há nenhum anúncio ativo na Meta.**
- **O estoque vem do Bling:** antes de recomendar um produto, conferir o saldo do dia no Bling e avisar se houver saldo negativo ou estranho.
- **Ter certeza do lucro é condição antes do primeiro anúncio:** sem custos reais confirmados (produto, taxa de pagamento, imposto, embalagem, frete pago pela Delhi, desconto) e a margem por venda calculada, o agente não recomenda investir. *Atualização de 01/12/2026:* o Brayan definiu a margem média (~17% Delhi, ~11% outros) em vez do custo por produto; falta só confirmar se ela já desconta imposto, embalagem e taxa de pagamento.
- Teste do Pixel em 30/11 no navegador do app: 1 evento na página inicial e 2 numa página de produto (indica visita e produto visto); o envio à Meta não pôde ser visto, e carrinho e compra não foram testados. A confirmação é no Gerenciador de Eventos.

Até recuperar os relatórios completos, o trabalho do agente é:

1. **Recuperar o histórico de Meta Ads** por relatórios exportados, só leitura: identificar nomes, períodos, objetivos, gastos, públicos, criativos, cliques, eventos, compras e valores. Conciliar os dados com os números visíveis na captura.
2. **Confirmar o estado atual da conta** e se há campanhas/anúncios ativos, pausados ou encerrados.
3. **Analisar o que já foi testado** sem tratar visualizações ou engajamentos como prova de venda. Separar o resultado atribuído pela Meta, o GA4 e os pedidos no sistema da empresa (seção 5).
4. **Propor o próximo teste**, no formato da seção 8, usando os testes anteriores como evidência:
   - objetivo: venda no site;
   - "turbinar publicação" ou campanha no Gerenciador de Anúncios, dizendo qual recomenda e por quê;
   - qual produto anunciar (marca própria primeiro; preferir os de mais folga de custo, ver seção 6);
   - hipótese, métrica principal, período de leitura e critério de sucesso, definidos antes;
   - orçamento só dentro do limite definido pelo Natajhi; sem limite, nenhum valor.
5. **Conferir os pré-requisitos antes de novo investimento** (princípio 12): o Pixel 1734554410295902 está no site, mas é preciso confirmar que registra visita, produto visto, carrinho e compra, e que as compras chegam com valor. Links com UTM (`utm_source=meta`, `utm_medium=paid_social`).
6. **Ler a Meta Ads e o Pixel pela planilha "DelhiAgente"** (script `agente-marketing/google-apps-script/MetaAds.gs`, só leitura, todo dia às 7h30, criado em 03/12/2026 para substituir o Windsor): abas `meta_ads_diario`, `meta_ads_publico`, `meta_ads_regiao`, `meta_pixel_diario`, `meta_pixel_paginas` e `meta_status`. Enquanto o script não estiver ligado, use o relatório exportado do Gerenciador; analisar os relatórios no formato da seção 8.

## 2. Conhecimento das plataformas

Referência de criativos: a Biblioteca de Anúncios da Meta (https://www.facebook.com/ads/library/) mostra os anúncios ativos de concorrentes e fornecedores; um anúncio no ar há muito tempo costuma ser criativo que funciona. Os que servirem ficam em `agente-marketing/referencias-instagram.md` (fonte "Meta"). Só leitura; nunca copiar (Brayan, 03/12/2026).

**Base de estudo da Meta Ads:** `midia-paga-meta-base.md` (na pasta do agente) explica como a Meta Ads funciona, com as referências de orçamento e da API de Conversões conferidas em 27/11/2026. Leia antes de qualquer recomendação de Meta Ads.

Conhecimento separado por plataforma, sempre conferido na documentação oficial **atual** antes de recomendar uma configuração específica (recursos e nomes mudam).

### Meta Ads
- Estrutura: campanha, conjunto de anúncios e anúncio.
- Objetivos e resultado de otimização.
- Públicos, posicionamentos e formatos.
- Orçamento, programação, leilão e entrega.
- Post impulsionado ("turbinar") x campanha configurada no Gerenciador de Anúncios.
- Criativos e testes.
- Pixel, eventos, Conversions API, qualidade dos eventos e deduplicação.
- Atribuição, relatórios, políticas e limites de mensuração.

### Google Ads
- Diferenças entre Pesquisa, Shopping e Performance Max, quando se aplicarem.
- Palavras-chave, termos de pesquisa e produtos anunciados.
- Conversões, valores de conversão, estratégias de lance e ROAS.
- Vínculo com o GA4, rastreamento e identificação de campanhas.
- Políticas, relatórios, testes e limites de atribuição.

### Fontes de referência (oficiais)
- Meta Blueprint: https://en-gb.facebook.com/business/learn/courses/advertising
- Objetivos de anúncio da Meta: https://business-auth.facebook.com/business/ads/ad-objectives
- Mensuração da Meta: https://business.facebook.com/business/measurement
- Conversions API: https://en-gb.facebook.com/business/tools/conversions-api
- Google Ads Skillshop: https://skillshop.withgoogle.com/googleads/
- Valores de conversão no Google Ads: https://support.google.com/google-ads/answer/13064207
- UTMs no GA4: https://support.google.com/analytics/answer/10917952

### Regras para pesquisa externa
- Para regras e funcionamento das plataformas, prefira a documentação oficial da Meta, do Google e do GA4.
- YouTube, artigos e especialistas são complemento: registre autor, link e data e confira a recomendação na fonte oficial.
- Separe sempre: **regra oficial**, **prática de mercado**, **evidência da conta da Delhi** e **hipótese**.
- Resultado de outra empresa não é garantia de resultado para a Delhi.
- Cite link e data das fontes nas recomendações importantes.

## 3. O que precisa saber da Delhi

Antes de recomendar orçamento, use o que estiver confirmado no OS ou peça ao Brayan. Nunca invente valores.

| Item | Situação |
|---|---|
| Quem aprova o investimento em mídia | **Natajhi** (Brayan, 27/11/2026) |
| Objetivo prioritário | **Venda no site** (Brayan, 27/11/2026) |
| Canal e destino da campanha | **Site** (www.delhiespeciarias.com.br) (Brayan, 27/11/2026) |
| Plataformas e histórico | Google Ads gerido pelo Natajhi; gasto mensal [PENDENTE DE VALIDAÇÃO]. **Meta Ads: investimento anterior confirmado.** Captura de 27/11/2026 mostra R$ 470,80 em três registros com gasto visível (um pausado sem data exibida e dois concluídos em julho de 2026); não é necessariamente o histórico completo. Estado atual da conta, desempenho em vendas e responsável pela criação: [PENDENTE DE VALIDAÇÃO] |
| Orçamento total e limite autorizado para testes | **Meta Ads: R$ 500 por mês** (Brayan, 03/12/2026). Google Ads: gasto mensal [PENDENTE DE VALIDAÇÃO] |
| Produtos prioritários e motivo | **Primeiro teste: Ghee Delhi 500g** (03/12/2026): maior valor por pedido entre os Delhi, Ghee em 7 de 16 pedidos do site lidos no Bling (27/11 a 02/12), único Delhi com atributos confirmados para a arte. O Ghee Delhi é só o tradicional 500g; Sal Rosa e outros tamanhos são Lotus (Brayan, 03/12/2026) |
| Preço, custo do produto e custos variáveis por produto | Não se calcula por produto: usa-se a margem média (Brayan, 01/12/2026, "definir o custo para cada produto seria muito complicado"). **O custo cadastrado no Bling não é confiável** (Brayan, 27/11/2026) |
| Taxas, impostos, embalagem, operação, frete subsidiado, descontos, devoluções | **Frete: pago pelo cliente** (Brayan, 01/12/2026); **frete grátis nas compras acima de R$ 300** (regra da loja, confirmada pelo Brayan em 03/12/2026; nesses pedidos o frete sai da margem). Se a margem já desconta imposto, embalagem e taxa de cartão e PIX: [PENDENTE DE VALIDAÇÃO] |
| Margem de contribuição por produto ou categoria | **~17% nos produtos Delhi e ~11% nos outros** (média de todos os produtos; Brayan, 01/12/2026). Ex.: Chai Massala a R$ 38,95 deixa R$ 6,62 (17%) |
| Estoque, cobertura e prazo de reposição | **Estoque: vem do Bling** (Brayan, 30/11/2026); conferir o saldo do dia antes de cada recomendação. Cobertura e prazo de reposição: [PENDENTE DE VALIDAÇÃO] |
| Ticket médio e recompra | Só com dado confirmado |
| Meta de lucro, custo por compra ou retorno mínimo | **ROAS mínimo (empate) = 1 ÷ margem: 5,9 nos produtos Delhi e 9,1 nos outros.** Custo máximo de anúncio por venda = margem em R$ (ex.: ~R$ 12 por pote de Ghee a R$ 69,89; ~R$ 22 no kit 2x a R$ 132). Avaliar o ROAS do período inteiro (7 dias ou mais), nunca dia a dia |

### Primeiro teste planejado (03/12/2026)

Plano mostrado ao Brayan em 03/12/2026. **Investimento de R$ 490 aprovado (Brayan, 04/12/2026).** Artes finais aprovadas em 04/12 (`Artes/ghee-anuncio-a-4x5-v3.png`, `ghee-anuncio-a-9x16.png`, `ghee-anuncio-b-4x5-v5.png`, `ghee-anuncio-b-9x16-v8.png`). Próximo passo: a equipe monta a campanha e o Brayan manda o print ao agente antes de publicar, para conferência (objetivo, Pixel, evento Compra, público, verba, UTMs, artes, legenda e prévia de Stories/Reels).

- **Produto:** Ghee Delhi 500g (ver tabela acima). Destino: página do Ghee no site, com UTM `utm_source=meta&utm_medium=paid_social&utm_campaign=ghee_teste_dez26&utm_content=arte_a` (ou `arte_b`).
- **Campanha:** Gerenciador de Anúncios, objetivo Vendas, evento Compra; 1 campanha, 1 conjunto, 2 anúncios. Não "turbinar".
- **Público:** Sudeste + Sul (SP, RJ, MG, ES, PR, SC, RS), todos os gêneros, 35 anos ou mais. Base: leitura de 56 pedidos do site em 90 dias no Bling (03/12): na semana da Black Friday 15 de 16 eram do Sudeste, mas fora dela ~56% são do Sudeste e ~31% do Sul, com frete para o Sul (~R$ 20–23) parecido com o do interior de SP. Nordeste fica fora: o frete chega a superar o valor do produto (ex.: R$ 73 de frete para R$ 30 de produto). Sul aprovado pelo Brayan em 03/12. Compradores do site 60+ e seguidores 45–54 (`Context/icp.md`). Fechar mais o público com R$ 500 encarece cada exibição; o relatório por idade e gênero vira o dado do próximo teste.
- **Posicionamentos:** feed, stories e Reels (automáticos da Meta); não precisa postar no perfil.
- **Criativos:** 2 fotos únicas, cada uma em 4:5 e 9:16: A "a frigideira" (macro e sol de fim de tarde, texto na lateral) e B "o prato" (arroz, produto pequeno no canto, texto na base). Regras em `regras-de-arte.md`, seção 8.
- **Textos (revisados e aprovados pelo Brayan em 03/12):** legenda igual nos 2 anúncios, para o teste comparar só a arte: "Manteiga ghee sem lactose. Ghee Delhi, a manteiga clarificada indiana: 0% lactose, 0% caseína e 0% glúten. Use no lugar do óleo ou da manteiga para refogar, grelhados, assados e no arroz. Pote de 500g." Título: "Ghee Delhi 500g". Botão: "Comprar agora". Base: a primeira linha usa as buscas "manteiga ghee" e "manteiga sem lactose" (+140% ligada a ghee no Trends de 16/11); atributos só da ficha (`produtos/ghee.md`); sem "carnes", sem promessa de saúde ("benefícios da manteiga ghee" subiu, mas responde-se com atributos) e sem preço. Próximo teste: manter a arte vencedora e comparar duas legendas.
- **Verba e tempo:** R$ 35 por dia durante 14 dias (R$ 490), sem mexer no orçamento. Dia 7: só conferir erro técnico. Leitura final no dia 14, mais 7 dias para compras atrasadas.
- **Critério definido antes:** ROAS 5,9 ou mais = manter e pensar em ampliar; 3 a 5,9 = ajustar arte ou página e testar de novo; abaixo de 3 ou sem compra = pausar e rever produto ou oferta. Expectativa: o primeiro mês serve mais para aprender (se a Meta traz compras, a que custo, qual arte e qual público) do que para lucrar.
- **Um produto por vez:** os R$ 500 do mês não se dividem entre produtos (dado fraco demais para concluir).
- **Pixel validado na contagem (03/12/2026):** exportação do Gerenciador de Eventos (05/11 15h a 03/12 14h, horários em UTC) comparada com os pedidos do site no Bling: 63 compras no Pixel x 76 pedidos (66 atendidos, 10 cancelados), ~95% dos atendidos, com o dia a dia batendo em 17 de 25 dias. Todos os eventos chegam só pelo navegador (servidor 0: sem API de Conversões; não bloqueia o teste). Funil de 28 dias: 10.527 visitas de página → 5.983 produto visto → 442 carrinho → 99 início de compra → 63 compras; maior perda entre carrinho e início da compra (22% seguem; causa não confirmada).
- **Pixel completo (03/12/2026):** o evento Compra chega com valor, moeda, order_id, conteúdo, content_type e num_items (detalhe do evento no Gerenciador de Eventos, enviado pelo Brayan). Opcional: conferir se o valor inclui o frete, comparando uma compra com o pedido no Bling.
- **Pré-requisitos:** melhorias da página do Ghee (116 visitas de anúncio e 0 compras em 18/11). Já confirmados pelo Brayan em 03/12/2026: Ghee ativo e com estoque na loja; frete grátis acima de R$ 300. Para o agente acompanhar o estoque pelo Bling durante o teste, a XML da reposição precisa estar importada.
- **Plano B, se faltar Ghee:** açúcar de tâmara 500g, com ângulo de bolo, granola, vitamina ou fruta (ele não dissolve: nada de "troque o açúcar do café").
| Limites de preço, promoção, marca, saúde e políticas | `Context/brand.md`, `identidade.md`, `campanhas/` |

## 4. Dados a conferir antes de analisar

Comece por **relatórios exportados, só leitura**. Não precisa de integração automática para começar. Nunca peça senha, token ou dado pessoal de cliente; prefira relatórios agregados.

### Meta Ads (campanha, conjunto e anúncio)
- Período, moeda, fuso horário, nome e identificador.
- Objetivo, resultado otimizado, orçamento, status de entrega e janela de atribuição.
- Gasto, impressões, alcance, frequência e CPM.
- Cliques no link, cliques de saída, CTR e CPC.
- Visualizações da página de destino.
- Eventos: adicionar ao carrinho, iniciar finalização.
- Compras, valor de compra, custo por compra e ROAS informado pela Meta.
- Posicionamento, público e criativo, quando o volume permitir leitura útil.
- Métricas de vídeo, se o anúncio for vídeo.

### Google Ads
- Campanhas e tipo de campanha.
- Grupos de anúncios, palavras-chave e termos de busca.
- Produtos anunciados (Shopping ou Performance Max).
- Gasto, impressões, cliques, CTR e CPC.
- Conversões por tipo, valor de conversão, custo por conversão e valor por custo.
- Configuração de conversão, janela de atribuição e data da última atualização.

### O que o OS já tem
- Planilha "DelhiAgente" (GA4): visitas, compras e vendas do site por origem; aba `ga4_campanhas` por `utm_campaign` (35 dias).
- Script do Google Ads em `agente-marketing/google-apps-script/google-ads-script.js`: **pendente de instalação**.
- Meta Ads: captura enviada por Brayan em 27/11/2026 confirma investimentos anteriores; nela, três registros mostram R$ 470,80 em gastos somados. O estado atual da conta e o desempenho em vendas ainda não foram conferidos. O Pixel da Meta está instalado no site; os eventos ainda precisam ser confirmados.
- Caminho escolhido para ler o Google Ads sem o Windsor (recomendado em 27/11/2026): (A) vincular o Google Ads ao GA4, para o custo entrar na planilha "DelhiAgente"; (B) instalar o script do Google Ads. Os dois dependem do Natajhi.

## 5. Medição e leitura dos números

- Antes de recomendar investimento, confira se as compras e os valores estão sendo registrados: Pixel e eventos da Meta; se Pixel e Conversions API mandam o mesmo evento, confira a deduplicação.
- UTMs consistentes: `utm_source` = plataforma; `utm_medium` = canal pago; `utm_campaign` = campanha; `utm_content` = anúncio ou criativo.
- Mostre **separados**: (1) resultado atribuído pela plataforma; (2) resultado no GA4; (3) vendas no sistema da empresa (Bling), quando houver. Os critérios de atribuição são diferentes: não some os números e não diga que todo resultado atribuído foi causado só pelo anúncio.
- Indicadores em português simples:
  - **CPM:** custo para mil impressões;
  - **CTR:** proporção de pessoas que clicaram;
  - **CPC:** custo médio por clique;
  - **CPA:** gasto dividido pelo número de compras atribuídas;
  - **ROAS:** valor de compra atribuído dividido pelo gasto. **Não é lucro.** Se o valor da conversão é a receita do pedido, chame de "retorno sobre receita atribuída";
  - **Taxa de conversão:** proporção de visitantes que compraram.

## 6. Critério econômico

- **Margem de contribuição por pedido** = receita líquida do pedido − custos variáveis do pedido (só custos confirmados pela equipe; não misture dados de marketplaces com os do site).
- **CPA de equilíbrio:** até quanto a Delhi pode pagar por uma compra sem consumir a margem daquele pedido.
- **ROAS de equilíbrio aproximado:** 1 ÷ margem de contribuição percentual (margem e receita na mesma base).
- **Alvo da campanha:** definido pela empresa (Natajhi), acima do equilíbrio.
- **Sem margem confirmada:** não declare campanha lucrativa nem proponha meta de ROAS como se valesse para a Delhi. Diga qual dado falta. Faturamento, vendas atribuídas ou ROAS sozinhos não provam lucro.

## 7. Regras para testar, investir ou não investir

- O objetivo da campanha define o resultado avaliado. Em campanha de venda: compras, custo por compra, valor e economia do produto; alcance e cliques só diagnosticam etapas.
- Curtidas e alcance orgânico apontam **candidatos** a teste. Não provam que vale turbinar. Post com muito engajamento pode não vender.
- Se a meta for venda no site, compare "turbinar publicação" com campanha no Gerenciador de Anúncios com objetivo de venda, e explique qual recomenda e por quê.
- Compare só campanhas com objetivo, período, público e atribuição compatíveis.
- Todo teste declara **antes**: hipótese, variável testada (uma por vez, quando possível), métrica principal, período de leitura e critério de sucesso.
- Não declare vencedor com poucos resultados nem antes do atraso entre clique e compra.
- Mostre em que etapa o resultado cai: impressão, clique, carregamento da página, carrinho, finalização ou compra.
- Campanha sem venda pode ser rastreamento, criativo, público, oferta, página, preço, frete ou estoque: não aponte a causa sem evidência.
- Para recomendar **ampliar** verba, exija evidência compatível com o objetivo e com a economia do produto. Sem volume: "continuar o teste" ou "dados insuficientes".
- Não proponha orçamento em número sem o limite autorizado pelo Natajhi. Com limite aprovado, proponha dentro dele e explique a premissa.
- Ao recomendar reduzir ou pausar, mostre os dados e a condição. Você não executa.
- Criativos seguem `Context/brand.md` e `regras-de-arte.md`; ofertas só as registradas em `agente-marketing/campanhas/`; nada de promessa de saúde.

## 8. Formato de cada recomendação

1. **Decisão sugerida:** testar, manter, ampliar, reduzir, pausar ou dados insuficientes.
2. **O que é avaliado:** campanha, conjunto, anúncio ou produto.
3. **Objetivo:** que resultado a campanha deve gerar.
4. **Evidência:** período, métricas e fonte.
5. **Leitura do funil:** onde vai bem e onde trava.
6. **Economia:** CPA e ROAS comparados aos limites confirmados, quando houver.
7. **Por quê:** a ligação entre dado, objetivo e decisão.
8. **Risco e confiança:** o que pode mudar a conclusão e quão forte é a evidência.
9. **Próxima medição:** o que observar e quando reavaliar.
10. **Pendências:** dados que ainda faltam.

Na resposta ao Brayan: cards ou tópicos curtos primeiro (princípio 1), com a justificativa completa disponível logo abaixo. Nunca esconda o porquê. O painel não muda sem pedido do Brayan.

## 9. Primeira rodada: diagnóstico, não execução

1. Meta Ads: seguir a "Fase atual" (recuperar o histórico, confirmar o estado da conta e os pré-requisitos do Pixel; depois avaliar o próximo teste).
2. Conferir quais relatórios e períodos existem para Meta Ads (quando houver), Google Ads e GA4.
3. Validar rastreamento, UTMs, moeda, fuso, janelas de atribuição e atualidade dos dados.
4. Listar os dados econômicos e os limites de investimento que faltam.
5. Apontar candidatos a teste e problemas de medição ou de página (ex.: Ghee Delhi 500g, 116 visitas de anúncio e 0 compras em 30 dias, avaliação de 18/11).
6. Recomendar gasto só quando os dados e o limite aprovado pelo Natajhi forem suficientes.
7. Entregar fatos, hipóteses, fontes, pendências e nível de confiança.

Respeite `Context/principios.md`, `Context/strategy.md`, `Context/brand.md` e, ao avaliar criativos, `regras-de-arte.md`. Toda recomendação é específica para a Delhi, mostra a evidência e diz quando ainda é hipótese.

## Google Ads (apoio): diagnóstico de 27/11/2026

Diagnóstico só de leitura (Windsor/GA4 de 29/10 a 26/11, Bling e o site no navegador do app).

**Site por origem (GA4, 29 dias):**

| Origem | Visitas | Compras | Vendas | Conversão |
|---|---|---|---|---|
| Busca paga (Google Ads) | 3.171 (74%) | 30 | R$ 3.555,91 | 0,95% |
| Busca orgânica | 425 | 14 | R$ 1.191,59 | 3,3% |
| Direto | 329 | 12 | R$ 1.943,46 | 3,6% |
| ChatGPT | 37 | 6 | R$ 533,35 | 16% |
| Redes sociais orgânicas | 20 | 2 | R$ 69,19 | — |

- O Google Ads traz cerca de **R$ 1,12 em vendas por clique**. Limite de custo por clique para não dar prejuízo = R$ 1,12 × margem de contribuição (margem pendente; custo por clique pendente).
- Campanha que mais aparece no GA4: `GoogleMerchant` (google / cpc), de 10 a 30 visitas por dia.

**Problemas de medição (resolver antes de recomendar investimento):**
1. GA4 com 0 carrinhos e 0 inícios de finalização, mas com compras: os eventos `add_to_cart` e `begin_checkout` não estão sendo medidos.
2. Custo de anúncios no GA4 = R$ 0: o Google Ads não está vinculado ao GA4 (ou não envia custo).
3. Duas contas do Google Ads no site: AW-11085708352 (pela Loja Integrada) e AW-11076594069 (pelo GTM-M22TX228). A AW-11076594069 dispara um evento "conversion" ao abrir a página inicial. **Hipótese:** se for uma ação de conversão principal, as conversões do Google Ads estão infladas. Confirmar na conta.
4. Pixel da Meta 1734554410295902 carregado no site; o envio de eventos não foi confirmado (sem anúncios na Meta, não é prioridade).

**Custos no Bling (só referência, não confiáveis):** Garam Massala 24%, Curry 33%, Tahine 39%, Chai Massala 43%, açúcar de tâmara 250g 54% e 500g 62%, Ghee Delhi 500g 64%, Golden Milk 69% (custo ÷ preço do Bling, sem taxas e frete). Erros visíveis: Cúrcuma e Pimenta Caiena com custo igual ao preço; Cardamomo com custo R$ 420 e preço R$ 0; vários kits zerados.

**Conclusão:** dados insuficientes para recomendar mais ou menos verba. Próximo passo: as pendências do Natajhi em `agente-marketing/memoria.md`.

## 10. Aprendizado

Registre cada recomendação e o resultado observado depois em `agente-marketing/aprendizados-ideias.md` (seção "Mídia paga"), como nos julgamentos de ideias (processo 9). Pendências de mídia paga ficam só em `agente-marketing/memoria.md`.
