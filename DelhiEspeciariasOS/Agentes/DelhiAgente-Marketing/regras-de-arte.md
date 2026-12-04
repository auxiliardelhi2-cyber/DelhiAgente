# Regras de arte do DelhiAgente

**Fonte única das regras de arte** (imagens, carrosséis, stories e vídeos). Criado em 19/11/2026, juntando o que estava espalhado no processo 4, na memória, nos aprendizados e no `Daily/`. Quando o Brayan der um feedback de arte, **atualize este arquivo** (troque a regra velha pela nova, com a data) e registre o caso em `agente-marketing/aprendizados-ideias.md`.

**Antes de aplicar texto em qualquer imagem ou montar um vídeo:** leia este arquivo inteiro e, ao entregar, diga numa linha quais regras aplicou.

## 0. Antes de gerar: ficha do produto e esboço aprovado (Brayan, 01/12/2026)

Origem: "acabamos tendo que refazer muitas vezes e ainda assim fica tudo muito igual" (Brayan, 01/12/2026). O retorno só chegava com a arte pronta (stories da Black Friday: 16 versões). Agora a direção é aprovada **antes** de a equipe gerar as imagens.

1. **Ficha do produto:** leia `produtos/<produto>.md`. Atributos, nomes e pesos saem só de lá ("Pode ir para a arte"); o que está "Só no anúncio do Bling" ou `[PENDENTE DE VALIDAÇÃO]` não entra na arte. Faltou um dado que o post precisa: pergunte ao Brayan em vez de escrever genérico.
2. **Esboço:** antes de passar os prompts à equipe, mostre ao Brayan, na conversa, uma prévia visual simples do post (caixas, sem foto gerada), com:
   - cada tela: território (`tipo_cena`), onde fica o produto e quanto ocupa, onde fica o texto (`posicao_texto`) e o **texto final** já na fonte e no tamanho reais;
   - ao lado, as capas dos **3 últimos posts do feed** (de `Artes/`), para ver na hora se está parecido demais;
   - **1 ou 2 referências visuais** (Instagram, Biblioteca de Anúncios da Meta, Pinterest, Behance ou TikTok Creative Center; `agente-marketing/referencias-instagram.md`), com uma linha dizendo o que foi aproveitado de cada um (capa, posição do texto, cor, enquadramento). Aproveita-se a ideia, nunca se copia a arte (Brayan, 03/12/2026). Sem referência no banco, o esboço diz "sem referência visual";
   - uma linha: o que muda em relação aos 3 últimos (território, posição do texto, cor da cena, roteiro).
3. **Aprovação:** só depois do "ok" do Brayan os prompts vão para a equipe. Ajuste pedido no esboço é registrado como feedback de arte (seção abaixo e `aprendizados-ideias.md`).
4. **Exceções:** sem esboço só quando o Brayan pedir para pular, ou para trocar só o texto de uma arte já aprovada.

## 1. Formato: imagens e 1 Reels por semana

- **Padrão: imagens** (foto única, carrossel, stories), `formato_ia` "foto" ou "carrossel" (decisão do Brayan em 12/11/2026).
- **1 Reels por semana** (Brayan, 30/11/2026): um dos 3 posts do feed da semana sai como **Reels em vez de carrossel**, **gerado por IA no Google Flow (Veo)** a partir de cenas com o produto, e montado pelo Claude com o texto da marca (seção 6a). É o mesmo post em outro formato, não um post a mais (assim não repete o ângulo, regra de 30/11). Nunca no post do `teste_semana`. Na programação, `formato_ia` "reels".
- **Outros vídeos** (com cenas próprias, animação por IA, vídeo de campanha): só quando o Brayan pedir numa conversa (decisão de 19/11/2026; primeiro caso: vídeo de 12 s da Pré Black Friday, 20/11).
- **Ferramenta de imagem:** Gemini, sempre a partir da **foto-mestre aprovada** do produto (seção 4), nunca da foto crua. O texto nunca é gerado pela IA: entra depois, aplicado pelo Claude.
- **Limite do Gemini: no máximo 10 imagens anexadas por vez** (Brayan, 04/12/2026). Cada prompt de cena mostra no máximo 10 produtos (uma foto por produto). Cena que precisaria de mais vira seleção de destaques (os outros aparecem em outras telas).
- **O Gemini não gera em 4:5** (Brayan, 04/12/2026). Para o feed, gerar em **3:4** e o Claude ajusta para 4:5 (1080×1350), completando parede e chão nas bordas sem mexer nos produtos; o prompt pede a cena centralizada, com folga dos lados. Para stories, 9:16 direto.
- **Gerar as imagens no app do Gemini, não no Google Flow** (Brayan, 04/12/2026: "o Nano Banana do Google Flow está bem abaixo das gerações dentro do próprio Gemini"). O Flow fica só para o vídeo do Reels (seção 6a).
- **Tamanhos:** feed e carrossel 1080×1350 (4:5); stories e vídeo vertical 1080×1920 (9:16).

## 2. Identidade fixa (não muda nunca)

Decisão do Brayan em 13/11/2026 (modelo Ghee), revista em 30/11/2026: **a identidade fica na tipografia, nas cores do texto, no tom e no produto fiel; a imagem varia de propósito** (seção 2a). "Variar a forma, manter a identidade" (princípio 13 de `Context/principios.md`).

- **Texto direto sobre a foto**, sem tarja (no máximo um clareado suave atrás do texto, ou o cartão de cantos arredondados aprovado na seção "Faixa canela"). Nunca cobrir o produto.
- **Palavra de cima:** curta, em maiúsculas espaçadas, cobre, Poppins Medium, dando contexto ("O QUE É", "COMO USAR", "NA SUA ROTINA DA MANHÃ"). Abaixo dela, um **traço curto laranja `#FC7D44`**.
- **Título:** Lora SemiBold, primeira parte em marrom escuro e destaque em cobre (sobre fundo escuro ou bloco canela: creme com destaque em pêssego); concreto, com o nome do produto ou da ideia como maior destaque; numa linha quando der; grande, sem invadir o produto.
- **Linha de apoio:** Poppins Medium, marrom (ou creme sobre fundo escuro), legível no celular (36 a 44 px em 1080 px de largura). Nunca fina nem pequena.
- **Espaço livre para o texto:** toda imagem tem uma área calma (fundo desfocado, superfície lisa, sombra ou parede lisa) onde o texto entra. O lugar dessa área varia (seção 2a).
- **Cor e contraste vêm de materiais e luz reais** (madeira, pedra, cerâmica, linho, a própria especiaria, sol de janela). Nunca fundo liso escuro ou colorido **gerado pela IA**: fica artificial (Brayan, 23/11/2026). Bloco de cor sólida só aplicado pelo Claude (capa em bloco canela).
- **Alternativa (só quando necessário ou pedido):** título branco em Poppins Bold, tarja laranja e escurecido suave, para fotos escuras.
- **Não usar:** cartão creme, letras douradas ou dourado sobre o texto (👎 Garam Massala, 13/11); estilo "nativo" com etiquetas coloridas; foto reduzida dentro de moldura (17/11); coluna lateral, faixa na base ou arco de cor (23/11).

## 2a. O que varia: territórios visuais e rodízio (Brayan, 30/11/2026)

Origem: "as fotos estão saindo iguais e as artes também" (Brayan, 23/11 e 30/11). As capas de Ghee, Chai latte, Chai gelado, Tahine, Cúrcuma e raspador repetiam a mesma luz suave, o mesmo linho bege, o mesmo ângulo de 45°, o pote no centro e o texto no topo. O Brayan aprovou a direção do teste do Tahine (3 cenários) em 30/11.

**Territórios** (o agente escolhe um por post e registra em `tipo_cena`):

| Território | Como é | Bom para |
|---|---|---|
| 1. Clássico (modelo Ghee) | Fundo claro e neutro, luz suave, produto grande e próximo, metade livre para o texto | Produto em destaque, venda |
| 2. Macro e textura | Bem de perto (lente macro): fio de ghee, pó de cúrcuma, tahine escorrendo; pote nítido num canto | Gancho, curiosidade |
| 3. Ingredientes separados | Vista de cima, cada ingrediente separado e com nome (texto do Claude) | Ensinar, salvar |
| 4. Sol de fim de tarde | Luz de janela forte e quente, sombras longas e nítidas (esquadria, folhas), contraste alto; sombra nunca sobre o rótulo | Quebrar o bege suave |
| 5. Mesa posta | Câmera alta (cerca de 60°), mesa completa (árabe, indiana, café da manhã); o produto é um item entre vários | Receitas, combinações |
| 6. Mãos em ação | Despejando, polvilhando, regando, raspando, com movimento (só mãos) | Uso, passo a passo |
| 7. Isso x aquilo | Tela dividida em duas metades | Dúvidas, comparações |
| 8. Produto pequeno ou só no fim | O prato ou o ingrediente é o assunto; o pote fica no canto ou só na última tela | Fugir da cara de catálogo |
| 9. Cor da cena | A cor vem de materiais reais (Chai em madeira escura, Cúrcuma em cerâmica terracota, Ghee em linho amarelo-manteiga, Tahine em gergelim e pedra clara), luz natural; registrar `cor_cena` | Identificar o produto pela cor |
| 10. Capa em bloco canela | Metade de cima em bloco canela (RGB 128,64,34) aplicado pelo Claude, palavra de cima e título em creme, destaque em pêssego (RGB 252,170,120), apoio em creme, foto inteira embaixo sem montagem (aprovado em 23/11) | Capa tipográfica, número grande, pergunta |

**Rodízio (obrigatório):**
- **Feed:** o mesmo território não se repete em nenhum dos **3 últimos posts do feed**. Conferir em `memoria.md` ("Já publicado") e na programação da semana.
- **Posição do texto** (topo, lateral, base, cartão no espaço livre, capa só de texto): não repetir a mesma em 2 posts seguidos do feed. Registrar em `posicao_texto`.
- **Tamanho do produto** varia com o território (grande, médio, pequeno no canto, só na última tela). Onde o produto aparece, rótulo nítido, de frente e legível. "Produto grande e próximo" (17/11) vale para o Clássico e para a tela do produto.
- **Stories** do mesmo dia podem usar outro território que o feed. Dentro de um carrossel, a capa segue o território; as telas de dentro podem variar, mas a última tela mostra o produto com o rótulo legível.
- Nos posts de campanha (venda), o Clássico e a capa em bloco continuam sendo o padrão.
- **Cena com muitos produtos (vitrine da loja): expositor moderno** (Brayan, 04/12/2026, capa dos importados). 👎 produtos espalhados numa mesa vista do alto ("não gostei da organização da cena"); 👍 "tipo os expositores de produtos de supermercado, só que mais elaborado, moderno": produtos em **degraus** de alturas diferentes (a ideia dos degraus foi aprovada: "a cena e a ideia dos degraus estão interessantes"), de frente, com rótulo legível, sem etiqueta de preço; o chão liso embaixo recebe o texto. 👎 tudo no mesmo tom (madeira clara, terracota e fundo liso areia, 04/12: "o fundo e as cores estão meio estranhas"): o cenário precisa de contraste com as embalagens, com cor vinda de material real (azulejo, mármore, madeira escura, cal), e o tipo de degrau pode variar. **Preferência do Brayan (04/12/2026): cores da empresa (madeira em tom canela e nogueira, cobre) com fundo neutro e moderno (parede clara, piso de cimento claro)**; azulejo verde e tijolo verde ficaram fora.

**Como medir:** um território por post, registrado em `tipo_cena` (e `posicao_texto`, `cor_cena` quando houver). A conferência de segunda cruza com alcance e salvamentos; primeira leitura com 3 a 4 semanas. Post fora do dia ou do horário planejado não serve para tirar regra de capa (30/11). O teste da capa canela no Ghee (30/11 às 19h) continua valendo.

### Faixa canela nas telas do carrossel (Brayan, 23/11/2026, corrigido no mesmo dia)
- 👍 **Faixa reta de borda a borda no topo** (capa do Ghee) e **cartão de cantos arredondados no espaço livre da foto**, ao lado do produto (tela de atributos do Ghee): "ficaram legal".
- 👎 **Coluna lateral, faixa na base e arco**: "a listra invadiu a imagem demais e ficou esquisito". Não usar.
- A faixa ou o cartão ficam só onde a foto tem espaço livre, nunca sobre o produto, o prato ou a mão. Texto dentro do cartão continua legível (apoio com pelo menos 36 px em 1080).
- Nem toda tela precisa de faixa ou cartão: quando não couber sem invadir, a tela fica no modelo Ghee padrão.

## 3. Texto em cada tela

- **Texto completo, nem enorme nem minúsculo** (19/11/2026): título curto (até ~8 palavras) + linha de apoio de 1 a 2 frases (~12 a 25 palavras) que explica, completa ou dá o exemplo; ~15 a 35 palavras por tela. A capa pode ter só título e uma linha curta; a última tela leva o convite e o site.
- **Texto concreto:** diz o que é o produto. Nada vago como "O primeiro minuto do dia" (17/11).
- **Sem frase feita no título:** 👎 "Uma volta ao mundo na sua despensa" (capa dos importados, Brayan 04/12/2026: "não ficou tão legal"). Frases gastas de viagem e de catálogo ("volta ao mundo", "sabores do mundo") não seguram o olhar; o título de impacto traz um número, uma ação ou uma imagem concreta. 👎 também "Seis países na sua despensa" e parecidas (Brayan, 04/12/2026: "muito genérico; a ideia é somente exaltar a variedade de produtos importados"): o título fala **do objetivo do post** (aqui, a variedade), com os produtos reais, e não de um tema em volta dele (países, viagem).
- **Fala da situação de quem lê.** O dado de busca justifica a pauta internamente, mas não vai para a arte (ex.: nada de "a dúvida que cresceu nas buscas", 18/11).
- **Listas:** um item por linha, com bullets laranja, e espaço entre o título e a lista (17/11).
- **Posts de dúvida:** capa com a pergunta → de onde vem a confusão → resposta com o porquê → exemplo prático → conclusão e site. Nunca "Sim/Não" sozinho numa tela (17/11).
- **Mito citado x voz da Delhi:** o que o público diz vai entre aspas ("cúrcuma falsa"); na voz da Delhi, nada de "falsificação" ao lado do produto: frases positivas ("é tudo a mesma raiz!") (17/11).
- **Texto em cartão ou na lateral não encolhe (Brayan, 04/12/2026):** o título no cartão ou na coluna lateral tem o mesmo tamanho que nas outras telas do carrossel (nem menor, nem maior: o Brayan pediu para diminuir quando ficou maior, 04/12); se não couber, o cartão cresce e o produto vai mais para o canto. Texto na lateral ou em cartão começa **no alto da tela**, não no meio. Caso de origem: telas da Turquia (cartão com título menor) e do Líbano (lateral no meio) no esboço dos importados.
- **Telas com muito texto:** o prompt pede metade ou dois terços da imagem livre; se o produto ocupar o topo, o texto vai numa coluna ao lado, sem cobrir o pote (17/11).

## 4. Produto e atributos

- **Um produto da loja sempre aparece**, pelo menos numa cena, a partir da foto-mestre (de preferência na capa ou na última tela). O produto pode ser da **marca própria Delhi** ou um **importado** das marcas Royal Family, Kora, Chtoura, Al Barakah, India Oasis, Tierra Laguna e GINZI, sozinho ou combinado, pela cota semanal (outras marcas nacionais só combinadas com um Delhi) (Brayan, 01/12/2026; `processos/7-programacao-semanal.md`, "Loja toda"). O tamanho do produto varia com o território (seção 2a), mas o rótulo fica sempre nítido e legível. Nunca inventar embalagem, rótulo, cor ou tamanho.
- **Produtos de outras marcas:** mesma regra de foto-mestre (Passo 0), a partir da foto real do produto; atributos só do rótulo do fabricante; nada de preço. Na cena, só os produtos da loja escolhidos para o post: os prompts pedem "sem outros produtos com marca".
- **Ficha do produto (01/12/2026):** nome, peso, ingredientes, atributos e o que não dizer de cada produto ficam em `produtos/<produto>.md`. Confira o rótulo gerado pela IA contra o texto do rótulo da ficha (quando já copiado).
- **Atributos:** com certeza (rótulo, laudo, `Context/brand.md` ou confirmação do Brayan), use direto, sem "no rótulo". Sem certeza, só o que está no rótulo. Frases impressas na embalagem podem entrar por decisão do Brayan; o que não está na embalagem nunca entra (ex.: "melhora o paladar").
- **Promessas de saúde:** o agente não escreve. A Delhi pode usá-las nos textos dela (18/11).
- **Conferir o rótulo gerado pela IA** contra a embalagem real antes de entregar (a IA erra letras e acentos, 17/11). No Gemini, pedir "cobre rosado, igual à foto de referência, não dourado" deixa o raspador fiel.
- **Pessoas:** só mãos, sem rostos.
- **Pote gerado pela IA com rótulo inventado** (cores certas, letras erradas, ex.: "MASTALA", 23/11): a imagem não vai para o post assim. **Nunca montar a foto real recortada** do produto, nem numa cena, nem sobre fundo de cor: fica desconexa (Brayan, 23/11). **Exceção: vídeo pedido pelo Brayan** (seção 6), em que a foto real recortada vale (Brayan, 01/12/2026). A equipe gera de novo no Gemini **com a foto real do produto anexada como referência**, para a IA colocar o pote na cena de forma natural (luz, sombra e perspectiva). Para aproveitar uma imagem já gerada, anexar a imagem e a foto real e pedir para trocar só o pote. Depois, conferir o rótulo letra por letra contra a foto real. Se mesmo assim ficar com cara de montagem, o caminho é gerar a partir da **foto-mestre aprovada** (Passo 0). **Nada de foto real tirada pela equipe nas telas** (Brayan, 23/11: "não quero usar a foto real"); as fotos reais servem só de base para a foto-mestre. Exceção: os stories em formato nativo do teste de 23/11.
- **Letras pequenas do rótulo (Brayan, 30/11/2026: "isso das imagens é por conta da distância, não tem problema"):** quando o pote aparece mais longe na cena, as letras pequenas do rótulo que não se leem no tamanho do post no celular (frases de rodapé como "Ideal para culinária" e "Sem adição de conservantes", e o selo) podem vir com erro da IA, e a imagem vale. Precisam estar certos: **"Delhi", o nome do produto e o peso**. Caso de origem: telas 3, 4 e 5 do Ghee de 30/11.
- **Passo 0: foto-mestre (Brayan, 23/11: "o resultado do prompt ficou ótimo").** Antes de gerar cenas, a foto real de cada produto é padronizada **uma vez** com o prompt abaixo, conferida letra por letra (nome, peso, frases e selos) e guardada como foto-mestre; as cenas partem sempre dela, e todo prompt de cena com o produto começa com: "Use a foto-mestre anexada do [produto] como referência exata do produto: mesmo rótulo, letras, selos, cores e proporções, sem mudar nenhum texto. Use a foto-mestre só para o produto: ajuste a luz e a sombra do produto à luz desta cena, com perspectiva natural." (Trocado em 30/11/2026: antes o prompt mandava manter a luz suave da foto-mestre, e todas as cenas saíam com a mesma luz.) Na programação, todo post com tela "Gemini" traz esse prompt como "Tela 0 · Passo 0: foto-mestre" (decisão do Brayan: dentro de cada post).
  > Use a foto anexada do [produto] como referência exata: mesmo pote, rótulo, letras, cores, selos, tampa e proporções, sem mudar nenhum texto. Crie uma foto de produto premium e natural: fundo neutro claro (creme ou linho), luz natural suave e difusa vindo da lateral, sem luz forte, sem reflexos estourados, com sombra suave de contato. Pote de frente, centralizado, ocupando cerca de 60% da altura, formato 4:5. Sem objetos, sem textos novos, sem marca d'água.
- **Foto-mestre de grupo (Brayan, 04/12/2026):** quando uma cena tem vários produtos, a equipe primeiro gera **uma foto com todos os produtos daquela cena juntos, em fundo branco** (no máximo 10 fotos anexadas, limite do Gemini, seção 1), confere cada rótulo letra por letra e usa essa foto de grupo como referência da cena. Prompt: lado a lado, de frente, altura dos olhos, lente 50 mm, fundo e superfície brancos, luz de estúdio suave e uniforme, só sombra de contato, proporções reais entre os produtos, nenhum escondendo o outro, sem objetos nem textos novos. Caso de origem: carrossel dos importados.
- **Cena com vários produtos: o problema principal é a integração, não o rótulo (Brayan, 04/12/2026):** "a imagem deles parece que não está integrada realmente e só foi colada por cima da foto". O que dá cara de colado (capa 10 dos importados): cada produto com a sua própria luz, de frente e por igual, sem lado de sombra; pouca ou nenhuma sombra de contato; nada de reflexo no piso ou no vidro; tudo nítido no mesmo plano; produtos fora de escala entre si (o pacote de chá do tamanho do pacote de arroz); tampa virada para a câmera. Para integrar, o prompt pede: **uma fonte de luz só** (dizer de onde vem) iluminando todos os produtos, cada um com o lado da sombra; **sombra de contato** sob cada produto, no mesmo sentido da sombra da parede; **reflexo** suave no piso e luz atravessando o vidro; **peso** (pacote assentado, nada flutuando); **escala real** entre os produtos; **profundidade de campo** leve; uma só cor e grão de foto; e "fotografado numa única foto, não uma montagem". Menos produtos por cena integram melhor. A montagem com a foto recortada continua proibida (regra do pote acima).
- **Como escrever o prompt da cena (Brayan, 30/11/2026):** dizer o território e descrever com coisas concretas: **luz** (horário do dia, de onde vem, suave ou forte, onde caem as sombras), **lente** (macro, 35 mm, 50 mm), **ângulo** (altura da bancada, 45°, 60°, de cima), **onde fica o produto e quanto ocupa**, e **onde fica o espaço livre** para o texto. Evitar palavras genéricas que dão cara de banco de imagens ("premium", "clean", "composição limpa", "luz natural suave" fora do Clássico). A equipe gera **3 ou 4 variações** de cada cena e escolhe a melhor. A foto-mestre (Passo 0) continua com fundo neutro e luz suave: ela só padroniza o produto.
- **Ingredientes na cena do Chai Massala Delhi (Brayan, 26/11/2026):** **nunca anis-estrelado** (a receita do Chai Delhi não tem): não colocar no prompt e escrever no prompt "não colocar anis-estrelado". **Não dar ênfase a canela** (canela extra, paus de canela em destaque): o Chai já tem muita canela. Vale para foto, carrossel, stories e vídeo.
- **Ghee Delhi sem carnes (Brayan, 03/12/2026):** nos textos do Ghee (arte e legenda), não usar a palavra "carnes"; no lugar, "para refogar, grelhados ou assados". Nos prompts do Ghee, a cena não mostra carne e o prompt pede "Sem carnes, frango, peixe ou qualquer proteína animal na cena" (legumes, arroz, pão e tapioca podem). Caso de origem: tela 4 e legenda do Ghee de 30/11 ("Para refogar legumes e carnes").
- **"Delhi" no rótulo do Ghee (Brayan, 03/12/2026):** o "i" do logo pode aparecer com um traço que parece acento ("Delhí"); o Brayan aprovou assim o rótulo da arte B do anúncio. Não apontar isso como erro. Erro é letra trocada ou palavra ilegível (ex.: "ZEHD LACTOTE").
- **Conferir marcas estranhas da IA** antes de aplicar o texto (ex.: um "X" laranja desenhado no pano, 23/11) e apagá-las.

## 5. Stories

- Texto do topo começando perto de 200 px (em 1920).
- **Última tela:** o site escrito na arte, centralizado, acima da barra de mensagem (de 1580 a 1720 px). Convite em Poppins Medium marrom e o endereço maior, em negrito cobre, com traço laranja embaixo.
- **Enquete:** em tela própria, no máximo em dias alternados. Pergunta direta começando por "Você", com palavra de cima que dá contexto; boa opção em vista de cima, com o produto no terço de baixo.
- **Opção de sequência aprovada (17/11):** gancho → benefícios em lista → enquete → site.
- Link dos stories com UTM para medir as visitas no site.

## 6. Vídeo com fotos de produto recortadas (só quando o Brayan pedir)

Exceção à regra "nunca montar a foto real recortada" (seção 4), confirmada pelo Brayan em 01/12/2026: no vídeo, a foto real recortada vale. Não vale para imagens do feed, carrossel e stories, nem para o Reels semanal (seção 6a).

- Usar as **fotos reais dos produtos, recortadas e inteiras**, sem IA no produto (evita erros de rótulo).
- Remover por completo o fundo branco ou quadriculado e as sombras/halos que vierem nas fotos individuais. Nunca aplicar sombra ao retângulo da foto nem sobre a embalagem ou o rótulo.
- Se a direção do vídeo pedir sombra, colocá-la **no cenário**, só como contato suave e curto sob a base do produto. Não criar halo em volta da imagem.
- Encaixe: manter proporções originais, alinhar as bases na mesma superfície e deixar espaço entre os itens. Não sobrepor produtos para simular profundidade.
- Nos planos de grupo, a imagem completa de todos os produtos; nos destaques, cada foto inteira.
- Fundo claro, no padrão do modelo Ghee.

## 6a. Reels semanal, gerado por IA no Google Flow (Brayan, 30/11/2026)

👎 **Não usar slideshow das artes do carrossel como Reels** (zoom lento nas telas prontas): o Brayan não gostou do primeiro modelo (`Artes/ghee-reels-0-lactose-3-usos.mp4`, 30/11). O Reels é **vídeo gerado por IA**, no Google Flow (Veo, também disponível no Gemini).

**Fluxo:**
1. **Programação:** o post marcado como "reels" traz de 2 a 3 cenas. Cada cena tem: (a) o **quadro inicial**, uma imagem gerada no Gemini a partir da foto-mestre, no território visual do post (seção 2a), já em 9:16; (b) o **prompt de movimento** para o Flow; (c) o `texto` que o Claude aplica depois. A última cena mostra o produto com o rótulo legível.
2. **Equipe:** no Flow, escolhe "Frames to Video" (quadro inicial = a imagem da cena), formato vertical 9:16, 8 s (ou 6 s), Veo 3.1. Gera 2 a 4 variações de cada cena, escolhe a melhor e manda as cenas ao Claude dizendo a ordem.
3. **Claude:** confere o rótulo quadro a quadro (se o pote deformar, corta o trecho ou pede para gerar de novo), junta as cenas, aplica o texto no padrão da marca (seção 2, com o tempo de leitura de cada frase), coloca o site na última cena e entrega em `Artes/` (`produto-reels-tema.mp4`).

**Regras do prompt de movimento (Flow):**
- Comece por: "Anime a imagem inicial. O pote do [produto] fica parado e sem deformar: mesmo rótulo, letras e cores do quadro inicial, sem girar, sem abrir, sem mudar de tamanho."
- **O movimento acontece em volta do produto, não nele:** câmera lenta (aproximar devagar, deslizar de lado), vapor, fio escorrendo, pó caindo, mão (sem rosto) despejando, polvilhando ou servindo, luz do sol mudando. Um movimento principal por cena.
- Diga a luz, o ângulo e o ritmo ("movimento lento e suave, sem cortes"). Nada de texto, letreiro ou legenda gerados; nada de rostos; nada de pessoas comendo; nada de antes/depois.
- **Som:** o Veo gera áudio. Peça "só som ambiente da cena (colher, líquido, cozinha), sem música e sem fala"; a música entra no app ao postar.
- Produto inventado, rótulo com letras erradas ou pote mudando de forma: a cena não vai para o vídeo.

**Montagem:** 2 a 3 cenas, de 12 a 20 s no total. Texto curto (até 8 palavras por frase), no máximo 2 frases por cena, longe da parte de baixo (de 1580 px para baixo fica livre para a legenda do app). Capa do Reels: um quadro da primeira cena com o título aplicado.

**TikTok** recebe o mesmo vídeo. **Como medir:** visualizações, alcance e compartilhamentos do Reels contra a base dos carrosséis; primeira leitura com 3 a 4 Reels.

## 7. Entrega e arquivos

- Cada arte final (PNG) vai para o **Google Drive**: feed na pasta **Carrossel Feed** (https://drive.google.com/drive/folders/13vQp25X-khjcVpzLsixlnQ1Xgbre45XI) e stories na pasta **Carrossel Stories** (https://drive.google.com/drive/folders/1tthcfdO_P9wx5iDUp8tjZbw8abFWCdTd). Também vai para `Agentes/DelhiAgente-Marketing/Artes/`, sem esperar pedido. Se o Drive não responder, avise e entregue na conversa.
- **Fontes para aplicar o texto:** `fontes/Lora-SemiBold.ttf` (título) e `fontes/Poppins-Medium.ttf` (palavra de cima e apoio), guardadas em 04/12/2026 (Brayan). Não usar versões mais finas ou mais grossas no lugar delas.
- **Nome:** `produto-telaN-tema.png` (ex.: `tahine-tela1-capa.png`). Versões refeitas como `-v2`, `-v3`.
- **Versões antigas** (vídeo ou arte) vão para `Artes/versoes-antigas/` quando o Brayan escolher a final, para não poluir a pasta. Essa pasta e os vídeos `.mp4` ficam fora do Git (`.gitignore` na raiz, 01/12/2026): existem só no computador e no Drive. Nunca salve artes fora de `Artes/` (nem na raiz do OS).

## 8. Arte de anúncio (Meta Ads) (Brayan, 03/12/2026)

Origem: no plano do primeiro anúncio, a arte proposta repetia o visual dos últimos posts (linho bege, luz suave, pote no centro, texto no topo). Brayan: "a mudança de arte acontece porque a ideia precisa travar a pessoa na tela e segurar a rolagem".

- **O trabalho da arte de anúncio é parar a rolagem em 1 segundo.** Quem vê não conhece a Delhi e está rolando a tela: em 1 segundo precisa parar, entender o produto e ver um motivo para clicar. Mudar só para variar não basta; a mudança serve para prender o olhar.
- **Nunca o visual dos últimos posts do feed** (seção 2a): nada de linho bege com luz suave e pote no centro como padrão. Preferir contraste, textura, comida e movimento (territórios 2, 4, 6 e 8); o Clássico só se os últimos posts não o usaram.
- **Menos texto que no orgânico:** palavra de cima, título e uma linha (sem lista, sem carrossel de ensinar). O rótulo do pote sempre legível, mesmo com o produto pequeno.
- **Foto única** em dois tamanhos: 4:5 (feed) e 9:16 (stories e Reels). No 9:16, o texto sobe para não ficar atrás dos botões do Instagram.
- **2 artes por teste, com direções diferentes** (ex.: textura x prato), para a Meta mostrar qual vende mais. A escolha da arte passa a ter dado de venda: registrar o resultado em `agente-marketing/aprendizados-ideias.md` (seção "Mídia paga").
- Identidade, atributos confirmados, esboço antes de gerar e as regras de produto (ex.: Ghee sem carnes nem proteína animal, seção 4) continuam valendo.
- **Texto de anúncio sobre fundo claro precisa de força (Brayan, 03/12/2026: "o texto está apagado e não está chamando atenção"):** marrom bem escuro (`#3B2213`) no título e no apoio, cobre mais fechado no destaque (`#A4511F`) e na palavra de cima (`#7A3B1A`); título grande (~118 px em 1080, ocupando quase a largura); apoio com ~43 px. O cobre claro e o marrom médio do orgânico somem na madeira clara.
  - **Atualizado no mesmo dia (Brayan: "a cor está muito igual à da madeira"; "vai ter que dar uma tonalizada a mais"):** no anúncio, a palavra de cima vai dentro de uma **etiqueta de cantos arredondados** (laranja `#FC7D44` com texto branco sobre fundo escuro; canela `#803F22` com texto creme sobre fundo claro), porque texto cobre sobre madeira tem a mesma cor do fundo. Destaque do título em cor viva: laranja da marca `#FC7D44` sobre fundo escuro; laranja queimado `#C2410C` sobre fundo claro. Base do título branco (escuro) ou marrom quase preto `#2A160A` (claro). Pode entrar um escurecido ou clareado suave atrás do bloco, sem formar tarja. Título ~120 px; apoio ~44 px.
- **9:16 de anúncio sem espaço vazio (Brayan, 04/12/2026: "tá muito vazia, ficou dois espaços vazios em cima e embaixo"):** no 9:16 a cena ocupa só o meio da tela; não deixar o texto todo num bloco só. Dividir: palavra de cima e título **acima** do produto (a partir de 14% da altura) e os atributos **abaixo** do produto, em selos grandes (círculos canela `#803F22` com aro laranja `#FC7D44`, "0%" em Lora ~86 px e a palavra em Poppins ~34 px, creme). Os 20% de baixo continuam livres por causa dos botões do Instagram.
  - **Atualizado no mesmo dia (Brayan: "ainda tá aquele espaço vazio na parte de baixo"; ideia dele: produtos mais para a frente):** gerar a cena com câmera mais perto, produto **grande e mais para baixo** (pote com ~1/3 da altura). Os 20% de baixo ficam livres de texto e de rótulo, mas não de cena: madeira, sombra e frente da tigela podem ocupar essa faixa. Se a imagem vier em 4:5, **não usar bloco de cor chapado no topo** (Brayan, 04/12: "o bloco canela não ficou muito legal"): continuar a própria foto para cima (parede e janela esticadas na vertical) e pôr o texto sobre um escurecido quente e suave (`#2A160A`, sumindo antes do produto), com etiqueta laranja, título branco e laranja `#FC7D44` e apoio creme.
  - **Texto dividido (Brayan, 04/12/2026: "texto na parte de cima e preenche a parte de baixo com algum conteúdo adicional sobre o ghee, ou divide o texto"):** no 9:16, etiqueta e título em cima; embaixo do produto, uma linha de uso confirmado (ex.: "Para refogar, grelhar, assar e no arroz") e os atributos em selos redondos. A parte de baixo da tela ganha um escurecido quente suave, como o topo.
- **Legenda de anúncio com as palavras de quem procura (Brayan, 03/12/2026):** a primeira linha (até ~125 caracteres, o que aparece antes do "ver mais") usa o nome que as pessoas buscam para o produto, conferido no Google Trends registrado no radar (ex.: "Manteiga ghee sem lactose" em vez de só "manteiga clarificada"). Ordem: o que é → atributo confirmado → como usar → tamanho. A palavra da busca entra no texto; o dado da busca, não (seção 3). Busca de "benefícios" se responde com atributos, nunca com promessa de saúde. Legenda igual nas 2 artes do teste, para comparar só a arte.
