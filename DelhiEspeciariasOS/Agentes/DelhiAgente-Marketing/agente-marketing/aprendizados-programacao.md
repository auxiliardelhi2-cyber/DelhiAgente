# Aprendizados da programação semanal

O DelhiAgente **só acrescenta** entradas no fim deste arquivo, uma por semana, depois da conferência da segunda-feira (ver `Agentes/DelhiAgente-Marketing/processos/7-programacao-semanal.md`). Nunca altera entradas anteriores. As com mais de 4 semanas vão para `arquivo/AAAA-MM.md` na limpeza de memória da segunda (processo 10), exceto as de testes em andamento; o resumo do que vale hoje fica em `memoria.md`.

**Como ler:** cada aprendizado traz o que foi observado e a evidência. Para saber a força de um aprendizado, conte quantas semanas o confirmaram e quantas o contradisseram. **Um aprendizado sem confirmação nas últimas 4 semanas fica fraco**: o que funcionou pode ter deixado de funcionar, e o que falhou pode merecer um novo teste.

Modelo de entrada:

```markdown
### Semana de DD/MM/AAAA (conferida em DD/MM/AAAA)
- Posts conferidos: N (acertou X · errou Y · subestimou Z) · avaliações 👍 A · 👎 B
- Confirmou: … (estratégia, formato, tema, dia ou horário + números)
- Contradisse: … (o que se esperava, o que aconteceu, motivo provável)
- Horário: …
- O que muda na próxima semana: …
```

---

### 2026-11-12 (ponto de partida)
- Ainda não há semana conferida. A primeira programação (teste) é a da semana de 16/11/2026; a primeira conferência será em 23/11/2026.
- Base de comparação disponível: 1 post no feed nos últimos 28 dias (Reels de 15/10/2026, alcance 245).

### Semana de 09/11/2026 (conferida em 16/11/2026)
- Posts conferidos: 0 (acertou 0 · errou 0 · subestimou 0) · avaliações 👍 0 · 👎 0
- Confirmou: nada a conferir. Não havia programação nesta semana e o Windsor não mostra nenhum post no feed nos últimos 28 dias (o Reels de 15/10 saiu da janela).
- Contradisse: nada.
- Horário: sem dados; a semana de 16/11 segue em teste (19h seg e sex, 12h qua).
- O que muda na próxima semana: nada. A programação de 16/11 (montada em 12/11) foi revisada com o radar de hoje e mantida; a primeira conferência real será em 23/11/2026.

### Complemento de 16/11 (GA4)
- Semana de 09/11 a 15/11, site (GA4, propriedade 396146048): o Instagram levou 4 visitas (3 de ig/social e 1 da loja do Instagram) e 0 compras; o TikTok, 0 visitas e 0 compras. Na semana anterior (02/11 a 08/11), o Instagram levou 4 visitas e 1 compra (R$ 20,23).
- Sinal fraco (menos de 20 visitas): sem conclusão. Sem post no feed na semana, nada a atribuir a posts. A partir de 23/11, olhar as visitas do Instagram no dia do post e no seguinte.


### Decisão de 17/11/2026 (Brayan): teste da semana de 23/11 — stories no modelo Ghee x stories nativos
- **Por quê:** o feed e os stories estão com o mesmo layout (modelo Ghee). A identidade (cores creme, cobre e laranja; Lora e Poppins; tom educativo) continua fixa; o que se testa é o **layout dos stories**. Hipótese: stories mais simples e com cara de feitos na hora prendem mais do que stories com arte (prática de mercado, ainda sem dado da Delhi).
- **Como montar na programação de 23/11 (processo 7):** este é o teste da semana (exceção aprovada pelo Brayan à regra de 1 post de teste): os **stories de segunda a quinta** entram com `teste_semana: true` e esta hipótese. Segunda (23/11) e quarta (25/11) no **modelo Ghee** (arte com texto aplicado pelo Claude); terça (24/11) e quinta (26/11) no formato **nativo** (foto real ou do Gemini sem arte, no máximo uma frase com a fonte do próprio Instagram, enquete do Instagram). Mude só o layout: os 4 dias com **3 telas**, **1 enquete** e horário fixo às **11h**. Sexta (27/11, Black Friday) fica fora do teste.
- **Como coletar:** o Windsor (`instagram`) entrega os dados dos stories só enquanto eles estão no ar (24 h): `story_id`, `story_timestamp`, `story_views`, `story_reach`, `story_replies`, `story_taps_forward`, `story_exits` (testado em 17/11: funcionou). No radar diário de **terça a sexta (24 a 27/11)**, puxe os stories do dia anterior e acrescente na entrada do dia em `aprendizados-radar.md` uma linha "Stories de ontem (teste de formato)": alcance da 1ª tela, visualizações da 1ª e da última tela (% que chegou ao fim), avanços, saídas e respostas. Os votos da enquete não vêm pelo Windsor: a equipe anota o resultado antes de o story expirar.
- **Conferência (30/11):** comparar os dias do modelo Ghee com os nativos pela % que chegou à última tela e pelas respostas e votos na enquete. Com só 2 dias de cada, o resultado é um primeiro sinal, não uma conclusão.

### Complemento de 17/11/2026 (feedback do Brayan nos stories do raspador)
- **Enquete:** não usar enquete em dias seguidos (o Brayan achou forçado: segunda e quarta já tinham). No teste de 23/11, a regra "1 enquete por dia" sai: a enquete entra no máximo em dias alternados, e o mesmo número de telas e o horário das 11h continuam iguais nos dias comparados.
- **Layout dos stories:** o Brayan preferiu o modelo Ghee ao estilo "nativo" de etiquetas. No teste, o formato nativo deve ser simples (foto sem arte e, no máximo, uma frase), não etiquetas coloridas.
- **Regras de arte para stories (1080×1920):** produto grande e próximo; título concreto com o nome do produto como maior destaque; linha de apoio em Poppins Medium (não a fina); texto do topo começando perto de 200 px; nada de foto reduzida dentro de moldura; a última tela traz o site escrito na arte, centralizado, acima da barra de mensagem (por volta de 1580 a 1720 px).
- Detalhes do que foi 👍 e 👎 em `aprendizados-ideias.md` (17/11).

### Complemento de 17/11/2026 (feedback do Brayan sobre o carrossel da Cúrcuma de 16/11)
- **Posts de dúvida no feed precisam explicar, não só responder.** Estrutura mínima do carrossel: capa com a pergunta → por que a dúvida existe (o problema que confunde) → a resposta com o porquê → exemplo ou uso prático → conclusão e site. Nada de tela só com "Sim" ou "Não". Vale para a nota: um post de dúvida sem essa explicação perde pontos em `publico` na programação.

### Complemento de 17/11/2026 (ajustes finais do Brayan nos stories do raspador)
- **Mais uma opção de sequência de stories (não substitui as outras):** gancho → benefícios em lista → enquete numa tela própria → última tela só com o site. A enquete no meio da sequência pesa menos do que uma enquete como tela final.
- **Opção de layout:** metade da tela livre para o texto (estender o fundo e cortar parte da mão é aceito); lista com um item por linha; espaço claro entre o título e a lista.
- Detalhes em `aprendizados-ideias.md` (entrada "Ajustes do Brayan na sequência do raspador").

### Decisão de 18/11/2026 (Brayan): dados sobre as imagens
- A partir da programação de 23/11, cada post leva o campo `tipo_cena` da capa ("produto sozinho", "prato pronto", "mãos em ação", "vista de cima" ou "ingrediente"). Na conferência de segunda, cruze `tipo_cena` com alcance e salvamentos (Windsor) e registre aqui o que se confirmou. A composição da cena segue como escolha criativa do agente enquanto não houver dado; detalhes em `aprendizados-ideias.md` (18/11).

### Semana de 16/11/2026 (conferida em 23/11/2026)
- Posts conferidos: 3 (acertou 1 · errou 2 · subestimou 0) + 1 não postado (Chai de 19/11) · avaliações 👍 5 · 👎 1
- Base de comparação: não houve post do feed nas 4 semanas anteriores, então usei a mediana da própria semana (alcance 81, 3 posts).
- Confirmou: "dúvida de cozinha" comprovada pela busca (Cúrcuma x açafrão, 16/11, 19h) teve o maior alcance (143, 177% da base), 6 curtidas e 1 compartilhamento: acertou (nota 88). 👍 do Brayan na Cúrcuma, no Tahine e nos stories de seg, ter e qua.
- Contradisse: "O que é tahine?" (nota 93) ficou na média (alcance 81; 2 compartilhamentos, o maior da semana): nota alta demais para um sinal de interesse. A farofa de 20/11 (nota 84) ficou na média (76): ângulo deduzido (👎 do Brayan, "o tema Natal foi deduzido") e publicada às 13h de um feriado, não às 19h. **Nenhum dos 3 posts de ensinar teve salvamento** (0, 0, 0).
- Horário: os posts saíram às 19h02 (143), 18h39 (81) e 12h57 (76). Sinal fraco a favor da noite; ainda em teste (3 posts conferidos de 6).
- Site (GA4): o Instagram levou 1 visita ao site na semana (ig/social em 21/11) e 0 compras; o TikTok, 0 visitas. Nenhuma visita do Instagram no dia do post nem no seguinte. O e-mail (Zoho) levou 11 visitas e 0 compras. Volume pequeno: sinal fraco.
- Redes: visualizações do Instagram 1.742 (eram 120) e do TikTok 292 (eram 6), com os 3 carrosséis repostados.
- tipo_cena: ainda sem dado (o campo começa nesta semana).
- O que muda na próxima semana: notas acima de 90 só com sinal de comportamento e formato já confirmado; posts de ensinar pedem o salvamento de forma clara na legenda (CTA único "salve"); feed de segunda e sexta à noite em teste, quarta às 12h; sexta (Black Friday) às 9h, fora do teste.

### Correção de 23/11/2026 (Brayan): a farofa de 20/11 não foi postada
- A entrada acima ("Semana de 16/11") tratou o post de 20/11 (12h57, alcance 76) como a farofa. O Brayan corrigiu: **a farofa não foi postada**; o post de 20/11 foi fora da programação.
- Placar corrigido da semana: 2 conferidos (acertou 1 · errou 1) e 2 não postados (Chai de 19/11 e Farofa de 20/11). O "errou" da farofa sai; o horário das 13h vale só como dado do post fora da programação (alcance 76).

### Semana de 23/11/2026 (conferida em 30/11/2026)
- Posts conferidos: 2 (acertou 0 · errou 2 · subestimou 0) + 1 não postado (Ghee de 23/11) · avaliações 👍 0 · 👎 0
- Base de comparação: mediana do alcance dos posts do feed das 4 semanas anteriores (16, 18 e 20/11: 149, 89 e 85) = 89.
- Contradisse: o Chai (nota 81, esperado na média) saiu um dia depois, em 26/11 às 9h57, com alcance 32 (36% da base), 1 salvamento e 0 compartilhamentos: errou (dia e horário trocados, semana da Black Friday). O post de foto única de 26/11 às 18h56 (alcance 29, 1 compartilhamento), provavelmente a Black Friday (nota 81), errou; não houve post do feed em 27/11. O Ghee (nota 89) não saiu: sem status no painel e não aparece no Windsor.
- Confirmou: nada novo. Primeiro salvamento de um post de ensinar (Chai, 1).
- Redes: visualizações do Instagram 692 (eram 1.742, ▼60%); TikTok 239 (eram 336). Com 2 posts em 7 dias, e os 2 no mesmo dia, o alcance caiu: sinal de que a constância (3 posts em dias separados) pesa.
- Horário: 9h57 (32) e 18h56 (29) na semana da Black Friday; ainda em teste (5 posts com resultado, menos de 6). Noite segue à frente (149 e 89 às 19h).
- Site (GA4): o Instagram levou 9 visitas ao site na semana (1 em 23/11, 2 em 24/11, 2 em 26/11, 3 em 27/11, 1 em 28/11) e 0 compras; o TikTok, 0 visitas. Nenhuma visita com a UTM black_friday_2026 (aba ga4_campanhas). Volume pequeno: sinal fraco.
- Testes: stories modelo Ghee x nativo (23 a 26/11) sem dado: o Windsor não trouxe nenhum story e nenhuma anotação da equipe; teste encerrado sem conclusão. Capas variadas: só o Chai saiu com capa canela, fora do dia e do horário; sem comparação.
- tipo_cena: Chai (faixa/cartão canela + prato pronto) 32; foto única (produto sozinho) 29. Sem conclusão.
- O que muda na próxima semana: o Ghee pronto entra na segunda às 19h como teste da capa canela (mesmo horário dos posts de 16 e 18/11, muda só a capa); feed em dias separados (seg, qua, sex); stories: a equipe anota alcance e enquete antes de expirar, porque o Windsor não está trazendo os stories.

### Complemento de 01/12/2026 (programação refeita a pedido do Brayan: "roda tudo")
- Dado novo da semana de 23/11: TikTok Shop pelo Bling, só pedidos atendidos: 34 pedidos e R$ 1.395,42 (ticket R$ 41,04), ▲50% contra 26 pedidos e R$ 928,98 na semana de 16/11; +4 da semana ainda em aberto. Site: o Instagram levou 9 visitas e 0 compras; TikTok 0 (confirmado na planilha).
- O Ghee de 30/11 (teste da capa canela) não aparece no Windsor em 01/12: se não saiu, a conferência de 07/12 marca "não postado" e o teste continua sem dado.
- Semana de 30/11 refeita com as regras novas: Reels no Google Flow na quarta (Tahine, pasta de berinjela, 88); cota de importados no feed de sexta (Hommus Chtoura Garden, 80) e nos stories de quinta (enquete do homus, 78) e sexta (mesa árabe com homus e halawi, 76). Segunda e terça mantidas. Na conferência de 07/12, comparar por `marca` (Delhi x importados) e o Reels contra a base dos carrosséis.
