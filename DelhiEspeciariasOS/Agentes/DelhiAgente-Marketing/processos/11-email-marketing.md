# Processo 11: E-mail marketing (Zoho Campaigns)

*Antes era o arquivo `Criar Email.md` (skill solta); virou processo do DelhiAgente em 19/11/2026. Desde 23/11/2026 também existe como skill da conta (`email-marketing-delhi`), com o mesmo conteúdo; se os dois divergirem, vale este arquivo.*

Use este processo quando a pessoa quiser criar, ajustar, testar ou acompanhar uma campanha de e-mail da Delhi. Responda em português do Brasil, com linguagem simples. Explique termos técnicos na primeira vez em que aparecerem (ex.: **pré-cabeçalho** = trecho que aparece ao lado do assunto na caixa de entrada; **descadastro** = link para a pessoa parar de receber; **CTA** = botão principal).

Regras gerais (valem sempre):
- Nunca inventar preço, desconto, data, produto, estoque ou condição. O que faltar entra como `[PENDENTE DE VALIDAÇÃO]` e a pessoa confirma depois.
- Nada de promessa de saúde ou benefício terapêutico.
- No e-mail promocional, falar de desconto é permitido (exceção à regra dos posts), desde que a oferta esteja registrada em `Agentes/DelhiAgente-Marketing/agente-marketing/campanhas/` (decisão do Natajhi), copiada exatamente.
- Quem aperta "Enviar" ou "Agendar" é a pessoa. O agente só envia **e-mail de teste**, e só para endereço que a pessoa autorizou.
- Avisar todo arquivo, configuração ou dado alterado.

## 1. Ferramenta e configuração (já feito — só conferir)

**Plataforma: Zoho Campaigns** (campaigns.zoho.com), acessado pelo navegador do app do Claude com o login da Delhi (o login é sempre feito pela pessoa).
- Plano grátis: até 2.000 contatos e 6.000 e-mails/mês (na prática, **3 campanhas por mês** para a base atual; planejar o mês contando isso). Teste de 14 dias do plano pago começou em 17/11/2026 e volta sozinho para o grátis.
- Brevo ficou de lado: o plano grátis envia só 300 e-mails/dia, insuficiente para a base.

**Remetente:** Delhi Especiarias <contato@delhiespeciarias.com.br> (e-mail do Zoho Mail), verificado. Respostas vão para o mesmo endereço.

**Domínio delhiespeciarias.com.br — DNS no Registro.br** (registro.br → domínio → DNS → Configurar zona DNS; usa os servidores do Registro.br). Registros publicados em 17/11/2026:

| Tipo | Nome | Valor | Situação |
|---|---|---|---|
| TXT (SPF) | (em branco) | `v=spf1 include:zcsend.net include:zoho.com ~all` | Autenticado |
| TXT (DKIM) | `1769._domainkey` | chave `k=rsa; p=MIGfMA0...IDAQAB` gerada pelo Zoho | Autenticado |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contato@delhiespeciarias.com.br` | Autenticado |
| CNAME (caminho de retorno) | `bounce` | `947228286.zcsend.net` | Validado |

Todos verdes no Zoho desde 18/11/2026. Cuidados de DNS: só pode existir **uma** linha SPF (editar/recriar, nunca duplicar); no Registro.br o campo Nome leva só a primeira parte; nada vale antes de "Salvar alterações"; bolinha cinza = salvo.

**Endereço da empresa** (obrigatório no Zoho): Delhi Especiarias, Avenida Perseu, 1213, Jardim Satélite, São José dos Campos/SP, 12230-470, Brasil.

**Source Tracking (UTM) ativado:** todos os links saem com `utm_source=zoho_campaigns`, `utm_medium=email` e `utm_campaign` = nome da campanha.

## 2. Contatos

1. Exportar da Loja Integrada **só quem aceitou receber novidades**.
2. Zoho → Público → Importar Contatos (CSV/XLSX).
3. Os contatos importados ficam soltos; criar/usar uma **lista** (Público → Contatos → selecionar todos → Ações → Add To Lists). Lista atual: **"Pré Black Friday 2026"** (1.489 clientes + contato@ como cópia).
4. Tirar da lista os contatos de exemplo do Zoho (`@zohocampaigns.com`).
5. Na campanha, se aparecer "contatos não associados ao tópico selecionado", clicar em **Atribuir** para associá-los ao tópico **Marketing**.
6. O Zoho tira sozinho devoluções definitivas e descadastros. Conferir a contagem de "qualified contacts" antes de seguir. Diferença entre a planilha e o Zoho costuma ser e-mail repetido ou inválido.

## 3. Briefing

Confirmar antes de escrever (o que faltar vira `[PENDENTE DE VALIDAÇÃO]` e o trabalho segue):
- objetivo e ocasião;
- oferta (percentual, se é "até X%");
- abrangência (Delhi ou **toda a loja, inclusive outras marcas**);
- como aplicar (desconto automático no site ou cupom + código);
- período/data;
- dia do envio.

Sugerir o momento do envio (ex.: aviso dias antes + "começou" na manhã do dia), lembrando o limite de 3 campanhas/mês.

Para Pré Black Friday 2026 ficou: até 20% em todos os produtos da loja (inclusive outras marcas), desconto automático sem cupom, sexta-feira 20/11.

## 4. Conteúdo e visual (modelo aprovado)

Referências de layout de e-mail: Milled (https://milled.com/), salvas em `agente-marketing/referencias-instagram.md` com a fonte "Milled" (Brayan, 03/12/2026). Aproveita-se a ideia, nunca se copia.

Formato: HTML de e-mail em tabelas, largura máxima 600 px, estilos inline, fontes Lora (títulos) e Poppins (texto) com alternativas Georgia/Arial.

Cores: fundo externo `#F4EDE4`, fundo do e-mail `#FFFBF5`, marrom `#5A3A22`, cobre `#B06A3B`, laranja `#FC7D44` (botão e traço), faixa de destaques `#FBEBDD`.

Estrutura, de cima para baixo:
1. Logo da Delhi (link para o site).
2. **Título grande** (Lora ~48 px) — ex.: "**Pré** Black Friday" ou "A **Pré** Black Friday começou!", com "Pré" em cobre. O evento/ocasião é o destaque, não a data.
3. Traço laranja curto.
4. Subtítulo com a oferta (Poppins ~22 px) — ex.: "Até 20% off em toda a loja".
5. Data discreta em letras pequenas e espaçadas (cinza-acastanhado) — ex.: "NESTA SEXTA-FEIRA, 20/11"; no dia: "HOJE, SEXTA-FEIRA, 20/11". Evitar "somente/só".
6. Texto curto. Quando a pessoa fornecer a frase, usar **exatamente** como escrita (ex.: "Antes da Black Friday, preparamos uma condição especial para quem acompanha a Delhi: até 20% de desconto em todos os produtos da nossa loja.").
7. Faixa com 3 destaques lado a lado (título em cobre + linha curta embaixo) — ex.: SEM CUPOM / TODA A LOJA / NESTA SEXTA. Não usar quadro tracejado.
8. Botão laranja (CTA) — ex.: "VER TODOS OS PRODUTOS" → https://www.delhiespeciarias.com.br/
9. "Alguns favoritos da casa": 4 produtos Delhi em grade 2×2, foto + nome, cada um com link para a página do produto.
10. Fecho com link do site.
11. Rodapé marrom: endereço, motivo do recebimento e link de descadastro `$[LI:UNSUBSCRIBE]$`.

Também preencher: assunto (curto, com a oferta, sem maiúsculas exageradas nem "ÚLTIMA CHANCE!!!", que pesam no filtro do Gmail), pré-cabeçalho (sem repetir o assunto), texto oculto de prévia no início do HTML.

## 5. Fotos dos produtos (fundo transparente)

No tema escuro do celular o fundo do e-mail escurece, mas as fotos não — por isso as fotos precisam de **fundo transparente de verdade e recorte limpo**:
1. Pegar a foto real do produto no site (cdn.awsli.com.br, versão 1000x1000).
2. Canva: importar a imagem (upload-asset-from-url) → **remove-background**.
3. Colocar cada recorte sozinho numa página quadrada e exportar **PNG com fundo transparente** (500 px).
4. Conferir sobre fundo claro e escuro antes de usar.
5. Recortes já prontos no Canva: design "Produtos Delhi em posts quadrados" (Ghee, Kit Chai/Golden Milk, Cardamomo, Raspador de Cobre).

Não usar recorte automático feito por código (deixa halo e sombra) nem foto com fundo pintado de creme.

## 6. Montagem no Zoho

0. **E-mail parecido com um anterior (caminho mais rápido):** abrir a campanha enviada → menu "⋯" → **Campanha Clone**. Vem com lista, remetente, conteúdo e fotos; renomear e ajustar assunto, pré-cabeçalho e texto.
1. **Modelo (do zero):** Biblioteca → Modelos de E-mail → Criar → Editor HTML → botão `</>` → colar o HTML → Inserir → Salvar e fechar.
2. **Campanha:** Campanhas → E-mail → criar/abrir rascunho; renomear; Para = lista; Tópico = Marketing; Do nome = "Delhi Especiarias"; assunto; pré-cabeçalho; Conteúdo → Meu salvo → usar o modelo.
3. Depois que o modelo entra na campanha, ele vira uma **cópia**: alterações seguintes devem ser feitas no conteúdo da **campanha** (lápis ao lado da prévia → `</>`). O modelo da biblioteca não é atualizado junto. Campanha **enviada** não se edita; para atualizar o modelo da biblioteca, copiar o HTML da prévia da campanha enviada (sem os scripts da prévia).
4. **Imagens novas:** o Zoho bloqueia buscar imagens de fora pelo código. Subir pelo botão de imagem do editor (Inserir imagem → Do seu computador) para o Zoho gerar o endereço público em `stratus.campaign-image.com`; depois trocar o `src` no HTML e apagar as cópias inseridas no teste.
5. Conferir o botão de erros ("1 Erro") até zerar e a contagem de destinatários qualificados.

## 7. Teste

1. Com autorização, enviar "Teste E-mail" **direto da campanha** (não do modelo) — endereço de teste aprovado: auxiliardelhi2@gmail.com.
2. Pessoa confere no celular e no computador, tema claro e escuro, e clica nos links.
3. Cair na aba **Promoções** do Gmail é normal para oferta e não é spam. Alerta só se cair em **Spam** ou aparecer aviso de e-mail suspeito.

## 8. Envio

1. A pessoa clica em "Revisão e lançamento" e envia ou agenda.
2. Contas novas passam por **"Sob revisão"** no Zoho (algumas horas a 1 dia útil). Se pedirem a origem dos contatos: "contatos que se cadastraram no site da loja para receber novidades (Loja Integrada)". Por isso, enviar com antecedência da data da promoção.
3. **Devoluções:** campanha → Contatos → filtro "Devolução Temporária" mostra o motivo de cada uma. No primeiro envio (17/11/2026) voltaram 465, **436 do Gmail com "spam-related"**: o Gmail desconfiou de um remetente novo mandando centenas de e-mails de uma vez. Não são endereços ruins; a reputação do domínio ainda está se formando.
4. **Não reenviar em massa** o mesmo e-mail para quem o Gmail recusou (pode piorar a reputação); o próximo e-mail da lista inteira já os alcança. Ajuda manter frequência regular, assunto honesto e poucos descadastros/marcações de spam.

## 9. Resultados

- **Zoho** (lista de campanhas / relatório da campanha): enviados, entregues, devoluções, aberturas (número aproximado; a do Mail do iPhone é automática, olhar "aberturas confiáveis"), cliques por link, descadastros e spam.
- **GA4** (propriedade 396146048, pela planilha "DelhiAgente" no Google Drive, aba `ga4_diario`; ver `processos/8-site-ga4.md`): visitas e vendas com origem contendo `zoho` (`zoho_campaigns / Email`). A planilha não tem a coluna de campanha: separar os e-mails pela **data** do envio. Reserva: Windsor `googleanalytics4`, conta `396146048`. O GA4 conta compras feitas na visita que veio do e-mail; quem volta depois por outro caminho conta como outra origem.
- Conferir se a campanha planejada saiu: status "Rascunho" com 0 enviados = não foi enviada. Perguntar ao Brayan em vez de supor o motivo.
- Apresentar em tabela curta (entrega, aberturas, cliques, descadastros/spam, visitas e compras do site), comparar com o e-mail anterior e marcar hipótese como hipótese.
- Referência — "Pré Black Friday 2026 - Aviso" (17/11): 1.489 destinatários, 1.007 entregues (67,6%), 176 aberturas (17,5%), 12 cliques, 6 descadastros, 0 spam; site: 11 visitas, 0 compras (até 23/11).
- "Resposta por ação" do Zoho = automação de acompanhamento (ex.: reenviar para quem não abriu, lembrete para quem clicou). Gasta envios do plano; só usar com aprovação.

## Pendências

As pendências do e-mail ficam em `Agentes/DelhiAgente-Marketing/agente-marketing/memoria.md` (seção Pendências), junto com as outras do agente.
