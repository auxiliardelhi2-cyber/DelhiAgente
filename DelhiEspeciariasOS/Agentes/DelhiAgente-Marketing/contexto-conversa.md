# Contexto: delhiagente (atualizado em 30/11/2026)

Sou o Brayan, da Delhi Especiarias (e-commerce de especiarias, naturais e ayurveda em São José dos Campos). Estou construindo o **DelhiAgente**, um agente de marketing que roda no Cowork. Use isto como contexto das conversas sobre o agente.

**Este arquivo não repete o que já está em outro lugar.** Regras e rotinas: `SKILL.md` e `processos/`. O que vale hoje e as pendências: `agente-marketing/memoria.md`. Regras de arte: `regras-de-arte.md`. Promoções: `agente-marketing/campanhas/`.

## Estado atual
- **Pasta no meu PC:** `C:\Users\Auxiliar Delhi 2\Desktop\DelhiEspeciariasOS`. A raiz do OS guarda só a empresa (`Context/`, `Daily/`, `Skills/`); tudo do agente fica em `Agentes/DelhiAgente-Marketing/` (comece pelo `LEIA-ME.md`). `CLAUDE.md` e `AGENTS.md` usam quebra de linha CRLF e andam juntos.
- **Painel:** https://claude.ai/artifact/SmGrnXxVVgLobi7tg7KWuY. Abas "Marketing" (programação, radar, conferência, ideias alternativas, datas) e "Semanal: redes sociais" (resumo, site, TikTok Shop, redes). "Ver ideia completa" abre um pop-up. Coleções `feedback`, `feedback_programacao` e `programacao_status` são só leitura para o agente; um voto por pessoa.
- **Tarefa agendada:** `trig_01QnPDTYuiGMfiVjkQnZbHfF`, segunda a sexta às 9h, no meu computador (DESKTOP-U74KEE7), com aprovação automática.
- **Comando "roda tudo" (só quando eu pedir):** para disparar fora da rotina, atualizar o prompt da tarefa agendada com o pedido no topo, executar com `fire_trigger` e restaurar o prompt (o texto extra do `fire_trigger` é ignorado).
- **Dados:** Instagram e TikTok pelo Windsor.ai (teste até o início de dezembro); TikTok Shop pelo Bling, só pedidos atendidos (Brayan, 30/11); GA4 pela planilha "DelhiAgente" no Google Drive (id `1cEvigl_QHse1T4DBiPfW70oDHmxpPsI-pPPuLawWTEU`, Apps Script às 6h); e-mail pelo Zoho Campaigns.

## Como eu gosto de trabalhar
- Objetividade, nenhuma ação que eu não pedi e aviso de todo arquivo alterado.
- Não alterar o código do painel sem pedido.
- O agente só lê as fontes e nunca publica nada.
- Quem decide é o Natajhi (chefe). O Guilherme cuida do design do site e dos anúncios dos marketplaces; o Google Ads é do Natajhi (Brayan, 27/11).

## Aprendizados das conversas (técnicos)
- O commit de arquivos no meu computador às vezes grava uma versão antiga: conferir depois de gravar e regravar se precisar.
- Quando o computador desconecta, as artes ficam só na conversa: salvar na pasta assim que voltar.
- O site da loja é bloqueado no navegador da nuvem; para ver a página, usar o navegador do app (modo celular, 375 px).
- Conversas antigas podem gravar nos caminhos de antes da reorganização (ex.: `Carrossel/` na raiz): conferir o caminho antes de salvar.

## Pendências
Ficam só em `agente-marketing/memoria.md`.

## Registro
- 12/11 a 15/11: agente criado (radar, semanal, programação), painel, votos, aprendizado do OS (`Context/principios.md`).
- 16/11: GA4 integrado; comando "roda tudo"; painel v30 a v34 (cards do mesmo tamanho, pop-up da ideia completa).
- 17/11: julgamento de ideias (processo 9); limpeza de memória (processo 10); teste de stories da semana de 23/11 preparado; artes da Cúrcuma, do raspador e do Tahine.
- 18/11: GA4 saiu do Windsor (planilha + Apps Script); script do Google Ads escrito; avaliação da página do Ghee (58/100); regra das promessas de saúde; Black Friday registrada.
- 19/11: radar lê os 👍/👎 da programação de terça a sexta; regra 18 do CLAUDE.md; textos mais completos nas artes; OS separado do agente (`Agentes/DelhiAgente-Marketing/`); auditoria e limpeza: regras de arte num só arquivo (`regras-de-arte.md`), pendências só na memória, e-mail virou processo 11, Pré Black Friday registrada em `campanhas/`, exceção de vídeo quando o Brayan pedir.
- 23/11: primeira conferência real da programação (semana de 16/11: 1 acertou, 2 erraram, 1 não postado); programação da semana de 23/11 com o teste de stories e a Black Friday de sexta; primeira limpeza de memória de segunda (nada arquivado).
- 26/11 e 27/11: mídia paga virou função consultiva do agente (`processos/12-midia-paga.md`): recomenda, não executa; quem aprova o investimento é o Natajhi. Registro da conversa em `agente-marketing/conversas/`.
- 30/11: segunda conferência (semana de 23/11: 0 acertou, 2 erraram, Ghee não postado); teste de stories encerrado sem dado; programação da semana de 30/11 com o teste da capa canela no Ghee; segunda limpeza de memória (nada arquivado).
- 30/11 (conversa): Brayan apontou ideias repetidas (ex.: "O que é tahine?"); regra nova: mesmo ângulo só volta depois de 8 semanas e com dado novo, lista "Já publicado" na memória; programação da semana corrigida (quinta e sexta sem pauta).
- 01/12 (conversa): revisão de melhorias do agente. `SKILL.md` passa a ler só o que cada tarefa precisa (memória primeiro); 22 vídeos substituídos (Black Friday v1 a v16, testes do Chai passo a passo) movidos para `Artes/versoes-antigas/`; `.gitignore` na raiz tira essa pasta e os `.mp4` do Git. Depois, a pedido do Brayan: os 14 vídeos da Pré Black Friday foram para a Lixeira do Windows, e 36 versões antigas de imagens (Chai latte, Ghee, Tahine, linha de produtos) foram para `versoes-antigas/`; em `Artes/` fica a versão mais alta de cada tela, e a capa do Ghee mantém também a v3 (decisão de 23/11). Brayan confirmou que a tarefa agendada roda no Cowork (projetos do Claude).
- 01/12 (conversa): contra posts iguais, falta de dado de produto e refações: fichas de produto em `produtos/` (7 produtos, dados do Bling; rótulo e foto-mestre pendentes) e esboço aprovado antes de gerar (`regras-de-arte.md`, seção 0); processos 4 e 7, `SKILL.md`, `LEIA-ME.md` e `memoria.md` atualizados. Variar molde de texto e roteiro fica para depois. Cota semanal para os importados (Royal Family, Kora, Chtoura, Al Barakah, India Oasis, Tierra Laguna e GINZI): 1 dos 3 posts do feed e 2 dos 5 dias de stories; processos 3, 4, 6 e 7, `identidade.md`, `estrategias-marketing.md`, `regras-de-arte.md` e `memoria.md` atualizados; prompt do Cowork precisa ser colado de novo pelo Brayan. Princípio 14 ("Decidir antes de produzir") aprovado pelo Brayan e registrado em `Context/principios.md`. Prompt da tarefa do Cowork atualizado pelo Brayan (leitura por tarefa, fichas e esboço; a edição pela API exige o computador dele). Processo 10 passa a listar, na segunda, os dados de produto confirmados que faltam nas fichas, para o Brayan aprovar (não edita as fichas).
- 01/12 a 03/12 (conversa de mídia paga): margem média de ~17% (Delhi) e ~11% (outros), sem custo por produto; frete pago pelo cliente; verba da Meta de R$ 500 por mês; plano do primeiro teste com o Ghee Delhi (Sudeste + Sul após leitura de 90 dias do site, 35+, 2 artes, R$ 35 por dia por 14 dias) no processo 12; regra de arte de anúncio (`regras-de-arte.md`, seção 8); Ghee Delhi é só o tradicional 500g (DEL13 do Bling não é Delhi); princípio 15 ("O especialista opina") aprovado.
