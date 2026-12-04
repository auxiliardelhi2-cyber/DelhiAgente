# Processo 7: Programação semanal (segunda-feira)

Toda segunda, depois do Radar diário e do Semanal, monte a **programação completa de segunda a sexta** da semana que começa. Cada post passa pela **mesma análise das pautas do radar**: nota de 0 a 100, só entra com 75 ou mais, e cada escolha de post, dia e horário tem um porquê. Nada de chute. Decisão do Brayan e do Natajhi em 12/11/2026.

**Painel:** https://claude.ai/artifact/SmGrnXxVVgLobi7tg7KWuY (aba "Marketing", no topo)

Leia antes: `Agentes/DelhiAgente-Marketing/estrategias-marketing.md` (a teoria) e `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-programacao.md` (o que já funcionou ou falhou na Delhi).

## Regras fixas da semana

| Item | Regra |
|---|---|
| Feed do Instagram | **3 posts:** segunda, quarta e sexta. Foto única ou carrossel |
| Stories | **Todos os dias**, de segunda a sexta, de 2 a 4 telas |
| TikTok | Os **carrosséis** do feed são repostados como carrossel de fotos, com a mesma legenda |
| Vídeo | **1 Reels por semana:** um dos 3 posts do feed sai como Reels em vez de carrossel (`formato`: "reels"), gerado por IA no Google Flow: de 2 a 3 telas com `origem` "Flow", cada uma com o quadro inicial (`prompt` do Gemini), o movimento (`prompt_video`) e o `texto`; nunca no post do teste da semana. Outros vídeos só quando o Brayan pedir (decisões de 12/11, 19/11 e 30/11/2026; `regras-de-arte.md`, 1 e 6a) |
| Venda direta | No máximo **1 post de venda** por semana no feed |
| Variedade | Não repita o mesmo produto no feed na mesma semana. Passe por pelo menos 3 pilares de conteúdo. **Imagem:** o mesmo território visual não se repete nos 3 últimos posts do feed, e a posição do texto não se repete em 2 posts seguidos (`regras-de-arte.md`, 2a; Brayan, 30/11/2026) |
| Roteiro (Brayan, 03/12/2026) | Cada post escolhe um `roteiro` de `estrategias-marketing.md` (seção 3a): o mesmo roteiro não se repete em 2 posts seguidos do feed; dúvida de cozinha no máximo 1 vez por semana; o feed da semana passa por 3 roteiros diferentes |
| Teste | **1 post por semana** é o teste da semana (ver passo 5) |
| Loja toda (Brayan, 01/12/2026) | **Cota semanal:** **1 dos 3 posts do feed** e **2 dos 5 dias de stories** são de **produtos importados** das marcas **Royal Family, Kora, Chtoura, Al Barakah, India Oasis, Tierra Laguna e GINZI** (sozinhos ou combinados com outros produtos da loja); os outros 2 posts do feed e 3 dias de stories ficam com a **marca própria Delhi** (outras marcas nacionais, como Lotus e Kampo de Ervas, só entram aqui, combinadas com um Delhi). Escolha o importado pelos mais vendidos do Bling com estoque positivo e pela busca. Só entra produto com foto real disponível. Se nenhuma pauta de importado chegar a 75, o lugar fica com a melhor pauta disponível e a mensagem final diz "cota de importados sem pauta forte". Cada post registra `marca` ("Delhi" ou o nome da marca) para a conferência comparar os dois grupos |

## 1. Conferir a semana anterior e aprender

Faça isto **antes** de montar a semana nova. Na primeira semana, pule para o passo 2.

1. **Status:** leia a coleção `programacao_status` do painel (somente leitura): vale o registro mais recente de cada `item` ("a_fazer", "pronto" ou "postado").
2. **Avaliações:** leia a coleção `feedback_programacao` (somente leitura): `quem` (id da pessoa), `item`, `titulo`, `semana`, `voto` ("bom" ou "fraco"), `motivo`, `em`. Cada documento é o voto atual de uma pessoa num post (no máximo um por pessoa); ignore documentos sem `quem`.
3. **Resultados:** pelo Windsor (`instagram`: `timestamp`, `media_type`, `media_reach`, `media_views`, `media_saved`, `media_shares`, `media_permalink`), ache cada post do feed da semana anterior pela data e confira os números. Stories não entram na conferência (o Instagram só guarda os dados por 24 horas); para eles, vale só o status. Some a isso as **visitas e compras no site vindas do Instagram e do TikTok** (GA4, ver `processos/8-site-ga4.md`): um post que levou gente à loja conta a favor, mesmo com alcance médio.
4. **Base de comparação:** a mediana do alcance dos posts do feed das 4 semanas anteriores à semana conferida. Se houver menos de 3 posts nesse período, use a mediana dos posts da própria semana conferida e diga isso.
5. **Desempenho** de cada post: "acima" (alcance de 120% da base ou mais), "na média" (de 80% a 120%) ou "abaixo" (menos de 80%). Se o objetivo do post era ensinar, olhe também os salvamentos; se era atrair, os compartilhamentos.
6. **Expectativa** pela nota que você deu: 82 ou mais = "acima"; de 75 a 81 = "na média".
7. **Veredito:**
   - desempenho igual à expectativa → **"acertou"**;
   - desempenho pior → **"errou"** (escreva o motivo provável: tema, formato, dia, horário, capa, ou post não publicado);
   - desempenho melhor → **"subestimou"** (escreva o que funcionou além do esperado).
   - Post não marcado como "postado" e não encontrado no Instagram → **"não postado"**: não conta como acerto nem erro.
8. **Aprenda sempre, acertando ou errando.** Acrescente no fim de `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-programacao.md` uma entrada no modelo do próprio arquivo, com o que se confirmou, o que se contradisse, os números e o que muda na próxima semana. Leve em conta os 👍/👎 e os motivos, e registre quantas visitas e compras o Instagram e o TikTok levaram ao site na semana (GA4).
9. **Sugestão para o OS:** se algum aprendizado da semana vale além do marketing (uma preferência geral do Brayan ou da Delhi), escreva-o como sugestão de princípio no resumo semanal (`processos/5-painel-e-resumo.md`). **Nunca escreva em `Context/principios.md`:** só o Brayan aprova.
10. Monte um item `conferencia` para cada post do feed conferido (ver passo 6).
11. **Julgamentos de ideias:** confira as entradas com "Resultado: pendente" em `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-ideias.md` cujo post já saiu, registre quem acertou e acrescente a "Síntese" da semana (placar e regras novas), como manda `processos/9-julgamento-de-ideias.md`.

## 2. Escolher os candidatos

- **Campanhas decididas:** leia `Agentes/DelhiAgente-Marketing/agente-marketing/campanhas/`. Uma campanha que cai na semana entra na programação nos dias e canais dela, com as condições exatamente como no arquivo (pode ser o "Vender" do feed da semana).
- **Fontes, nesta ordem:** pautas do radar de hoje e da semana anterior com nota 75 ou mais (hot ideas primeiro), os temas e formatos em alta nos perfis de referência do Instagram (`agente-marketing/referencias-instagram.md`), datas sazonais dos próximos 60 dias, os aprendizados da programação e os dados da **Meta Ads e do Pixel da Meta** (`processos/3-oportunidades.md`, fonte 5): o ângulo de anúncio que vendeu ganha prioridade, produto com anúncio ativo ganha um post orgânico na semana e a etapa em que o funil do site mais perde vira pauta.
- **Público:** use o dado de idade e gênero dos seguidores (Windsor `instagram`: `audience_gender_age_name`, `audience_gender_age_size`).
- Confira feriados da semana.
- **Não repita o que já foi postado:** confira a seção "Já publicado" de `memoria.md`; mesmo ângulo só depois de 8 semanas e com dado novo; mesmo produto com ângulo novo pode (regra em `processos/3-oportunidades.md`; Brayan, 30/11/2026).
- Siga `processos/3-oportunidades.md` (filtro do que nunca vira pauta) e `processos/4-ideias-de-conteudo.md` (regras de prompt, fidelidade e legenda).

## 3. Dar nota a cada post (0 a 100)

Use **a mesma tabela do radar** (`processos/6-radar-diario.md`, passo 3): `fit` (25), `momento` (20), `sinal` (20), `publico` (15), `facilidade` (10, produção só com imagens) e `perene` (10). Nos posts da programação, considere também:

- **Momento:** a ligação com o dia escolhido (data próxima, feriado, véspera de compra, sequência da semana).
- **Aprendizados:** uma estratégia ou formato confirmado na conferência pode somar até **+10**; um que falhou pode tirar até **-10**. Escreva o ajuste e o motivo em `ajuste`.
- A nota de um post que vem de uma pauta do radar pode mudar na programação (outro formato, outro dia). Recalcule; não copie.
- Seja honesto: não infle notas para preencher a semana.
- **Autocrítica** (`processos/9-julgamento-de-ideias.md`): antes de fechar a nota, responda às 8 perguntas do julgamento e à objeção mais forte. Escreva a objeção e a resposta em `ponto_fraco`. Use as regras da última "Síntese" de `aprendizados-ideias.md`.

**Só entra o que tiver 75 ou mais**, também nos stories. Se nenhum candidato chegar a 75 para um dia ou canal, **não preencha com uma pauta fraca**: crie um item `sem_pauta` para aquele dia e canal (decisão do Brayan em 12/11/2026).

## 4. Dia, horário e estratégia

- **`estrategia`:** o nome de uma estratégia do catálogo de `Agentes/DelhiAgente-Marketing/estrategias-marketing.md`.
- **`por_que_dia`:** por que este post neste dia (data, feriado, sequência "ensinar antes de vender", aprendizado de dia que funcionou).
- **`por_que_horario`:** com dado, quando houver. Regra:
  - Enquanto houver menos de 6 posts do feed com resultado conferido, o horário é **teste**: alterne 12h e 19h, marque `horario_teste: true` e diga isso.
  - Depois, use o horário com maior alcance médio nas últimas 4 semanas e escreva os números.
  - **Nunca** apresente um horário genérico da internet como se fosse dado da Delhi.
  - Dado complementar: os horários com mais visitas ao site no Pixel da Meta (`processos/3-oportunidades.md`, fonte 5). Ajuda a escolher entre dois horários próximos, mas não substitui o alcance conferido dos posts.
- **`resumo`:** uma frase simples dizendo **o que o post mostra** (ex.: "Carrossel com 3 usos do Tahine além do homus: molho, salada e pão"). Aparece no card como "O que postar".
- **`motivo`:** a frase que justifica postar. Aparece no card como "Por que postar".

## 5. Teste da semana

Marque **1 post** com `teste_semana: true` e escreva a `hipotese` (ex.: "Foto única de produto rende menos alcance que carrossel"). Escolha:

- algo ainda não testado (formato, tema, horário, tipo de capa); ou
- algo que falhou há mais de 4 semanas (pode ter mudado); ou
- uma nova versão de algo que acertou, para ver se continua funcionando.

Mude **uma variável só** em relação ao que já se sabe. O post de teste também precisa de nota 75 ou mais.

## 6. Montar o arquivo `programacao.json`

Uma lista JSON. Itens:

```json
{"tipo": "semana", "id": "sem-AAAA-MM-DD", "inicio": "AAAA-MM-DD", "fim": "AAAA-MM-DD", "gerada_em": "AAAA-MM-DD", "teste": false,
 "nota_programacao": 0, "nota_motivo": "", "foco": "", "publico": "", "horario": "", "revisao_anterior": "", "precisa": "", "observacao": ""}

{"tipo": "post", "id": "AAAA-MM-DD-feed", "dia": "AAAA-MM-DD", "dia_semana": "Seg", "canal": "feed | stories",
 "nota": 0, "criterios": {"fit": 0, "momento": 0, "sinal": 0, "publico": 0, "facilidade": 0, "perene": 0}, "ajuste": "",
 "resumo": "", "motivo": "", "estrategia": "", "por_que_dia": "", "por_que_horario": "", "teste_semana": false, "hipotese": "",
 "horario": "19:00", "horario_teste": true, "objetivo": "Ensinar | Engajar | Vender | Atrair", "formato": "carrossel | foto única | reels | stories (3 telas)",
 "produto": "", "pauta_id": "p1", "titulo": "", "roteiro": "", "referencia_instagram": "", "tipo_foto": "", "tipo_cena": "", "posicao_texto": "", "cor_cena": "", "quem_faz": "",
 "telas": [{"n": 1, "origem": "Arte (Claude) | Gemini | Flow | Foto real | Repost", "imagem": "", "texto": "", "prompt": "", "prompt_video": "", "adesivo": ""}],
 "legenda": "", "hashtags": "", "tiktok": "", "nota_extra": "",
 "ponto_fraco": "Risco: … · Por que mesmo assim: …", "origem": "agente | brayan", "aposta": ""}

{"tipo": "sem_pauta", "id": "AAAA-MM-DD-stories", "dia": "AAAA-MM-DD", "dia_semana": "Ter", "canal": "feed | stories", "motivo": ""}

{"tipo": "conferencia", "id": "c-AAAA-MM-DD-feed", "item": "AAAA-MM-DD-feed", "dia": "AAAA-MM-DD", "titulo": "", "nota": 0,
 "esperado": "acima | na média", "desempenho": "acima | na média | abaixo | não postado", "veredito": "acertou | errou | subestimou | não postado",
 "metricas": "alcance 0 (base 0) · salvamentos 0 · compartilhamentos 0", "aprendizado": ""}
```

- `nota` = soma dos critérios + ajuste. Confira a soma.
- `nota_programacao` (0 a 10): o quanto a semana está bem embasada (média das notas dos posts dividida por 10, menos 1 ponto por dia `sem_pauta` e menos 1 ponto se o horário ainda for teste). Escreva o porquê em `nota_motivo`.
- `texto` de cada tela: é aplicado pelo Claude na imagem final (fluxo em `processos/4-ideias-de-conteudo.md`; regras em `regras-de-arte.md`).
- `nota_extra`: o que conferir antes de publicar (rótulo, feriado, etiqueta de cliente).
- Textos e atributos de cada post saem da ficha do produto (`produtos/<produto>.md`). A programação é o plano: antes de a equipe gerar as imagens de um post, o Claude mostra o esboço ao Brayan (`regras-de-arte.md`, seção 0).
- `precisa`: o que falta para produzir (fotos reais, logo).
- `ponto_fraco`: a objeção mais forte e a resposta, em uma frase (aparece no pop-up "Ver ideia completa").
- `origem`: "brayan" quando a ideia veio do Brayan numa conversa; `aposta: "brayan"` quando ele manteve a ideia contra a recomendação do agente (conferida no passo 1).
- O painel **não mostra** as barras dos critérios nem links de fontes (decisão do Brayan em 12/11/2026). O card fechado mostra canal, formato, horário, objetivo, nota, selo, título e `motivo` (o resumo da ideia, em 1 ou 2 frases curtas); o resto aparece no botão "Ver ideia completa".
- Não repita ids de semanas anteriores.
- **Validar antes de enviar:** o JSON abre sem erro; toda nota é a soma dos critérios + ajuste; todo `post` tem nota 75 ou mais; dias sem candidato têm `sem_pauta`; há 1 `teste_semana`; no máximo 1 "Vender" no feed; exatamente 1 post do feed com formato "reels" (fora do teste da semana); toda tela "Gemini" tem prompt; todo post tem `tipo_cena` e `posicao_texto` sem repetir o rodízio; todo post tem `roteiro`, sem o mesmo em 2 posts seguidos do feed e com no máximo 1 dúvida de cozinha na semana; `referencia_instagram` traz o link do post de referência quando houver (`agente-marketing/referencias-instagram.md`); nenhum prompt pede rosto, texto na imagem ou produto inventado; nenhuma legenda tem preço, desconto ou promessa de saúde (exceto a campanha decidida em `campanhas/`, copiada exatamente); toda legenda do feed termina com o fechamento padrão.

## 7. Atualizar o painel

1. Envie o `programacao.json` para o painel como arquivo (asset). Você recebe um endereço `/_blob/<id>`.
2. Atualize `datasets/programacao`: `source.url` com o novo endereço, `updated` com `{at: <agora>, by: "DelhiAgente — programação da semana de DD/MM/AAAA"}` e `edit` com `{via: "claude", at: <agora>}`. Use a versão atual do documento.
3. **Marque o radar de hoje:** no `radar.json` de hoje, ponha `na_programacao: true` nas pautas que entraram na programação (as outras com 75 ou mais aparecem no painel como "Ideias alternativas"). Envie o `radar.json` de novo como asset e atualize `datasets/radar` (`source.url`, `updated`, `edit`).
4. **Não apague** arquivos antigos do painel. Não altere o código do painel. Não escreva nas coleções `programacao_status` e `feedback_programacao` (quem escreve é a equipe).

## Quando o Brayan pedir "roda tudo"

A programação é refeita do zero para a semana em curso, inclusive o post de hoje, mantendo só o que estiver "pronto" ou "postado". Regras do comando em `SKILL.md` ("Comando roda tudo"). Fora desse pedido, vale o que está abaixo.

## Durante a semana (radar de terça a sexta)

Decisão do Brayan em 12/11/2026: de terça a sexta, o radar diário **troca** um post da programação (só de amanhã até sexta; o post do dia nunca muda) quando encontra uma ideia com **nota maior** no mesmo canal, desde que o post ainda esteja "a fazer". Regras completas: `processos/6-radar-diario.md`, passo 5a. O item trocado mantém o `id` e ganha o campo `trocado`. A conferência de segunda avalia a versão final de cada post.
