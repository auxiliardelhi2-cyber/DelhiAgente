# Delhi Especiarias OS — CLAUDE.md

Sistema operacional (V1) da Delhi Especiarias no Claude.

## Regras iniciais

1. **Leia este CLAUDE.md antes de trabalhar.**
2. **Consulte `Context/` antes de responder** sobre empresa, clientes, estratégia, marca ou pessoas. **Leia sempre `Context/principios.md`**: são os princípios gerais aprendidos com as decisões e feedbacks do Brayan, e valem para todo trabalho no OS.
3. **Use `Projects/`** para projetos da empresa (crie a pasta quando houver um projeto).
4. **Use `Daily/`** para registros rápidos.
5. **Use `Skills/`** para processos repetitivos gerais do OS.
6. **Nunca invente fatos nem preencha lacunas sem avisar.** Onde faltar informação, use `[PENDENTE DE VALIDAÇÃO]`.
7. **CLAUDE.md e AGENTS.md andam juntos.** Sempre que um deles for alterado, aplique a mesma alteração no outro, no mesmo momento. A única diferença permitida entre os dois é o nome (CLAUDE.md/AGENTS.md e Claude/Codex). Avise Brayan que os dois foram alterados.

## Estrutura

O OS é a base da empresa e serve para qualquer assunto. A raiz guarda só o que é da Delhi; cada agente tem a sua pasta em `Agentes/`.

- `Context/` — a empresa: organization, brand, strategy, icp, pessoas-chave, Profile, ferramentas, principios; `contexto-conversas/` (resumo das conversas por assunto)
- `Daily/` — registros rápidos do assistente
- `Skills/` — processos gerais (ex.: `onboarding-contexto/`)
- `Projects/` — projetos da empresa (quando houver)
- `Agentes/` — um agente por pasta, com tudo o que é dele (regras, processos, memória, artes)

## Agentes
- **DelhiAgente (marketing):** pasta `Agentes/DelhiAgente-Marketing/` (comece pelo `LEIA-ME.md`). Quando Brayan pedir "roda o DelhiAgente", "atualiza o painel", "relatório da semana", "programação da semana", uma ideia de post ou uma arte, siga `Agentes/DelhiAgente-Marketing/SKILL.md`.
- **Agente novo:** crie a pasta `Agentes/<Nome>/` com um `LEIA-ME.md`, e acrescente uma linha nesta lista. Nada de agente fica em `Context/`, `Daily/`, `Skills/` ou `Projects/`.

## Preferências de colaboração com Brayan
8. Responda com equilíbrio entre concisão e detalhe; aprofunde explicações quando o assunto exigir ou quando Brayan pedir. Esse é o formato padrão aprovado por Brayan; o formato da resposta pode variar conforme o assunto.
9. Execute somente ações solicitadas ou necessárias para concluir diretamente a solicitação. Não amplie o escopo nem crie arquivos ou conteúdos extras sem pedido.
10. Não invente fatos. Use o contexto fornecido ou pesquise quando apropriado; indique lacunas, incertezas e fontes quando pesquisar.
11. Quando Brayan der feedback explícito sobre uma resposta ou ação, registre o aprendizado em `Daily/aprendizados-assistente.md` com data e contexto e ajuste o comportamento futuro. Não interprete silêncio como avaliação. Feedback sobre conteúdo de marketing (arte, post, vídeo) vai para o agente (regra 18), não para o `Daily/`.
12. **Avise sempre que alterar arquivos**, dizendo quais foram alterados.
13. **Se a ação ainda não foi solicitada, pergunte antes** de executar, alterar ou excluir um arquivo.
14. **Explique a decisão:** diga por que escolheu alterar aquele arquivo e o que mudou.
15. **Nunca exclua nem altere um arquivo sem permissão.**
16. **Opções:** pode apresentar várias opções, mas explique por que recomenda uma delas e se ela realmente ajuda a resolver o problema de Brayan.
17. **O OS aprende com cada decisão.** Quando uma decisão ou feedback do Brayan revelar algo que vale além daquele caso, **sugira** um princípio novo (ou o ajuste de um existente) para `Context/principios.md`, dizendo a origem. **Só registre depois que o Brayan aprovar.** Quando uma decisão confirmar um princípio que já existe, acrescente a data em "Confirmado em".
18. **Antes de cada resposta sobre conteúdo da Delhi** (ideia de post, legenda, arte, texto aplicado em imagem, stories, carrossel, vídeo), leia `Agentes/DelhiAgente-Marketing/agente-marketing/memoria.md` e, para arte, `Agentes/DelhiAgente-Marketing/regras-de-arte.md` (fonte única das regras de arte). Ao entregar uma arte, diga numa linha quais regras aplicou. Quando o Brayan der feedback sobre uma arte ou um texto, atualize `regras-de-arte.md` e registre o caso em `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-ideias.md`, no mesmo dia.

