# Regras de roteiro, prompts e legenda (usadas pelo radar diário)

**A Delhi produz o conteúdo principalmente com IA** (vídeos e fotos gerados), e não gravando receitas. Decisão do Brayan em 12/11/2026. Toda pauta deve ser pensada para ser feita **só com IA**, a partir de fotos reais dos produtos.

**Imagens, mais 1 Reels por semana** (decisões de 12/11, 19/11 e 30/11/2026): no radar e na programação, use `formato_ia` "foto", "carrossel" ou, em um dos 3 posts do feed da semana, "reels" (gerado por IA no Google Flow a partir de cenas com o produto; o Claude junta as cenas e aplica o texto; `regras-de-arte.md`, seção 6a). Outros vídeos só quando o Brayan pedir numa conversa. Regras de arte e de vídeo: `Agentes/DelhiAgente-Marketing/regras-de-arte.md`.

Valem para as pautas que recebem `hook`, `roteiro`, `prompts` e `legenda` no radar (no mínimo as 3 de maior nota). Cada uma tem:

- **Produto da loja**: marca própria Delhi ou importados de Royal Family, Kora, Chtoura, Al Barakah, India Oasis, Tierra Laguna e GINZI, sozinhos ou combinados, pela cota semanal (`processos/7-programacao-semanal.md`, "Loja toda"; Brayan, 01/12/2026).
- **Território visual** (`tipo_cena`) e **posição do texto** (`posicao_texto`), escolhidos pelo rodízio de `regras-de-arte.md`, seção 2a: o mesmo território não se repete nos 3 últimos posts do feed.
- **Formato de IA** (`formato_ia`): "foto" (post único) ou "carrossel" (várias imagens); "reels" (1 por semana, gerado no Google Flow; cada cena com quadro inicial, prompt de movimento e texto; `regras-de-arte.md`, 6a); outro vídeo só quando o Brayan pedir. Escolha o que rende mais para a pauta.
- **Público:** alterne entre 60+ (cliente atual, principalmente mulheres) e 20 a 50 anos (público a conquistar).
- **Hook:** a frase ou o texto na tela do 1º segundo (ou da capa do carrossel).
- **Roteiro:** a sequência de cenas, curta, com a duração total.
- **Prompts para IA:** uma lista de cenas, cada uma com prompt pronto para colar na ferramenta (ver abaixo).
- **Legenda pronta.**
- **Por que agora:** ligação com o sinal da pauta.

## Como escrever os prompts

A ferramenta de imagem é o **Gemini**, sempre com a **foto-mestre aprovada** do produto como referência (a foto real padronizada uma vez e conferida letra por letra; regra em `regras-de-arte.md`, seção 4; Brayan, 23/11/2026). Nunca use a foto crua do produto nas cenas. Escreva os prompts em português, claros o bastante para funcionar também em outras ferramentas.

Cada cena em `prompts` tem:

- `cena`: número e nome curto (ex.: "1. Abertura").
- `tipo`: "imagem" ou "vídeo".
- `duracao`: para vídeo, em segundos (cenas de 3 a 5 s); para imagem, vazio.
- `prompt`: em português, descrevendo assunto, ação, cenário, luz, enquadramento e estilo. Sempre inclua: **formato vertical 9:16** (ou 4:5 para foto e carrossel), o **produto** (com rótulo legível), o **território visual** escolhido, descrito com coisas concretas: luz (horário, de onde vem, onde caem as sombras), lente, ângulo, onde fica o produto e quanto ocupa, e onde fica o espaço livre para o texto (ver `regras-de-arte.md`, seções 2a e 4). Evite palavras genéricas ("premium", "clean", "composição limpa"), que deixam todas as cenas com cara de banco de imagens e o que **não** deve aparecer.
- `referencia`: qual foto-mestre usar como referência, por exemplo "foto-mestre aprovada do Ghee Delhi (nunca a foto crua)". Sempre que o produto aparecer, a cena deve partir da **foto-mestre** (de imagem para vídeo ou de imagem para imagem), e o `prompt` começa com: "Use a foto-mestre anexada do [produto] como referência exata do produto: mesmo rótulo, letras, selos, cores e proporções, sem mudar nenhum texto. Use a foto-mestre só para o produto: ajuste a luz e a sombra do produto à luz desta cena, com perspectiva natural."
- `texto_tela`: título + linha de apoio da tela, completos (ver `regras-de-arte.md`, seção 3). É o texto que entra **depois, aplicado pelo Claude** (decisão do Brayan em 13/11/2026; não é mais feito no Canva). Não peça texto dentro do prompt, porque a IA erra letras.

## Texto na arte e padrão visual

**Todas as regras de arte (modelo Ghee, texto em cada tela, produto e atributos, stories, vídeo, entrega no Drive e nomes dos arquivos) ficam em `Agentes/DelhiAgente-Marketing/regras-de-arte.md`.** Leia esse arquivo antes de aplicar texto em qualquer imagem e, ao entregar, diga numa linha quais regras aplicou.

O fluxo (decisão do Brayan em 13/11/2026; o texto não é mais feito no Canva):

0. **Antes de gerar (01/12/2026):** o Claude lê a ficha do produto (`produtos/<produto>.md`) e mostra o esboço do post ao Brayan; os prompts só vão para a equipe depois do "ok" dele (`regras-de-arte.md`, seção 0).
1. A equipe gera a imagem com o prompt (sem texto) e envia ao Claude numa conversa, dizendo qual post e qual tela é.
2. O Claude confere se o texto bate com o produto, aplica o `texto_tela` (ou o `texto` da tela, na programação) e devolve o PNG final.
3. O Claude entrega no Drive e na pasta `Artes/`, como manda `regras-de-arte.md`.
4. Feedback do Brayan sobre a arte: atualize `regras-de-arte.md` e registre o caso em `aprendizados-ideias.md`, no mesmo dia.

## Regras de fidelidade (obrigatórias)

- **Um produto da loja sempre aparece** (marca própria Delhi ou importados das 7 marcas da cota semanal; Brayan 01/12/2026). Toda peça (vídeo, foto ou carrossel) tem **pelo menos uma cena com a embalagem real** do produto, gerada a partir da foto de referência. De preferência na abertura ou no fechamento: no vídeo, a última cena; no carrossel, a capa ou a última tela. As outras cenas podem mostrar só o prato, a bebida ou o ingrediente. **Nunca** entregue uma peça com "sem produto em cena": sem a embalagem, o conteúdo vira propaganda genérica e não da Delhi.
- **O produto nunca é inventado.** Embalagem, rótulo, cor, textura e tamanho do produto vêm da foto real, pela foto-mestre aprovada. Se a pauta pedir um produto sem foto disponível, avise no campo `nota`.
- **Nada de texto gerado pela IA** na imagem: rótulos, letreiros e legendas entram depois, aplicados pelo Claude.
- **Pessoas: só mãos, sem rostos.** Nada de pessoas comendo nem de rostos gerados. O produto é o protagonista.
- **Nada de resultado prometido:** nada de cenas de corpo, antes/depois, cura, emagrecimento ou "transformação".
- **Ingredientes e atributos:** só da ficha do produto (`produtos/<produto>.md`, parte "Pode ir para a arte") e de `regras-de-arte.md` (seção 4). Produto sem ficha ou dado pendente: preencha `nota` com "Confira no rótulo…".
- **Rótulo de IA:** lembre no campo `nota` de marcar o post como conteúdo gerado por IA quando a rede pedir (Instagram e TikTok têm regras para isso; confira as atuais antes de publicar).

## Regras da legenda

- Tom do `Context/brand.md`: educativo, acolhedor e confiável, com toques casuais.
- Termine com: "Confira nossa lista completa de produtos acessando: www.delhiespeciarias.com.br / Ou pelo link na Bio."
- **Exceção — campanha decidida:** uma promoção registrada em `Agentes/DelhiAgente-Marketing/agente-marketing/campanhas/` pode ser citada **exatamente como está no arquivo**, só nas datas e canais dele (ex.: Black Friday 27/11/2026). Nunca invente, estenda ou combine condições; o que estiver "a confirmar" não entra.
- **Proibido** (fora dessa exceção): preço, desconto, promoção, promessa de saúde, número de eficácia ("remove 99%"), religião, espiritualidade, política.
- Não descreva a cena como se fosse real ("veja como eu preparo"): a legenda fala do produto e do uso, não de quem gravou.

## Prioridade

A 1ª ideia ataca o maior problema da semana, por exemplo muitos dias sem post ou um canal em queda. Quando a conta estiver parada, prefira o formato mais rápido de gerar: **foto ou carrossel** antes de vídeo.
