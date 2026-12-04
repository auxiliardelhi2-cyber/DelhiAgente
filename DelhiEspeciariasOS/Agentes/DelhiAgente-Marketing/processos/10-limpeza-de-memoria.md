# Processo 10: Limpeza de memória (segunda-feira)

Mantém a memória do agente curta, atual e sem contradições. **Roda toda segunda, por último**, depois do radar, do semanal e da programação (incluindo a conferência e a "Síntese" do processo 9). **Aplica sozinha**, sem pedir aprovação, e mostra o que mudou. Decisão do Brayan em 17/11/2026.

Também roda quando o Brayan pedir numa conversa ("limpa a memória", "atualiza a memória").

## Regra de ouro: consolidar, nunca perder

- **Nada é apagado de verdade.** Toda entrada que sai de um arquivo de aprendizados é **copiada antes** para `Agentes/DelhiAgente-Marketing/agente-marketing/arquivo/AAAA-MM.md` (o mês da entrada), sem mudar uma palavra.
- Só depois de gravar o arquivo do mês e conferir que a cópia está lá, reescreva o arquivo de origem sem essas entradas.
- Se algo falhar no meio, pare, deixe os arquivos como estavam e registre a falha.

## O que entra na limpeza

| Arquivo | O que fazer |
|---|---|
| `Agentes/DelhiAgente-Marketing/agente-marketing/memoria.md` | **Reescrever** com o que vale hoje (ver abaixo). |
| `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-radar.md` | Manter o cabeçalho e as entradas das **últimas 4 semanas**; as mais antigas vão para o arquivo do mês. |
| `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-programacao.md` | Igual: cabeçalho, modelo e últimas 4 semanas. Entradas de **testes ainda em andamento** ficam, mesmo antigas. |
| `Agentes/DelhiAgente-Marketing/agente-marketing/aprendizados-ideias.md` | Cabeçalho, a **última "Síntese"** e as entradas das últimas 4 semanas. Entradas com "Resultado: pendente" ficam até terem resultado. |
| `Agentes/DelhiAgente-Marketing/contexto-conversa.md` | Manter curto: corrigir o "Estado atual" que ficou velho, sem repetir o que está no SKILL, nos processos ou na memória; pendências só na memória; condensar o "Registro" com mais de 4 semanas em uma linha por semana. Atualizar a data no título e no `_indice.md`. |
| `Agentes/DelhiAgente-Marketing/regras-de-arte.md` | Se um aprendizado de arte novo (nos aprendizados) ainda não estiver lá, acrescentar ou trocar a regra, com a data. É a fonte única das regras de arte: não as copie para a memória. |

**Fora da limpeza** (só o Brayan altera): `Context/principios.md`, `CLAUDE.md`, `AGENTS.md`, `identidade.md`, `SKILL.md`, os processos, `brand.md`, `estrategias-marketing.md` e o código do painel. Os resumos semanais em `resumos/` não são mexidos: o agente só lê o mais recente.

## Como montar a `memoria.md`

Leia os três arquivos de aprendizados, o contexto do delhiagente e o resumo semanal mais recente. Escreva **no máximo ~120 linhas**, nestas seções: Ideias: o que vale · Ideias: o que evitar · Já publicado · Notas e julgamento (com o placar do processo 9) · Dados e horários · Campanhas · Testes em andamento · Pendências (lista única do agente, por responsável) · Registro da limpeza. Regras de arte não entram na memória (ficam em `regras-de-arte.md`).

**Já publicado** (Brayan, 30/11/2026): uma linha por post das **últimas 8 semanas** (feed e stories): data, canal, produto e ângulo, e se a publicação foi confirmada (Windsor, status "postado" ou Brayan). Toda segunda, acrescente os posts da semana conferida e tire os com mais de 8 semanas. O radar e a programação conferem esta lista antes de dar nota.

Para cada item:

1. **Juntar repetidos:** vários aprendizados que dizem a mesma coisa viram **uma regra**, com as datas.
2. **Decisão nova vence a antiga:** se o Brayan mudou algo, fica só a versão nova, com a data. A antiga sai da memória (continua no histórico).
3. **Contradição sem decisão do Brayan:** não escolha sozinho. Escreva as duas versões em "Pendências" como "Contradição: … (DD/MM) x … (DD/MM). Brayan decide." e avise na resposta.
4. **Força de cada item:** **[confirmado]** (2 semanas ou mais, ou decisão do Brayan), **[sinal]** (visto uma vez), **[não confirmado]** (sem evidência nova há 4 semanas). Um item **[não confirmado]** por mais 4 semanas sai da memória (fica no histórico).
5. **Pendência resolvida** sai de "Pendências" e vira uma linha no "Registro da limpeza".
6. Use frases curtas, com a data entre parênteses e quem decidiu quando for o Brayan. Não invente nada: tudo vem dos arquivos lidos.
7. Nunca guarde dados de cliente, senhas ou chaves.

## Registro e resposta

- Acrescente uma linha em "Registro da limpeza" da `memoria.md`: `DD/MM/AAAA: N regras juntadas, N itens atualizados, N removidos, N entradas arquivadas em arquivo/AAAA-MM.md, N contradições para o Brayan`. Mantenha só as 8 linhas mais recentes desse registro.
- Na resposta da segunda ao Brayan, uma linha: "Memória: …" com esse resumo e as contradições, se houver.

## Fichas de produto: conferir, não editar (Brayan, 01/12/2026)

As fichas em `Agentes/DelhiAgente-Marketing/produtos/` são a base do que vai para a arte e **só mudam com o ok do Brayan**: a limpeza não as altera.

1. Ao ler os aprendizados e o contexto, procure **dados de produto confirmados** (pelo Brayan, pelo rótulo ou por laudo) que ainda não estão na ficha do produto, ou que contradizem a ficha. Exemplos: atributo conferido no rótulo, texto do rótulo copiado, peso, ingrediente, "não dizer" novo, ângulo publicado do produto.
2. Liste cada um na resposta da segunda, numa linha: `Fichas: <produto>: <dado> (fonte, DD/MM) → entrar em "<seção da ficha>"`. Se não houver nada, não escreva a linha.
3. O Brayan aprova numa conversa, e a ficha é atualizada nessa conversa. Item não aprovado volta na lista da segunda seguinte.
