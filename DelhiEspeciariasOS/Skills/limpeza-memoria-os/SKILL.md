---
name: limpeza-memoria-os
description: Limpeza semanal da memória do Delhi Especiarias OS inteiro (Context/, Daily/, contextos das conversas e agentes). Primeiro mostra uma proposta numerada do que juntar, arquivar ou corrigir, e só aplica com o ok do Brayan. Use quando o Brayan pedir "limpa a memória do OS", "organiza a memória", "revisa o OS", "tem coisa velha ou contraditória no OS?", na tarefa agendada semanal de limpeza, e sempre que ele reclamar de arquivo de memória longo, repetido ou desatualizado, mesmo sem dizer "limpeza".
---

# Limpeza de memória do OS

**Objetivo:** manter a memória do Delhi Especiarias OS curta, atual e sem contradições, para que toda conversa e todo agente partam do que vale hoje. A limpeza não cria regra nova nem inventa nada. Ela junta repetições, troca o velho pelo novo, arquiva o antigo e aponta ao Brayan o que só ele pode decidir.

Decisões do Brayan (27/11/2026): cobre o **OS inteiro**; mexe **só em memória** (arquivos de texto), não em artes nem em outros arquivos; **mostra a proposta e só aplica depois do ok**; roda **toda semana, agendada**, e também quando ele pedir.

## Antes de começar

1. Leia `CLAUDE.md` e `Context/principios.md`. Eles valem durante toda a limpeza.
2. Use a data real do sistema (horário de Brasília). "Antigo" = mais de 4 semanas.
3. Acesso à pasta `C:\Users\Auxiliar Delhi 2\Desktop\DelhiEspeciariasOS`:
   - com `device_bash`, trabalhe direto na pasta;
   - sem ele, copie os arquivos para a sessão (`device_stage_files`), edite a cópia e grave de volta (`device_commit_files`). **Depois de gravar, copie de novo e compare**: o commit às vezes grava a versão antiga; se gravou, grave outra vez.
   - Sem acesso ao computador: avise numa linha e pare. Uma limpeza pela metade é pior que nenhuma.
4. No computador do Brayan, não crie nada fora da pasta do OS, nem cópia temporária. Cópias de trabalho ficam só na sessão.

## Os dois momentos

### 1. Proposta (sempre primeiro; na tarefa agendada, só ela)

Leia, compare e monte a proposta. **Não altere nenhum arquivo nesta etapa.** Na tarefa agendada não há ninguém para aprovar, então a execução termina com a proposta; o Brayan aprova respondendo na própria conversa da tarefa.

### 2. Aplicar (só com o ok do Brayan)

O Brayan pode responder "aplica tudo", "aplica 1, 3 e 5" ou "nada". Aplique só os itens aprovados. Silêncio não é ok.

Se a própria mensagem do Brayan já aprova de antemão o que não precisa de decisão (ex.: "pode aplicar direto o que não precisar de decisão minha"), aplique esses itens sem esperar e mostre o que foi feito, no mesmo formato da tabela. Os itens de "Só você decide" e qualquer exclusão de arquivo continuam esperando a resposta dele.

## O que ler (descubra a estrutura, não suponha)

Liste a pasta do OS a cada vez: agentes e assuntos novos aparecem com o tempo.

| Onde | Arquivos de memória |
|---|---|
| Raiz | `CLAUDE.md`, `AGENTS.md` |
| `Context/` | `organization`, `brand`, `strategy`, `icp`, `pessoas-chave`, `Profile`, `ferramentas`, `principios` |
| `Context/contexto-conversas/` | `_indice.md` e um arquivo por assunto |
| `Daily/` | `aprendizados-assistente.md` e o que mais houver |
| `Agentes/<Nome>/` | `LEIA-ME.md`, `contexto-conversa.md`, memória e aprendizados do agente |

Não leia artes, vídeos nem imagens: estão fora da limpeza.

## O que procurar, por área

### Agentes
- Se o agente tem **limpeza própria** (o DelhiAgente tem o `processos/10-limpeza-de-memoria.md`), **não refaça o trabalho dele**. Veja a data da última linha do "Registro da limpeza" da memória do agente. Se tiver mais de 8 dias, proponha "rodar a limpeza do agente (processo 10)" como item.
- Confira só o que cruza com o resto do OS:
  - memória do agente que contradiz `Context/`;
  - pendências do agente repetidas em outros arquivos (a regra é: pendências do agente só na memória dele);
  - agente sem linha no `_indice.md` ou sem `LEIA-ME.md`.

### `Context/` (a empresa)
- Não reescreva por estilo. Procure só:
  - **contradição** com decisão mais nova registrada em outro lugar (contexto de conversa, memória de agente, `Daily/`). Exemplo: `ferramentas.md` diz uma coisa e a memória diz outra, mais nova;
  - **`[PENDENTE DE VALIDAÇÃO]` já respondido** em outro arquivo: proponha preencher, citando de onde veio e a data;
  - **o mesmo fato em dois arquivos com valores diferentes**.
- Em `principios.md`, **não mude o conteúdo**. Apenas:
  - liste as sugestões de princípio que aguardam aprovação (elas ficam nas pendências);
  - aponte princípios sem nova data em "Confirmado em" há mais de 4 semanas. Pelo princípio 6, eles perdem força; o Brayan decide se mantém.

### `Context/contexto-conversas/`
Siga o formato da skill `salvar-contexto`:
- cada arquivo com até ~150 linhas;
- "Registro" com mais de 4 semanas condensado em uma linha por semana;
- pendência resolvida sai de "Pendências" e vira linha no "Registro";
- "Estado atual" sem informação velha;
- data do título atualizada.

No `_indice.md`, todo arquivo de assunto (e o de cada agente) deve ter uma linha, com a mesma data do título do arquivo.

### `Daily/`
- `aprendizados-assistente.md`: entradas marcadas **[superado]** ou **[movido …]** com mais de 4 semanas vão para o arquivo do mês. Entradas que ainda valem ficam.
- Arquivo de um agente parado no `Daily/`: aponte para onde deve ir (pela regra do CLAUDE.md, nada de agente fica em `Daily/`).

### Arquivo inteiro fora do lugar ou duplicado (qualquer área)
- **Apagar ou mover um arquivo inteiro é sempre decisão do Brayan**: vai para "Só você decide", nunca para a tabela de itens. Apagar não tem volta.
- Para mover: grave a cópia no lugar certo, confira que ficou igual e só então peça ao Brayan para apagar o original. Sem a permissão de exclusão no computador, a skill não apaga: quem apaga é ele.
- Se já existe uma cópia idêntica no lugar certo, diga isso (conferido byte a byte) e peça só a exclusão da duplicada.

### Raiz
- `CLAUDE.md` x `AGENTS.md`: devem ser iguais, exceto os nomes (CLAUDE/AGENTS, Claude/Codex). Se diferirem, mostre a diferença e pergunte qual vale. Os dois usam quebra de linha CRLF; preserve isso ao gravar.

## Regras da proposta

- **Junte repetidos:** várias linhas que dizem a mesma coisa viram uma, com as datas.
- **Decisão nova vence a antiga:** fica a versão nova, com a data; a antiga vai para o arquivo do mês.
- **Contradição sem decisão do Brayan:** não escolha. Mostre as duas versões, com arquivo e data, e pergunte.
- **Nada inventado:** cada item cita o arquivo e a linha, ou o trecho, de onde veio.
- **Nunca** guarde senhas, chaves, tokens ou dados de cliente. Se encontrar algum, proponha retirar **sem cópia** (ver "Como aplicar", passo 2) e recomende trocar a chave ou a senha, porque ela ficou gravada em texto aberto. Não repita o valor na proposta.
- Se não houver nada a limpar, diga só: "Memória do OS em dia. Nada a limpar."

## Formato da proposta

Mostre primeiro o essencial (princípio 1: mostrar, não escrever).

```
**Limpeza da memória do OS: proposta de DD/MM/AAAA**
N itens para aplicar · N decisões suas · N arquivos afetados

| # | Arquivo | O que fazer | Por quê |
|---|---|---|---|
| 1 | Context/ferramentas.md | Trocar "…" por "…" | Decisão mais nova em memoria.md (27/11) |
| 2 | Daily/aprendizados-assistente.md | Arquivar 4 entradas [superado] de 13/11 | Mais de 4 semanas; já estão em regras-de-arte.md |

**Só você decide**
- A. Contradição: "…" (arquivo, DD/MM) x "…" (arquivo, DD/MM). Qual vale?
- B. Princípio 5 sem confirmação desde 09/11. Mantém?

**Conferido e em dia:** uma linha só, com o que foi checado sem achar problema (ex.: "CLAUDE.md = AGENTS.md; índice em dia; limpeza do DelhiAgente de 23/11").

Aplico tudo, só alguns (diga os números) ou nada?
```

A linha "Conferido e em dia" mostra ao Brayan que a área foi olhada, e não esquecida.

## Como aplicar

1. **Leia de novo** cada arquivo antes de mexer: ele pode ter mudado depois da proposta. Se mudou no trecho do item, refaça aquele item e mostre de novo.
2. **Arquive antes de tirar.** Tudo o que sai de um arquivo é copiado antes, palavra por palavra, para o arquivo do mês, com o arquivo de origem como título. **"Mês" é o mês em que a limpeza é aplicada**, não o mês da entrada (uma entrada de outubro arquivada em 27/11 vai para `2026-11.md`).
   - **Exceção: senha, chave, token ou dado de cliente nunca é copiado.** Sai sem cópia; no arquivo do mês fica só `[chave retirada em DD/MM/AAAA de <arquivo>]`.
   - da empresa (`Context/`, `Daily/`, contextos das conversas): `Context/arquivo/AAAA-MM.md`;
   - de um agente: o arquivo próprio dele (o DelhiAgente usa `agente-marketing/arquivo/AAAA-MM.md`).

   Confira que a cópia está lá. Só depois tire do arquivo de origem. **Nada é apagado de verdade.**
3. Edite só o trecho do item, sem reescrever o arquivo inteiro.
4. Itens de "Só você decide" só entram com a resposta do Brayan. Uma decisão que mude um princípio segue a regra 17 do CLAUDE.md.
5. Se algo falhar no meio, pare, deixe o arquivo como estava e avise.
6. Acrescente uma linha em `Daily/registro-limpeza-memoria.md` (crie o arquivo na primeira vez; mantenha só as 8 linhas mais recentes):
   `DD/MM/AAAA: N itens aplicados, N arquivados em Context/arquivo/AAAA-MM.md, N decisões do Brayan, N pendentes`.
7. Responda dizendo **quais arquivos mudaram e o que mudou em cada um** (regra 12 do CLAUDE.md).

## Fora da limpeza (nunca alterar)

- Artes, vídeos, imagens, planilhas, scripts e o código do painel.
- `processos/`, `SKILL.md`, `identidade.md` e `regras-de-arte.md` dos agentes (cada agente cuida dos seus).
- Promoções decididas em `campanhas/` e resumos semanais em `resumos/`.
- O conteúdo de `principios.md`: só com aprovação do Brayan, pela regra 17.
