# ARQUIVO HISTÓRICO — CONTINUIDADE DA PR #369

> Este arquivo preserva o histórico detalhado da antiga documentação de continuidade da branch de integração. Não é mais a fonte de verdade e não deve receber novas atualizações.
>
> **Fonte oficial atual:** [CONTINUIDADE-CHATGPT.md](../../CONTINUIDADE-CHATGPT.md) na raiz do repositório. Toda nova etapa deve ser registrada somente no arquivo da raiz.
>
> O conteúdo histórico abaixo foi preservado integralmente para consulta, inclusive os registros de implementação, testes e decisões da PR #369.

---

# Continuidade do desenvolvimento — Super Tudo

> Documento de passagem de contexto para qualquer nova conversa do ChatGPT.
> **Regra principal:** antes de alterar código, leia este arquivo, confira o estado real do GitHub e atualize este documento ao concluir cada bloco de trabalho.

## Fonte de verdade

- Repositório: `AFSKY001/super-tudo`
- Branch de trabalho atual: `integration/mainline-ui-notes-20261203`
- Pull request principal em andamento: [#369 — identidade visual, Notas e Rotina](https://github.com/AFSKY001/super-tudo/pull/369)
- Branch de produção: `main`
- **Não fazer merge, deploy em produção, migrations ou alterações de dados reais sem aprovação explícita do usuário.**
- Nunca considerar uma alteração salva só porque foi escrita no chat ou no ambiente temporário: ela precisa estar commitada e enviada ao GitHub.

## Estado confirmado na última atualização

- PR #369: aberta, em rascunho (draft), base `main`, branch `integration/mainline-ui-notes-20261203`.
- Último HEAD de implementação verificado antes deste registro: `b10690b140292a257b01db3a54b5ccb65a2f676b`.
- A PR contém 18 arquivos alterados; conferir totais atuais na API do GitHub, pois novos commits foram adicionados.
- A PR integra identidade visual/tokens claro-escuro/tipografia/design system, refinamentos de Avaliação, mural/editor de Notas, ícones de linha, atribuições individuais da Rotina, versão/cache do Service Worker e auditoria visual.
- A PR declara não alterar autenticação, banco, migrations ou secrets.
- Preview isolado conhecido: https://super-tudo-pr369.josealissondos.workers.dev
- Workflows do HEAD `ec1356c06a5f72a71fcf8ab3e37e00fb6342906e` passaram: compatibilidade Node.js 22/24, auditoria de dependências, remediação de dependências, validação de login/sessão, Windows e preparação da distribuição. A validação visual e funcional manual em Android/Chrome continua pendente.
- Não foi feito merge da PR #369 para `main`.

> O HEAD acima é o ponto de referência no momento da criação deste documento. Sempre consultar o HEAD atual antes de continuar; ele pode ter avançado.

## Registro de continuidade — 04/12/2026, após abertura do novo chat

- Lido `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md`, auditoria visual e contratos do Painel.
- Confirmado que a correção de sobreposição dos cartões internos foi aceita pelo usuário; isso encerra somente esse defeito, não o redesign completo.
- A Home já possui composição operacional com progresso de Rotina, alertas semânticos, indicadores, setores, gráficos, temperaturas, ranking e breakpoints responsivos. Não reconstruir esses módulos.
- Implementação nova commitada: o anel SVG de progresso diário agora tem `role="img"` e rótulo acessível dinâmico com a porcentagem atual para leitores de tela.
- Teste de regressão ampliado em `scripts/check-dashboard.mjs` para exigir o rótulo acessível do anel.
- Commits da etapa: `8b953eb20c31ce0a63ea4c6b755664dba6767b1c` (Home) e `47044591dfcb4e681f9ea9c2e56ee93a8d0d21a7` (teste).
- O workflow para o último commit ainda não retornou execuções na consulta feita; não declarar CI aprovado até verificar novamente.
- Validação visual manual em Android/Chrome ainda pendente; a prévia é `https://super-tudo-pr369.josealissondos.workers.dev`.
- Referências consultadas: Apple HIG recomenda hierarquia por importância, alinhamento, agrupamento e tipografia legível; princípios do Duolingo defendem feedback/hábitos de longo prazo sem depender de excesso de notificações. Adaptar esses princípios sem copiar padrões de jogo nem introduzir pressão, sequências obrigatórias ou rankings punitivos.

## Próximo trabalho — blocos grandes

1. **Painel + identidade visual + Avaliação** (issues #350 e #371)
   - Confirmar redesign real, hierarquia visual, cartões, indicadores e responsividade.
   - Aproveitar dados/componentes existentes; evitar sobreposição de implementações.
   - Remover pictogramas/emoji usados como ícones funcionais e padronizar ícones de linha/SVG.
   - Preservar cálculos, gráficos, permissões e fluxos existentes.

2. **Rotina + cadastro + permissões + sincronização** (issue #370)
   - Validar atribuir/remover modelo, salvar, atualizar a página e entrar como funcionário: atribuições removidas não podem reaparecer.
   - Validar atividades individuais, encarregado/subordinados, visão Master/Admin, expansão compacta por pessoa e painel de detalhes no celular.
   - Verificar isolamento de ocorrências por funcionário, permissões, fila offline e atualização entre usuários.
   - Não reconstruir o motor já coberto por testes sem evidência de necessidade.

3. **Notas + editor + offline** (issue #358 e validação #184)
   - Validar mural compacto, título/edição em Android, toolbar, paleta, checklist/desenho, filtros, FAB e navegação.
   - Testar criar, editar, salvar, fechar, reabrir, falha inicial, offline/retorno e sincronização entre usuários/dispositivos.
   - Corrigir regressões sem duplicar recursos já implementados.

4. **Motor de sincronização e estabilidade** (issue #351)
   - Tratar quota cheia, SecurityError, JSON inválido, falhas de persistência, fila, reconexão, troca de usuário e duas abas concorrentes.
   - Não apagar filas ou dados automaticamente em falha; não sobrescrever estado mais recente.
   - Resolver concorrência com testes reproduzíveis.

5. **Setores/subsetores** (issue #349)
   - Tri-state, seleção em cascata, persistência após editar/atualizar e cálculos sem duplicidade.
   - Manter para depois dos blocos prioritários, salvo dependência técnica.

6. **Calendário, notificações e navegação**
   - Validar o calendário semanal/mensal já existente; não reconstruir do zero.
   - Verificar indicadores por dia, navegação, detalhes e criação de atividade.
   - Preservar animação discreta de sincronização e feedback do sino; corrigir navegação inferior.

7. **Auditoria final e publicação**
   - Revisar regressões, acessibilidade, responsividade, dependências, build e testes.
   - Separar claramente: implementado, testado automaticamente, validado manualmente, aprovado pelo usuário e publicado.
   - Só integrar/publicar após aprovação explícita do usuário.

## Fora do escopo por decisão do usuário

- Estoque: não fazer agora.
- Proteção contra senhas vazadas: adiada.
- White Label: adiado.
- Renomear o projeto: não fazer; manter “Super Tudo”.
- Protótipo de armazenamento durável da PR #212: não integrar sem decisão arquitetural.
- Revisão de token de relatórios (#359): tratar separadamente, sem expor secrets.
- Não executar migrations nem alterar dados reais sem autorização.

## Preferências permanentes do usuário

- Responder em português brasileiro.
- Agrupar tarefas relacionadas em blocos grandes para acelerar, sem sacrificar segurança.
- Fazer pesquisa de referências visuais e aproveitar o código existente.
- Visual profissional, coerente com identidade azul/violeta, sem aparência genérica de IA.
- Evitar gambiarra, código redundante, camadas desnecessárias e implementações duplicadas.
- Não trocar um módulo por outro sem verificar o que deixará de funcionar.
- Fornecer link de preview quando houver um preview funcional.
- Não parar para pedir decisões pequenas; pedir somente quando houver risco, ambiguidade relevante ou decisão de produto/arquitetura.
- Não fazer merge em `main`, deploy em produção, migrations ou mudanças em dados reais sem aprovação explícita.

## Protocolo obrigatório ao iniciar qualquer chat novo

1. Abrir este arquivo na branch ativa e ler também as instruções do repositório (`AGENTS.md`, quando existir).
2. Consultar GitHub: branch/HEAD atual, PRs abertas, issues abertas, comentários recentes, workflows e diffs. Não confiar cegamente nos números deste documento.
3. Comparar o estado real do código com as tarefas acima; marcar o que já foi concluído e o que continua pendente para não repetir trabalho.
4. Retomar do primeiro bloco prioritário ainda pendente, na branch de trabalho apropriada — nunca presumir que `main` é a branch de edição.
5. Antes de encerrar uma etapa ou conversa:
   - salvar alterações em commits pequenos e coerentes na branch de trabalho;
   - enviar os commits ao GitHub;
   - atualizar este documento com o que foi feito, testes e resultados, links, HEAD atual e próximo passo;
   - atualizar a issue/PR relacionada com evidências relevantes.
6. Se não for possível fazer commit/push, declarar explicitamente quais alterações ficaram apenas no ambiente temporário e não afirmar que estão salvas.
7. Nunca marcar como concluído algo que só foi planejado, nem confundir CI verde com validação manual.

## Referências de produto para próximas iterações

- Apple Human Interface Guidelines — [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) e [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles): priorizar conteúdo, alinhamento, agrupamento, simplicidade, feedback claro e legibilidade.
- Duolingo — [Product principles](https://blog.duolingo.com/product-principles/): considerar motivação e retorno sustentável, evitando excesso de notificações. No Super Tudo, progresso e reconhecimento devem respeitar escalas, folgas e metas flexíveis; não criar pressão ou sequência obrigatória.

## Modelo de registro por etapa

- Data:
- Bloco:
- Arquivos/módulos:
- Alterações efetivamente commitadas:
- Commit/HEAD:
- Testes executados e resultado:
- Validação manual (dispositivo/navegador):
- Preview:
- Pendências/bloqueios:
- Próxima ação:


## Registro de continuidade — 04/12/2026, correção de sintaxe do painel

- Investigados os workflows do HEAD anterior: o check de UI identificou erro de sintaxe no terceiro script inline de `index.html`, linha 267, coluna 3220; isso bloqueava os testes Node 22/24, remediação de dependências, validação de login e preparação de distribuição.
- Causa isolada na expressão da função `ring` (anel de progresso): chamada encadeada de concatenação malformada. A função foi reescrita de forma legível, mantendo SVG circular, progresso percentual e rótulo acessível dinâmico.
- Commit gravado na branch de trabalho: `8e9658b29f6e0118f15a12efdfbbd4db98be47dc` — `Fix dashboard progress ring JavaScript syntax`.
- Verificação local de sintaxe: os 103 scripts inline do `index.html` passaram com `new Function`; isso não substitui o parser Acorn e a suíte completa do CI.
- Workflows do push e da PR foram iniciados para o novo HEAD e estavam `in_progress` na última consulta. Não declarar CI verde até consultar os resultados finais.
- Não houve merge, deploy em produção, migration nem alteração de dados reais.
- Próxima ação: acompanhar todos os workflows do commit; corrigir falhas adicionais com causa comprovada, rodar novamente os checks, atualizar PR/issue e só então retomar o bloco visual.


## Registro de continuidade — 04/12/2026, CI verde após correção do anel

- Correção final da função `ring` aplicada na declaração correta do painel; o fluxo `watchCloudAuth` e a variável `restoring` foram preservados. Commit: `9385116bd4abd26855c863f8eeb0eed982eeae8a`.
- O teste do painel foi ajustado para validar o SVG legível e o rótulo acessível dinâmico, sem depender da antiga forma escapada/obfuscada. Commit: `ec1356c06a5f72a71fcf8ab3e37e00fb6342906e`.
- Validação final no CI para HEAD `ec1356c06a5f72a71fcf8ab3e37e00fb6342906e`: os seis workflows da PR passaram, incluindo Node 22 e 24, auditoria e remediação de dependências, login/sessão, Windows e preparação de distribuição.
- Os testes de sincronização passaram no HEAD corrigido; as falhas vistas no commit intermediário eram consequência de uma versão temporária incorreta do HTML, que foi substituída pela versão original recuperada e corrigida com limites de script verificados.
- PR #369 permanece aberta e draft; nenhuma alteração foi mesclada em `main`, e não houve deploy em produção ou migrations.
- Próximo passo: revisar o preview gerado pelo workflow e avançar na auditoria visual/funcional do Painel, Avaliação, Rotina e Notas, sem reconstruir módulos já implementados.

## Registro de continuidade — 04/12/2026, retomada visual e conferência da Rotina

- Releitura do documento, AGENTS.md, design system, contratos do Painel e estado real da PR #369.
- Confirmado HEAD inicial da retomada: 679b4531c1f99ddf1e316a02ccd3f46531fe901e; PR #369 segue aberta, draft e sem merge. Os seis workflows associados a esse HEAD estavam completed / success.
- Conferido o seletor de modelos de Rotina: o formulário chama pExtra(_0x34c024) dentro de rPes() para perfis com acesso total; scripts/check-routine.mjs verifica explicitamente essa chamada no HTML e os controles de adicionar/remover. O achado antigo da issue #370 dizendo que não havia chamada ficou desatualizado; o texto da própria issue foi corrigido para retirar esse falso bloqueador e manter os testes práticos pendentes. A validação funcional real de atribuir/remover/recarregar e permissões continua pendente.
- Evolução visual aplicada em index.html: novo token compartilhado --ui-dashboard-card-surface, com degradê interno azul-violeta de baixa intensidade, calculado a partir dos tokens existentes para acompanhar os temas claro e escuro. Os cartões operacionais comuns passam a reutilizá-lo; o cartão de progresso mantém seu degradê azul-marinho de destaque e alertas preservam suas superfícies semânticas.
- Contrato de regressão adicionado em scripts/check-dashboard.mjs, protegendo o token e a distinção entre cartões padrão, progresso e alertas.
- Design system atualizado para documentar o degradê interno como padrão consistente dos cartões operacionais, sem tornar o gradiente profundo dominante em todas as superfícies.
- Commits desta etapa: 225ea6a4420f45d0697cf8acded10389e876f74e (Home), 872fa7867f3a972299b95041afe48d5d530a5fd1 (teste) e e0624b55eb05b3b733a82123f2e75fdc371e6c7f (design system).
- HEAD atual no momento deste registro: e0624b55eb05b3b733a82123f2e75fdc371e6c7f. Os workflows desse novo HEAD ainda precisam ser consultados; não declarar CI aprovado antes do resultado.
- Prévia isolada conhecida: https://super-tudo-pr369.josealissondos.workers.dev. Ainda não houve inspeção visual utilizável em navegador Android/Chrome; o efeito foi implementado e coberto por contrato automatizado, mas aguarda validação visual do usuário.
- Nenhum merge, deploy em produção, migration, alteração de dados reais ou secrets.
- Próxima ação: corrigir o registro desatualizado da issue #370; acompanhar os workflows do HEAD novo; depois continuar a auditoria do Painel/identidade e dos módulos pendentes sem reconstruir componentes existentes.

## Verificação final da etapa do degradê — 04/12/2026

- A suíte do CI no commit de código/teste 390122a05ef0267daf6778f9fc7bdf5014aafae3 concluiu com sucesso: Windows, segurança de dependências, auditoria, login/sessão e compatibilidade Node.js. A preparação da distribuição associada a esse commit foi cancelada após avanço da branch.
- A preparação da distribuição para o HEAD documental c508d53468bb2eff7c25ab4ce5f7b3335084391e concluiu com sucesso no evento push.
- Issue #370 atualizada: o achado de ausência da chamada pExtra foi marcado como superado com evidência do renderer rPes() e do contrato scripts/check-routine.mjs. Testes reais de atribuição, remoção, recarga, permissões e sincronização continuam abertos.
- Comentário da PR #369 atualizado com os commits, escopo visual, resultados do CI e ressalva de que não houve inspeção visual Android/Chrome.
- PR #369 permanece aberta, draft e sem merge. O preview isolado conhecido permanece https://super-tudo-pr369.josealissondos.workers.dev; confirmar a versão servida visualmente antes de aprovar.
- Não houve merge, deploy em produção, migrations, alteração de dados reais ou secrets.

- HEAD atual após esta atualização documental: a62d4aa63bb0435d3663f86a0b119a47f3bc8660. Nenhum workflow foi disparado para este commit documental; a validação do código/teste e a preparação da distribuição estão registradas nos commits anteriores acima.

## Auditoria cruzada — Avaliação, Notas e identidade (#350/#358/#371) — 04/12/2026

- Issue #350 recebeu uma auditoria complementar: avaliacao.html é formulário público independente, já usa tipografia nativa, foco visível, tema escuro com superfícies #111827/#1B2637, azul #8AB4F8 e violeta #A99BFF, movimento reduzido e zero caracteres pictográficos. Não há ícones funcionais emoji para substituir nesse arquivo.
- notes.js tem quatro símbolos ✓, todos em mensagens textuais de estado (salvo/compartilhamento), não ícones de ação; preservá-los evita retirar feedback textual útil.
- O campo .nt-title já tem appearance/-webkit-appearance, fundo transparente, placeholder e foco definidos; a regra .nt-editor .nt-title faz refinamento posterior. Não adicionar CSS redundante sem reproduzir o problema no Chrome/Android. Validação visual mobile permanece pendente.
- Atualizei a issue #350 com esses achados e reafirmei que identidade visual continua aberta: comparar Home, Avaliação e editor de Notas no preview real; preservar a logo e a semântica de estados, sem fazer substituições isoladas de cor.
- Não houve mudança de código nesta auditoria complementar, pois os arquivos avaliados já atendem aos critérios estáticos encontrados e a lacuna restante exige inspeção visual real para evitar CSS redundante/regressões.

## Correção preventiva da Rotina — IDs de checklist obsoletos — 04/12/2026

- Identificado caso-limite em que `ckModels` podia conter IDs de checklist já ausentes de `CK`. `pExtra()` renderizava apenas chips existentes, mas ainda criava inputs ocultos para todos os IDs antigos; além disso, a rotina de sincronização considerava esses IDs como selecionados e podia deixar uma atribuição antiga ativa.
- Corrigido `routine.js`: `syncEmployeeProfileRoutineAssignments()` agora filtra IDs selecionados contra o catálogo atual antes de criar/encerrar atribuições.
- Corrigido `index.html`: `pExtra()` normaliza os IDs antes de renderizar chips e inputs ocultos, de modo que um checklist removido não reaparece como selecionado.
- Atualizado `scripts/check-routine.mjs`: cenário de remoção agora inclui `missing-checklist` e exige encerramento da atribuição removida; adicionada verificação de que o formulário não renderiza IDs obsoletos.
- Commits de código/teste: f80aaf08e9a6e1db887da1886018f4c51e826bf6, d03e944576a4eb99555e2039545e9f2c812dd32a e 6821fded3d99a7768bdc8e333d385f4be8ccfc12.
- Issue #370 atualizada com a causa, a correção e a ressalva de que os testes práticos de sincronização/permissões continuam pendentes.
- CI da PR ainda não apareceu para o último commit na primeira consulta; workflow de preparação da distribuição por push estava em andamento. Não declarar aprovação até concluir.
- Nenhuma migration, alteração de dados reais, limpeza de fila ou publicação em produção.

## Resultado do CI e preview — correção de IDs obsoletos — 04/12/2026

- Workflow `Prepare deployment distribution` (run 47358720375) para o commit de código/teste `6821fded3d99a7768bdc8e333d385f4be8ccfc12` concluiu com sucesso.
- Passaram: instalação/lockfile, sync, hierarquia de setores, progresso, Home, navegação, sons, padrões globais de UI, notificações/Realtime, Rotina, Service Worker, pickers, receitas, Notas, importações, versão, build protegido, validação de configuração, auditoria de vulnerabilidades e verificação da distribuição.
- A etapa `Deploy isolated test preview` concluiu com sucesso; o deploy protegido para Cloudflare Workers de produção ficou `skipped`. Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev.
- Comentário da PR #369 atualizado com a correção de IDs obsoletos, auditoria Avaliação/Notas e resultado do workflow.
- HEAD atual da branch no momento do registro: 44c132265b4ecfb99c2bb35d2f31231d88e3bd19; PR #369 segue aberta, draft e sem merge. O commit de continuidade é documental e não exige nova execução dos testes de código.
- Ainda pendem os testes reais de usuário/permissão, offline/troca de sessão e validação visual Android/Chrome. Nenhuma migration, alteração de dados reais ou deploy de produção.

## Cobertura adicional de persistência — SecurityError de escrita — 04/12/2026

- `scripts/test-sync-persistence.mjs` recebeu um cenário de `SecurityError` durante `localStorage.setItem`, reutilizando o harness runtime de `syncPersist()` com nome de erro configurável.
- O cenário exige retorno `false`, pausa de sincronização, invalidação da baseline, preservação byte-a-byte da fila durável anterior e bloqueio de novas tentativas de escrita na sessão.
- Commit: `a35e4fd02a6c427ee9fdf3e2eb755d3f8a070f41`. O CI ainda não havia publicado runs para este commit na consulta inicial; não declarar teste executado até o workflow concluir.
- A issue #351 foi atualizada com o novo cenário e a lacuna de duas abas: a inspeção estática não encontrou listener `storage` nem `BroadcastChannel`. `localStorage` não oferece compare-and-swap atômico; não adicionar merge de fila concorrente improvisado, pois isso poderia perder alterações. Coordenação cross-tab requer teste de navegador real e decisão arquitetural (por exemplo, mecanismo de lock suportado/estratégia transacional) antes de implementar.
- Testes Node isolados de quota/JSON/segurança/rollback não equivalem a teste em Android/Chrome; esses passos permanecem abertos. Nenhum dado real ou produção foi alterado.

## Resultado da validação — SecurityError de escrita — 04/12/2026

- A execução `Prepare deployment distribution` run 47359353108 foi concluída com `success` após reexecução do job cancelado por avanço da branch.
- O log confirma `npm run check:sync` concluído sem falhas, incluindo o cenário novo `PASS - SecurityError ao gravar preserva a fila anterior e pausa sync sem novas tentativas`, além dos testes existentes de quota, JSON corrompido, leitura negada, recuperação, isolamento por usuário e rollback de Rotina.
- Todos os demais contratos do build passaram; o build protegido foi gerado e validado; auditoria de dependências encontrou 0 vulnerabilidades; prévia isolada foi publicada novamente em https://super-tudo-pr369.josealissondos.workers.dev.
- O deploy de produção permaneceu `skipped`. Artefatos de distribuição e da prévia visual de hierarquia de setores foram enviados aos artefatos do workflow. Nenhuma alteração de dados reais ou secrets.
- Run: https://github.com/AFSKY001/super-tudo/actions/runs/47359353108. PR #369 permanece aberta, draft e sem merge.


## Auditoria da sincronização da Rotina — 04/12/2026

- Revisado o fluxo `enterApp()` → `startCloudSync()` → `pullCloudTeamRun()` → `syncQueueChanges()` → `syncFlushRun()`, junto com `complete()` e `undoComplete()`. A baseline inicial do pull é capturada sincronicamente antes de a tela ficar interativa; a hipótese de toque antes do início do pull não foi confirmada.
- Projeto Supabase `super-tudo-teste` consultado somente para leitura: migrations até `20261203101120` aparecem aplicadas. Conferidas no repositório as regras de vínculo executor/líder, `r:rot`, janela da atribuição e imutabilidade do histórico. Nenhuma permissão foi ampliada.
- Logs mostram chamadas HTTP ao `sync_push` com resposta de transporte 200 no preview, mas não expõem o resultado interno por operação. A consulta de `postgres_logs` para erros da Rotina não retornou linhas; 200 não prova `status=applied` no payload da RPC.
- Não foi consultado conteúdo individual de registros nem alterado dado, schema, migration ou configuração Supabase. Não há evidência suficiente para mexer em RLS/triggers. A reprodução controlada precisa capturar o resultado JSON do `sync_push` de um encarregado de teste e comparar a ocorrência antes/depois do refresh.
- Issue #351 recebeu esta auditoria. Permanecem pendentes: teste real de refresh, concorrência entre abas e validação Android/Chrome.


## Reforço do contrato visual do Painel — 04/12/2026

- O CI do HEAD anterior confirmou que o JavaScript inline da Home passa pela transformação/análise do Terser e pela validação do build protegido; portanto, não havia erro de sintaxe reproduzível na branch atual.
- Ampliado `scripts/check-dashboard.mjs` para proteger também a montagem do cabeçalho editorial da Home: contêiner próprio do Painel, título acessível, texto contextual, ícone de calendário e data local formatada pelo navegador.
- O teste evita regressão em uma parte visual que já existe no preview, sem alterar dados, lógica operacional, permissões ou layout.
- Commit: `9b1aeb6f6d58b9becdd123d97c5a1a4266fc3a94`. Aguardando o workflow disparado por este commit antes de declarar validação.
- PR #369 segue draft, sem merge; `main` e produção permanecem intocadas.


### Resultado da validação do contrato do cabeçalho — 04/12/2026

- O contrato novo passou no workflow completo da PR para o commit de código/teste `9b1aeb6f6d58b9becdd123d97c5a1a4266fc3a94`.
- `Prepare deployment distribution` run 47372772537: sucesso; contrato do Painel, build protegido, configuração de deploy e prévia isolada passaram. Deploy do Worker oficial ficou `skipped`.
- Compatibilidade Node.js 22/24 (run 47372772516): sucesso. Verificação Windows/dependências (run 47372772450): sucesso. Auditoria de dependências e validação de login/sessão também passaram.
- Prévia isolada atualizada: https://super-tudo-pr369.josealissondos.workers.dev. O commit documental atual da branch é `0ec7fcb505a7f17401a7b34ed82c572bc5974b38`; ele não altera código.
- O erro de sintaxe mencionado em conversa anterior não se reproduz no código da branch: o build protegido analisa/minifica os scripts inline e valida o JavaScript gerado; as execuções atuais passaram.
- PR #369 continua aberta e draft, sem merge. `main` e produção permanecem intactas.


## Contrato de resposta por operação em sync_push — 04/12/2026

- Auditoria de `syncFlushRun()` confirmou que o cliente recebe a resposta individual da RPC `sync_push`, remove da fila somente quando o resultado é `applied` (ou duplicata aplicada/criação equivalente) e, nos demais estados, mantém a operação com `status` e registra motivo/revisão no mapa de conflitos.
- O contrato `scripts/check-sync-contract.mjs` agora protege: normalização do retorno por operação; remoção somente após confirmação aplicada; preservação de status/motivo; e retenção da operação rejeitada para revisão, sem descarte silencioso.
- A primeira execução desse teste novo detectou um erro no próprio harness (uso de `assert` sem import). Corrigido antes da validação final; nenhum código funcional do app ou permissão foi alterado por essa etapa.
- Commit final do teste: `2fabdc94fde035e8da0fb1e87d61b353ee3d4cc9`.
- CI do commit: `Prepare deployment distribution` run 47373817786 — sucesso; contrato de sync, demais contratos, build protegido e preview isolado passaram. Deploy de produção ficou `skipped`.
- Node.js 22/24 run 47373817945 — sucesso; Windows/dependências run 47373818037 — sucesso; auditoria de dependências e login/sessão — sucesso.
- Prévia isolada: https://super-tudo-pr369.josealissondos.workers.dev.
- Esta cobertura confirma o tratamento do retorno no cliente, mas não identifica ainda o resultado real da ocorrência do encarregado. O refresh reportado exige reprodução com conta de teste e captura do status por operação; não há evidência para alterar RLS/triggers ou ampliar permissões. Testes Android/Chrome e concorrência entre duas abas continuam pendentes.
- PR #369 segue draft, sem merge; `main` e produção permanecem intocadas.


## Inventário pictográfico por arquivo — auditoria adicional 04/12/2026

Varredura da branch `integration/mainline-ui-notes-20261203` com Unicode `Extended_Pictographic` e segmentação de grafemas (não confundir pontos de código com ícones visíveis):

| Arquivo | Pontos de código pictográficos | Grafemas pictográficos | Observação |
|---|---:|---:|---|
| `index.html` | 248 | 245 | Inclui ©/✖, catálogo e metadados de modelos, textos, menus e mapa de conversão emoji→SVG; o número bruto não representa ícones exibidos em tela |
| `routine.js` | 1 | 1 | 🥖 em metadado de ficha de receita |
| `notification-sounds.js` | 1 | 1 | Símbolo de sino em conteúdo de interface de notificações |
| `notes.js` | 0 | 0 | Os quatro ✓ de mensagens de estado observados anteriormente não são pictográficos |
| `pickers.js` | 0 | 0 | Sem pictogramas |
| `avaliacao.html` | 0 | 0 | Sem pictogramas |
| `sw.js` | 0 | 0 | Sem pictogramas |
| `sector-hierarchy-preview.html` | 4 | 4 | Protótipo isolado, não carregado pela aplicação |

- A medição anterior de 283 em `main` e a medição atual de 248 em `index.html` são de commits/branches diferentes; não comparar como se fosse uma redução causada por uma única alteração.
- A estimativa antiga de 313 não corresponde ao número bruto encontrado na branch atual. O valor de 248 inclui símbolos e duplicações no helper de conversão, e não equivale a 248 ícones funcionais renderizados.
- A conversão compartilhada `enhEmojiIcons()` mapeia prefixos pictográficos de controles/cartões para SVGs de linha e evita áreas de texto editável/Notas. Os contratos de `scripts/check-ui-standards.mjs` verificam o helper, o observer e áreas de conteúdo protegido.
- Próxima etapa da identidade: classificar os casos restantes por função (metadado, conteúdo, fallback de ícone, texto/status, símbolo legal) antes de remover qualquer caractere. Não fazer substituição em massa nem remover emojis inseridos pelo usuário.
- A paleta atual continua documentada como azul-violeta com vermelho semântico; a auditoria do logo e a proposta visual comparativa ainda são necessárias para fechar #350. Nenhuma mudança de cor foi feita nesta etapa.


## Ajuste final do ícone de notificações — 04/12/2026

- A varredura identificou um sino pictográfico ainda usado como ícone funcional no cabeçalho do painel “Sons e notificações”, em `notification-sounds.js`.
- Substituído por SVG de linha com traço `currentColor`, mantendo o título, o botão Fechar, as preferências locais, horários silenciosos, categorias e reprodução de áudio sem alteração funcional.
- `scripts/check-notification-sounds.mjs` agora exige o SVG no cabeçalho e zero caracteres `Extended_Pictographic` no módulo, evitando regressão.
- Commits: `065ccc08c5a664fa2c4f1bbc5262641a2970bd16` (módulo), `f6350303c6f52f2f3c0b95a880ad303ec09db3ab` (teste inicial), `b388d7054cc2e0deac3162fa02fdf7ae59ab16f9` (regex final correto).
- CI para o HEAD `b388d7054cc2e0deac3162fa02fdf7ae59ab16f9`: contratos de sync, setores, progresso, Home, navegação, notificações/sons, padrões globais de UI, Rotina, Service Worker, pickers, receitas, Notas, importações e versão passaram; build protegido e verificação da distribuição passaram; preview isolado publicado com sucesso. Deploy de produção ficou `skipped`.
- Execuções complementares: auditoria de dependências, remediação, login/sessão, Node.js e Windows concluíram com sucesso.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev. Run principal: https://github.com/AFSKY001/super-tudo/actions/runs/47374755303.
- A medição pictográfica foi registrada na seção anterior. Não foi feita substituição em massa: símbolos em conteúdo, metadados e fallback precisam de classificação antes de qualquer remoção. Nenhuma mudança de paleta, dados, permissões ou produção.


## Cobertura adicional de calendário e recorrência — 04/12/2026

- Criado `scripts/check-routine-calendar.mjs` como suíte focada nos cálculos puros já existentes em `routine.js`; não altera o comportamento da aplicação nem grava ocorrências.
- Cobertura inclui datas inválidas e bissextas, virada de ano, grade mensal contínua de 42 dias, navegação em fim de mês, recorrência diária/semanal/mensal/datas explícitas, limites inclusivos e contagem de ocorrências.
- Incluído também contrato de progresso obrigatório: dispensas e atividades opcionais não podem inflar o total.
- A suíte foi adicionada ao comando `check:routine`, portanto passa a fazer parte do build protegido/CI sem workflow paralelo.
- Alteração limitada a teste e script de validação; nenhuma migration, permissão, dado real ou tela foi alterada.
- Resultado do CI será registrado após o workflow do novo HEAD concluir.


### Resultado do CI — calendário e recorrência — 04/12/2026

- O build protegido do commit que adicionou a suíte concluiu com sucesso: run [47375776069](https://github.com/AFSKY001/super-tudo/actions/runs/47375776069).
- O workflow validou check:routine (incluindo o novo check-routine-calendar.mjs), demais contratos, build protegido, distribuição e publicação da prévia isolada.
- O deploy de produção permaneceu skipped.
- Node.js 22/24: run [47375782503](https://github.com/AFSKY001/super-tudo/actions/runs/47375782503) — sucesso.
- Auditoria de dependências: run [47375782467](https://github.com/AFSKY001/super-tudo/actions/runs/47375782467) — sucesso.
- Validação de login/sessão: run [47375782449](https://github.com/AFSKY001/super-tudo/actions/runs/47375782449) — sucesso.
- Remediação de dependências no Windows ainda estava em execução no momento deste registro; não declarar essa verificação concluída até consultar o resultado.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev.
- Nenhuma migration, permissão, dado real ou produção foi alterada.


- Resultado final da verificação Windows/dependências: run [47375782510](https://github.com/AFSKY001/super-tudo/actions/runs/47375782510) — sucesso. Assim, todas as execuções complementares listadas acima terminaram com sucesso.
- Último commit documental deste registro: bc5ace34b2027be7ff284868fb5f7c570bcab7d3; o HEAD da branch deve ser consultado novamente antes do próximo bloco.


## Reconciliação da referência visual — 04/12/2026

- A auditoria visual antiga ainda descrevia uma proposta vermelha (#B42332 / #EA7881), enquanto o design system e o código atual da branch usam azul-violeta. Essa divergência documental poderia provocar novas trocas isoladas de paleta.
- Conferidos index.html e docs/UI-DESIGN-SYSTEM.md: a fonte de verdade atual é azul #315FCB no claro / #8AB4F8 no escuro, violeta #6B5CE7 / #A99BFF; vermelho fica semântico para erro/destrutivo. O degradê discreto interno dos cartões operacionais está coberto pelo contrato scripts/check-dashboard.mjs.
- Atualizado docs/UI-VISUAL-AUDIT-2026-12.md para marcar a proposta vermelha como superada, fixar a paleta atual e registrar como aplicar hierarquia, agrupamento, divulgação progressiva e elevação tonal sem copiar literalmente Apple/Material.
- Referências consultadas: Apple HIG Layout (https://developer.apple.com/design/human-interface-guidelines/layout), Apple Design Principles (https://developer.apple.com/design/human-interface-guidelines/design-principles) e Material Design 3 (https://developer.android.com/develop/ui/compose/designsystems/material3).
- Isso resolve a contradição na documentação, não fecha a aprovação visual: ainda falta comparação prática Home/Avaliação/Notas em preview desktop e Android/Chrome.


## Correção de estado — identidade e redesign real — 04/12/2026

- Revisão cruzada das issues #350, #371 e #358: o azul-violeta é a implementação atual e o usuário aprovou o degradê interno dos cartões como referência, mas a identidade definitiva não está aprovada. A #350 ainda exige auditar a logo vermelha e apresentar uma paleta derivada da marca com uso moderado; a #371 exige mudança perceptível de composição, não apenas cor; a #358 exige validação visual do mural/editor.
- Corrigida a seção final de docs/UI-VISUAL-AUDIT-2026-12.md: removida a afirmação incorreta de que a paleta azul-violeta já é a decisão definitiva e explicitado o que está implementado, o que é preferência registrada e o que depende de aprovação.
- A auditoria registra a composição atual real da Home: grid de 12 colunas no desktop, widgets reordenáveis, progresso 4/12, alertas 8/12, métricas compactas, setores/gráficos e regras mobile. Esses refinamentos existentes não serão confundidos com o redesign completo.
- Próximo bloco visual: proposta comparativa de Home, Avaliação e Notas, com a logo como referência, preservando dados, ordem personalizada, ações, permissões e armazenamento. Não alterar paleta nem publicar sem aprovação.
- Nenhum código funcional, dado, migration ou permissão foi alterado neste ajuste documental.


- Inspecionado o arquivo real `logo.webp` da branch: visualmente é predominantemente vermelho, com branco e detalhes amarelos. Ainda não foi feita amostragem instrumental de pixels; nenhum HEX foi declarado como cor oficial. A comparação de paleta deve separar vermelho de marca de vermelho semântico e avaliar como preservar o degradê azul-violeta apreciado pelo usuário sem criar identidades concorrentes.


## Teste de renderização segura do mural de Notas — 04/12/2026

- Acrescentado teste de execução isolada para o renderizador real `noteCard()` em `scripts/check-notes.mjs`, sem DOM, rede ou banco reais.
- Cenários: título contendo marcação HTML potencialmente perigosa deve sair escapado; prévia de conteúdo formatado deve virar texto simples; autor/data devem continuar presentes; menu deve expor rótulos acessíveis coerentes com nota fixada/desafixada; lixeira deve oferecer Restaurar e Excluir definitivamente em vez de ações de nota ativa.
- O primeiro CI apontou uma expectativa incorreta do novo teste: a nota de fixture estava marcada como fixada, portanto a ação correta era “Desafixar”, não “Fixar”. A asserção foi corrigida e passou a verificar ambos os estados.
- O teste final passou: contrato do Bloco de Notas com 106 verificações, incluindo fallback de inicialização em runtime isolado. Run principal [47378059584](https://github.com/AFSKY001/super-tudo/actions/runs/47378059584) — sucesso.
- Workflows complementares: Node.js [47378073452](https://github.com/AFSKY001/super-tudo/actions/runs/47378073452), Windows [47378073415](https://github.com/AFSKY001/super-tudo/actions/runs/47378073415), auditoria de dependências [47378073456](https://github.com/AFSKY001/super-tudo/actions/runs/47378073456), remediação [47378073401](https://github.com/AFSKY001/super-tudo/actions/runs/47378073401) e login/sessão [47378073406](https://github.com/AFSKY001/super-tudo/actions/runs/47378073406) — todos sucesso.
- O teste é de renderização/escape e rótulos, não substitui teste manual Android/Chrome, nem altera comportamento funcional, dados, permissões ou armazenamento.
- Commit do teste: `c397374e4c820afe8708948879ca17bdc63d7e79`. Preview isolado atualizado pelo run 47378073531; produção permaneceu protegida.


### CI final da documentação de identidade e Notas — 04/12/2026

- Commit documental: 01ef24ee4807590844426768e63f381de57c9c64.
- Build protegido + publicação da prévia isolada: [run 47378345171](https://github.com/AFSKY001/super-tudo/actions/runs/47378345171) — sucesso.
- Contrato do Bloco de Notas: 106 verificações, incluindo renderização segura de noteCard(); passou no run 47378059584 e novamente no build 47378345171.
- Node.js 22/24: [run 47378345882](https://github.com/AFSKY001/super-tudo/actions/runs/47378345882) — sucesso.
- Windows: [run 47378345208](https://github.com/AFSKY001/super-tudo/actions/runs/47378345208) — sucesso.
- Auditoria de dependências: [run 47378345206](https://github.com/AFSKY001/super-tudo/actions/runs/47378345206) — sucesso.
- Remediação de dependências: [run 47378345352](https://github.com/AFSKY001/super-tudo/actions/runs/47378345352) — sucesso.
- Login/restauração de sessão: [run 47378345180](https://github.com/AFSKY001/super-tudo/actions/runs/47378345180) — sucesso.
- O deploy protegido de produção permaneceu skipped; somente a prévia isolada foi atualizada.
- A PR #369 continua aberta e draft, sem merge. A comparação com main permanece sem commits pendentes de main na branch (behind 0).
- Próxima etapa: redesign comparativo real Home/Avaliação/Notas e teste manual Android/Chrome; para Rotina/sync, reprodução controlada com conta de teste continua necessária. Nenhum dado real ou permissão foi alterado.


## Identidade visual compartilhada entre menus e submenus — 04/12/2026

- Confirmado no renderer central `R0()` que as rotas autenticadas são apresentadas dentro do mesmo `.page-shell`, `.page-heading` e `.page-content`; a hierarquia de títulos e os controles globais já são compartilhados.
- Evoluído o token de superfície para `--ui-card-surface`, como alias da composição azul-violeta suave já aprovada como referência visual pelo usuário.
- Cartões principais dos menus e submenus passam a usar o mesmo degradê interno discreto. Cartões aninhados continuam neutros (`--sf`), e widgets de progresso, alertas e estados semânticos mantêm seus tratamentos específicos.
- A alteração é centralizada no seletor global existente; não duplica CSS em cada tela e não altera renderizadores, ações, dados ou permissões.
- Acrescentado contrato em `scripts/check-ui-standards.mjs` para proteger a aplicação do padrão global e a hierarquia de superfícies.
- Versão do artefato atualizada de 3.75.47 para 3.75.48, incluindo compatibilidade de sessão anterior, histórico, módulos cache-busted e Service Worker.
- PR #369 permanece draft; sem merge e sem deploy de produção. A validação automatizada deste novo HEAD será registrada após a conclusão dos workflows.


### Extensão do padrão às superfícies próprias da Rotina — 04/12/2026

- Além dos cartões globais `.c`, os componentes próprios da Rotina também foram alinhados ao token `--ui-card-surface`: acordeões de atividades, métricas e pessoas do histórico, calendário e prévias de atividades.
- Blocos internos de detalhes, dias do calendário, avisos de foto e estados de conclusão/pendência mantêm suas superfícies e cores semânticas próprias.
- `scripts/check-routine.mjs` agora verifica esses cinco componentes para evitar divergência visual futura.
- Nenhuma lógica de ocorrência, recorrência, marcação, atribuição, permissão, foto ou sincronização foi alterada.


### Validação da expansão visual global — 04/12/2026

- Commit de código/testes validado: `1112b89fbdfa6d3f1c2bb6d2728f44c18f4eb460` (versão 3.75.48).
- O contrato global de UI passou, incluindo a aplicação de `--ui-card-surface` aos cartões principais de menus/submenus e a preservação de superfícies internas neutras.
- O contrato da Rotina passou com a verificação dos cinco componentes próprios alinhados ao token global: acordeão de atividades, métricas e pessoas do histórico, calendário e prévias de atividades.
- Build protegido e distribuição concluídos com sucesso; preview isolado atualizado: https://super-tudo-pr369.josealissondos.workers.dev. Artefato de distribuição protegido gerado.
- Node.js 22/24, auditoria de dependências, remediação de dependências, Windows e login/restauração de sessão concluíram com sucesso. Execuções: build [47380685970](https://github.com/AFSKY001/super-tudo/actions/runs/47380685970), Node [47380686141](https://github.com/AFSKY001/super-tudo/actions/runs/47380686141), Windows [47380686044](https://github.com/AFSKY001/super-tudo/actions/runs/47380686044), auditoria [47380686006](https://github.com/AFSKY001/super-tudo/actions/runs/47380686006), remediação [47380685991](https://github.com/AFSKY001/super-tudo/actions/runs/47380685991) e login [47380685974](https://github.com/AFSKY001/super-tudo/actions/runs/47380685974).
- Nenhuma regra de negócio, navegação, permissão, armazenamento, autenticação, sincronização ou dado real foi alterado. PR #369 segue draft, sem merge ou deploy de produção.


## Cantos concêntricos e bordas discretas — 04/12/2026

- Pesquisa confirmou a regra de cantos concêntricos em documentação oficial da Apple (SwiftUI `ConcentricRectangle` e WWDC25) e no design system Pajamas da GitLab; a geometria de cantos também está definida na especificação CSS do W3C.
- Adotada fórmula operacional: `raio interno = max(0, raio externo − padding − espessura da borda)`, considerando o recuo efetivo entre as superfícies. No cartão global atual: raio 16px, padding 16px, borda 1px, raio interno calculado igual a 0px.
- Cartões principais agora usam `--ui-card-border`, cor derivada do token de tema `--bd` com 42% de opacidade efetiva via `color-mix()`; divisórias usam `--ui-card-divider` com intensidade menor. Não foi usado contorno hexadecimal sólido diretamente.
- Cartões internos globais continuam sem contorno próprio e agora derivam o raio do token `--ui-card-inner-radius`. Cartões próprios da Rotina recebem borda sutil e, quando realmente aninhados em um cartão global, seguem o mesmo raio interno calculado.
- Alto contraste preserva limite visível com `CanvasText`; foco, seleção e estados semânticos não foram suavizados.
- Contratos automatizados adicionados/atualizados em `scripts/check-ui-standards.mjs` e `scripts/check-routine.mjs`.
- Versão atualizada para 3.75.49; sem alteração de dados, autenticação, permissões, navegação, atribuições ou sincronização.


### Validação da regra de cantos e bordas — 04/12/2026

- Build protegido e preview isolado concluídos com sucesso na execução [47381487809](https://github.com/AFSKY001/super-tudo/actions/runs/47381487809); os passos de validação global de UI, contrato de Rotina e build protegido passaram.
- Compatibilidade Node.js 22/24, auditoria de dependências, remediação da árvore de dependências e contrato de login/restauração de sessão concluíram com sucesso nas execuções [47381487812](https://github.com/AFSKY001/super-tudo/actions/runs/47381487812), [47381487833](https://github.com/AFSKY001/super-tudo/actions/runs/47381487833), [47381487775](https://github.com/AFSKY001/super-tudo/actions/runs/47381487775) e [47381487869](https://github.com/AFSKY001/super-tudo/actions/runs/47381487869).
- A verificação de dependências no Windows ainda estava em andamento ao registrar esta nota ([47381487871](https://github.com/AFSKY001/super-tudo/actions/runs/47381487871)); sem falhas reportadas até aqui.
- O preview isolado usa a URL de PR #369: https://super-tudo-pr369.josealissondos.workers.dev. O PR continua draft e não foi integrado à main nem publicado em produção.


### Bordas discretas nos módulos Avaliação e Notas — 04/12/2026

- Formulário público de Avaliação: tokens de borda agora derivam da cor de texto do tema claro/escuro com transparência; divisórias ficam ainda mais suaves. Erro e sucesso preservam semântica própria com borda translúcida derivada da respectiva cor de estado.
- Bloco de Notas: controles e superfícies auxiliares reutilizam `--ui-card-border`; separadores do mural reutilizam `--ui-card-divider`. Cores de post-it, texto, marca-texto e desenho escolhidas pelo usuário permanecem intactas.
- Testes do contrato global ampliados para proteger os tokens da Avaliação e o uso dos tokens compartilhados em Notas.
- Versão 3.75.50; sem mudanças no conteúdo das notas, dados, salvamento, compartilhamento, lixeira, permissões ou sincronização.


### Correção de precedência do contrato global de cartões — 04/12/2026

- A auditoria em cascata encontrou uma regra posterior que podia substituir a borda e a superfície compartilhadas nos cartões .c. A regra efetiva foi corrigida para usar --ui-card-border e --ui-card-surface, e excluir explicitamente cartões .c aninhados da regra de cartão principal.
- O teste de UI agora valida o seletor efetivo e a superfície compartilhada, evitando falso positivo por mera existência dos tokens.
- Widgets da Home e cabeçalho editorial também usam a borda translúcida global; acento lateral da marca e alertas semânticos permanecem específicos.


### Revisão de precedência em telas estreitas e cartões de menu — 04/12/2026

- A regra mobile foi ajustada para excluir explicitamente cartões internos da redução geral de raio; o raio concêntrico calculado não pode ser substituído pelo raio padrão de 14px em telas estreitas.
- Tiles de menus, data contextual da Home e cartões de alerta usam a mesma borda translúcida do sistema. Acentos de seleção/estado continuam independentes.


### CI final — bordas e cantos consistentes em Avaliação, Notas e cartões globais — 04/12/2026

- Versão validada: 3.75.50; HEAD de código/testes: `18d745cffb4ec90b2555dc0177c25ef61e21a5de`.
- Contrato global de UI passou, verificando a regra efetiva em cascata, o uso da borda translúcida, superfície compartilhada, exclusão de cartões aninhados e raio interno também em telas estreitas.
- Contrato de Notas passou após atualizar a asserção do rodapé para o token global de borda. A falha inicial era somente uma expectativa de teste desatualizada, não uma falha funcional do editor.
- Contrato da Rotina passou; build protegido e prévia isolada foram concluídos.
- Workflows concluídos com sucesso: build/preview [47383810228](https://github.com/AFSKY001/super-tudo/actions/runs/47383810228), Node.js 22/24 [47383810231](https://github.com/AFSKY001/super-tudo/actions/runs/47383810231), Windows [47383810330](https://github.com/AFSKY001/super-tudo/actions/runs/47383810330), auditoria [47383810253](https://github.com/AFSKY001/super-tudo/actions/runs/47383810253), remediação [47383810337](https://github.com/AFSKY001/super-tudo/actions/runs/47383810337) e login/sessão [47383812426](https://github.com/AFSKY001/super-tudo/actions/runs/47383812426).
- Prévia isolada atualizada: https://super-tudo-pr369.josealissondos.workers.dev.
- PR #369 continua draft; main e produção não foram alteradas. Próxima tarefa de redesign continua sendo a composição real da Home, alinhamento de Avaliação/Notas e comparação visual antes/depois da issue #371.


## Retomada e verificação do HEAD — 04/12/2026, 14:21 (BRT)

- Releitura de `docs/CONTINUIDADE-CHATGPT.md` e `AGENTS.md`; confirmadas as regras de padrão global, preservação de contratos, sem migrations/dados reais e sem merge/deploy de produção sem aprovação.
- Consultado o estado real da PR #369: aberta, draft, base `main`, branch `integration/mainline-ui-notes-20261203`, HEAD `36caf48a58bfa6505065cbbf327d5deac2cf1240`, 21 arquivos alterados; a base da PR permanece atualizada e mergeável.
- Os seis workflows do HEAD atual concluíram com sucesso: distribuição protegida/preview (47384107290), login/sessão (47384106893), Node.js 22/24 (47384106690), Windows (47384106660), auditoria de dependências (47384106670) e remediação (47384106636).
- Confirmado `package.json` em 3.75.50 e que o build protegido inclui os contratos de Home, UI global, Rotina, calendário, Notas, sync, navegação e Service Worker.
- Revalidadas as pendências abertas #350, #358, #370, #371, #184 e #351. Não repetir os ajustes de cartões, bordas translúcidas, cantos concêntricos e superfícies globais já cobertos pelos contratos.
- Inspecionada a composição atual da Home no código: cabeçalho contextual, progresso, alertas, indicadores, setores, séries e ranking já existem. A issue #371 continua correta ao exigir redesign perceptível de hierarquia/composição e comparativo visual Home/Avaliação/Notas; o CSS atual não deve ser rotulado como redesign concluído.
- Inspecionada a marca real `logo.webp`: vermelho predominante, branco e detalhes amarelos. Não fixar HEX oficial sem amostragem instrumental; manter vermelho de marca separado do vermelho semântico destrutivo e não substituir a logo.
- A PR continua sem merge; nenhum deploy de produção, migration, alteração de dados reais, permissão ou secret foi realizado.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev. A validação visual manual em Android/Chrome e a aprovação do usuário continuam pendentes; CI verde não substitui essa etapa.
- Próximo bloco de implementação: desenvolver a proposta estrutural de Home e harmonização de Avaliação/Notas na branch de preview, preservando os dados, widgets configuráveis, navegação, ações e estados existentes; comparar visualmente antes/depois antes de solicitar aprovação.


### Validação do registro de retomada — 04/12/2026

- O commit documental `210f3952b601cd871984bfa22e88695ed4d51e0f` foi validado pelo workflow `Prepare deployment distribution` [run 47386771534](https://github.com/AFSKY001/super-tudo/actions/runs/47386771534) — sucesso.
- O workflow executou o build protegido, os contratos do projeto e atualizou a prévia isolada; deploy de produção não foi solicitado.
- A validação visual manual em Android/Chrome e a aprovação do usuário continuam pendentes, conforme a issue #371.


### Auditoria adicional de Notas e critérios de aceite — 04/12/2026

- Reabertas as issues #350, #358, #371 e #184 e conferidos os arquivos reais `index.html`, `notes.js`, `avaliacao.html`, `scripts/check-dashboard.mjs` e `docs/UI-DESIGN-SYSTEM.md` na branch atual.
- Confirmado que o mural já usa `.nt-list` em linhas compactas, prévia de uma linha, autor/data e menu de ações com rótulos. A cor escolhida para cada nota permanece apenas como acento lateral; não alterar as cores persistidas.
- Confirmado que o editor já possui um único campo `#nt-title` com `appearance:none`, fundo transparente, placeholder/foco e refinamento específico `.nt-editor .nt-title`. Não acrescentar uma terceira regra concorrente: a questão restante é observar o comportamento efetivo no Chrome/Android.
- O contrato de Notas atual contempla escaping e renderizador real; a CI anterior registrou 106 verificações aprovadas. Ainda não há evidência de execução prática em navegador Android, offline ou sincronização entre dispositivos.
- A Home mantém dados reais, widgets reordenáveis e composição atual em grid; os critérios da #371 continuam exigindo comparativo visual real e mudança perceptível de composição. A auditoria estática não autoriza declarar o redesign aceito.
- Não foi feita alteração funcional nesta passada porque o próximo critério restante é observação no navegador real (Android/Chrome), que não pode ser substituída por CSS adicional ou por CI. Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev.
- PR #369 permanece draft, sem merge; `main`, produção, banco, permissões e dados reais permanecem intocados.


## Verificação de continuidade — 04/12/2026, CI da PR #369

- Conferido o HEAD real da PR #369: `0b5bb413e8a7355d67d51a27f0eccacac6ba70bc`, branch `integration/mainline-ui-notes-20261203`, base `main`, PR aberta em draft, 21 arquivos alterados e sem merge.
- Workflows do HEAD concluídos com sucesso nos eventos `push` e `pull_request`: preparação da distribuição, compatibilidade Node.js, auditoria e remediação de dependências, validação de login/sessão e Windows. Total: seis verificações da PR e uma preparação de distribuição no push.
- Reconfirmado que a issue de Rotina já contém a correção preventiva para IDs de checklist inexistentes, com testes automatizados para encerrar atribuições inválidas sem apagar histórico nem atribuições manuais. A auditoria do código confirma o filtro dos IDs no cadastro e na sincronização.
- Revisada a conclusão de atividades: o fluxo faz snapshot anterior, salva antes de atualizar a interface, restaura o estado se a persistência falhar e preserva o arquivo remoto quando a conclusão é desfeita. Isso é evidência estática; não comprova RPC aplicada, permissões reais ou sincronização entre sessões.
- Pendências que continuam abertas: teste real em Android/Chrome para atribuir/remover/recarregar Rotina; confirmar resultado por operação da RPC `sync_push`; troca de usuário, duas abas e concorrência; quota/falhas reais do navegador; validação visual Home/Avaliação/Notas.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Nenhum dado real foi alterado; nenhuma migration, permissão, secret, merge ou publicação em produção foi executada.
- Próxima etapa: avançar apenas com correções sustentadas por reprodução/teste; não improvisar coordenação entre abas usando `localStorage` nem declarar sincronização concluída com base apenas em HTTP 200.


## Auditoria de filas de sincronização e isolamento — 04/12/2026

- O commit `e91bf401798c52d4d6f23532c6749c155cd69aa5` concluiu com sucesso os seis workflows da PR #369 (incluindo Windows, Node.js, segurança de dependências, login/sessão e distribuição protegida) e a preparação da distribuição no evento push.
- A inspeção de `scripts/test-sync-persistence.mjs` confirma testes isolados para quota cheia, SecurityError de leitura/gravação, JSON/estrutura corrompidos, recuperação após recarga, rejeição de fila com proprietário divergente e isolamento de filas entre usuários diferentes.
- A identidade da fila usa a chave `st_cloud_sync_v1:<org_id>:<user_id>`; o teste confirma que duas identidades distintas não compartilham operações.
- A revisão também confirmou que o flush interrompe ao detectar mudança de identidade/geração e que operações rejeitadas pelo servidor permanecem registradas para revisão, em vez de serem removidas silenciosamente.
- Lacuna importante: os testes atuais não simulam duas abas simultâneas do mesmo usuário, eventos `storage`, concorrência de edição entre abas ou atualização do painel de gestão a partir de outra sessão real. Não adicionar `BroadcastChannel` ou listeners especulativos sem desenhar e testar o protocolo de concorrência; isso pode duplicar envios ou sobrescrever dados.
- A issue #370 permanece aberta. O código cobre vários contratos estáticos e testes VM, mas a validação prática com contas distintas, Android/Chrome, troca de sessão e RPC real ainda é necessária. Nenhuma fila real foi limpa e nenhum dado/permissão de produção foi alterado.


## Retomada — confirmação da CI do HEAD 3232af2 (04/12/2026)

- PR #369 permanece aberta em draft, base `main`; HEAD verificado: `3232af22b599030f4249ea6bff38d5939e3c974f`.
- Os seis workflows do evento `pull_request` concluíram com sucesso: auditoria de dependências, login/restauração de sessão, remediação de dependências, compatibilidade Node.js, validação Windows e preparação da distribuição. O workflow `push` de preparação da distribuição também concluiu com sucesso.
- Reconfirmada a atualização da issue #184 com o filtro preventivo de IDs de checklist inexistentes; isso não deve ser refeito.
- Reconfirmada a lacuna de concorrência: os testes atuais isolam filas por organização/usuário e cobrem falhas de persistência, mas não simulam duas abas do mesmo usuário editando simultaneamente. Não alterar sincronização, banco, RLS ou permissões sem teste específico e aprovação quando envolver produção.
- A issue #371 continua exigindo proposta visual perceptível e comparação real Home/Avaliação/Notas. O documento de design define os padrões compartilhados, mas não substitui screenshots/validação em navegador.
- Preview: https://super-tudo-pr369.josealissondos.workers.dev
- Nenhum merge, deploy de produção ou alteração de dados reais executado.


## Auditoria da composição da Home — 04/12/2026

- Inspecionado o `index.html` da branch de validação (blob `9dba1c7e2d78ba67ba79591c9eaf678ecb8f382b`). A Home já tem uma composição específica em CSS: grade de 12 colunas, widget de progresso em destaque escuro, área de alertas, atalhos de Checklist/Notas e blocos de indicadores; em telas estreitas, a grade muda para duas colunas e preserva os atalhos compactos.
- Existe também uma introdução editorial `.dashboard-intro` com título, descrição e data, mas ela usa superfície neutra e borda lateral violeta. Isso confirma que a proposta não deve ser redesenhada por cima sem conferir o HTML gerado e os dados efetivamente renderizados.
- A auditoria encontrou sobreposição histórica no CSS: regras-base de `.dashboard-home` aparecem em mais de um bloco, o widget geral tem múltiplas definições e há estilos específicos repetidos em camadas posteriores. Não é seguro apagar regras apenas por contagem textual, pois parte delas pode estar em media queries ou ser refinamento intencional da cascata.
- Decisão técnica: não adicionar mais um bloco CSS ao final nem reescrever o painel sem rastrear a ordem completa da cascata e o markup produzido pelos renderizadores. A próxima correção visual deve consolidar os seletores existentes, não empilhar outra camada, e precisa comparar desktop/mobile e tema claro/escuro no preview.
- Padrões mantidos: superfícies principais com degradê azul-violeta sutil; cartões internos neutros e raios concêntricos; bordas derivadas com transparência; cores de estado semânticas; navegação e dados intocados.
- Nenhuma alteração funcional ou visual foi aplicada nesta auditoria. Nenhum dado real, permissão, migration, produção ou `main` foi alterado.
- Preview isolado para validação: https://super-tudo-pr369.josealissondos.workers.dev


## Registro de continuidade — 04/12/2026, primeira consolidação da cascata CSS

- Retomada na branch `integration/mainline-ui-notes-20261203`, PR #369 aberta/draft e sem merge.
- Removida de `index.html` a seção redundante `Acabamento visual dos componentes — etapa isolada` (aprox. 1,5 KB). Ela reaplicava bordas, sombras, foco, transições e raios mobile sobre cartões/campos/botões já governados pelo sistema visual global v5, criando uma segunda linguagem e exceções de 520px.
- Mantidos os contratos de dimensões e cartões porque são usados por outros módulos e por testes explícitos; também foram mantidos os refinamentos exclusivos da Home, Notas, Rotina, navegação e janelas. Não foi feita remoção por contagem de seletores.
- Adicionado teste de regressão em `scripts/check-ui-standards.mjs` para impedir que a camada isolada volte.
- Ainda não foi alegado teste visual ou CI aprovado. Próximo passo: executar os checks da PR, revisar eventuais falhas e continuar consolidando somente regras comprovadamente substituídas pelo padrão v5.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev. Nenhum merge, deploy em produção, migration ou alteração de dados reais.


### Ajuste do contrato do teste do Painel — 04/12/2026

- A primeira execução de CI após remover a camada isolada mostrou que `scripts/check-dashboard.mjs` ainda usava o comentário dessa camada como delimitador para inspecionar o CSS da Home. A falha era do limite textual do teste, não uma falha de estilo/execução do Painel.
- Atualizado o delimitador para o próximo contrato real e preservado o escopo de inspeção dos estilos da Home e da introdução editorial.
- A suíte UI já havia passado no mesmo HEAD; o teste do Painel e os builds serão reexecutados no novo commit. Não declarar a validação completa antes dos resultados.


## Consolidação dos tokens de dimensões — 04/12/2026

- O contrato global de dimensões agora é a fonte única para alturas de botões (42px), chips (36px) e campos (44px); as regras-base do sistema visual v5 consomem os mesmos tokens em vez de repetir valores literais.
- O contrato de campos inclui textarea e exclui explicitamente checkbox, radio e range, evitando impor altura de campo de texto a controles nativos compactos/deslizantes. Os estilos específicos desses controles permanecem preservados.
- Testes de regressão verificam a reutilização dos tokens pelo v5 e a exclusão dos tipos de input que têm dimensões próprias.
- Não foram alterados tokens, seletores ou regras de cartões nesta etapa: o contrato de cartões tem responsabilidades distintas (cartão principal, cartão aninhado, Home e páginas) e exige rastreamento completo de cascata antes de qualquer consolidação.
- Nenhuma alteração de JavaScript, dados, permissões, autenticação, sincronização, migrations ou produção. PR #369 permanece draft e sem merge.


## Consolidação do contrato de cartões — 04/12/2026

- Removida a segunda declaração global redundante do seletor de cartões principais, que reaplicava padding, raio, margem, borda, superfície e sombra no fim da folha.
- A regra canônica existente foi mantida no bloco de superfícies e agora consome explicitamente `--ui-card-padding`, `--ui-card-margin`, `--ui-card-shadow` e `--ui-card-background`. O cartão aninhado consome `--ui-card-nested-padding`.
- Preservados no bloco canônico os estilos de `details`, cartões internos neutros, hover, borda translúcida, raio interno calculado, exceções do Dashboard e modo forced-colors. A regra mobile de até 420px continua reduzindo somente cartões principais, sem atingir cartões aninhados.
- O teste global agora exige exatamente uma declaração do seletor principal e valida o uso dos tokens na regra efetiva, evitando que uma segunda camada concorrente volte a ser adicionada.
- Nenhuma alteração de markup, JavaScript, dados, permissões, autenticação, sincronização ou publicação. PR #369 permanece draft e sem merge.


### Ajuste da asserção responsiva do contrato de cartões — 04/12/2026

- A primeira versão do novo teste contou também o seletor repetido dentro do breakpoint de até 420px. Essa segunda ocorrência é intencional e altera somente padding e raio dos cartões principais para densidade mobile; não reaplica borda, superfície, margem ou sombra.
- Corrigida a asserção para aceitar exatamente duas ocorrências: uma regra canônica completa e uma exceção responsiva compacta. A regra interna continua excluída da redução mobile.
- A validação de CI será aguardada no novo HEAD antes de considerar o grupo concluído.


## Registro de continuidade — 04/12/2026, reconciliação dos testes globais de cartões

- Conferida novamente a PR #369: aberta, draft, sem merge, base `main`; branch de trabalho `integration/mainline-ui-notes-20261203`.
- O HEAD `151b7e8cbc239c7a47a92212a20e691f89854b9c` teve falha nos workflows de validação de UI/build. Os logs apontaram duas asserções antigas em `scripts/check-ui-standards.mjs`, não um defeito funcional do CSS: o contrato agora usa o fallback explícito `var(--ui-card-background)` e o seletor canônico inclui `details` entre os cartões e os cartões de conteúdo.
- Conferido o CSS real: a regra canônica mantém tokens de margem, padding, borda translúcida, raio, superfície azul-violeta e sombra; cartões internos continuam neutros, com raio concêntrico; a exceção mobile e o modo forced-colors permanecem.
- Atualizado somente o teste de regressão para refletir o contrato efetivamente implementado, sem alterar a aparência nem afrouxar os requisitos de cartões. Commit: `39e2524656dfdb449c4c61d743a51c294d05ab4f`.
- Testes de proteção da fila de sincronização, isolamento por usuário e rollback de marcações da Rotina passaram no CI do HEAD anterior; a validação global de UI/build falhou nas duas asserções descritas. Aguardando nova execução para confirmar o ajuste.
- Não houve alteração de dados, autenticação, permissões, migrations, secrets, `main`, merge ou deploy de produção.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: confirmar os workflows do novo HEAD; depois retomar a auditoria da composição da Home, Avaliação e Notas e atualizar este documento com evidências.


## Registro de continuidade — 04/12/2026, alinhamento visual de Avaliação e Notas

- Estado antes deste registro: PR #369 aberta, draft, sem merge; branch `integration/mainline-ui-notes-20261203`; último commit de implementação `05f58ba7f1c9154bacd849f81bc32c09aa830c3d`.
- A auditoria da Home confirmou a composição operacional já existente: grade responsiva, cartão de progresso em superfície escura, alertas semânticos e demais widgets usando o degradê azul-violeta compartilhado. Não foi reconstruída a Home.
- Avaliação interna: o resumo de equipe mantém a grade e a hierarquia tipográfica, mas agora usa borda translúcida, raio, superfície azul-violeta e sombra dos tokens globais; removida a exceção local de raio concorrente.
- Bloco de Notas: a linha de formatação foi simplificada para uma única superfície rolável. O contêiner externo ficou neutro e sem borda; a barra preserva rolagem horizontal e o botão X fixo à direita. Removida a segunda regra CSS que reaplicava borda, fundo e sombra ao mesmo `.nt-toolbar`.
- Mantidos os comandos de formatação, desenho, checklist, paleta, cores das notas, editor, persistência e sincronização. Nenhuma alteração funcional em `notes.js`.
- Testes atualizados para exigir o contrato compartilhado de Avaliação e a barra única de formatação. A primeira execução revelou uma asserção de fechamento que esperava um seletor incompleto; o seletor foi corrigido no teste, sem alteração adicional no CSS.
- Commits do bloco: `5b3f67c7a329cd817ae22a0f6e3bc4a7b4f46101` (CSS Home/Avaliação/Notas), `96e1bf89acce1e2b3ea4620d28a4e81e742ebd49` (teste Notas), `a930d9dda4a0c039592217e6fc66254134bfc79b` (teste Avaliação/UI), `f4bef5964378ddde5b746ed4f191edb7bcdd28c4` (design system) e `05f58ba7f1c9154bacd849f81bc32c09aa830c3d` (ajuste final da asserção do X).
- CI do HEAD `05f58ba7f1c9154bacd849f81bc32c09aa830c3d`: build(s), Node.js 22/24, auditoria npm, login-contract, teste de dependências e Workers Build concluídos com sucesso. O check de Windows ainda estava em andamento na última consulta; não marcar o conjunto completo como verde até concluir.
- Não houve merge, deploy de produção, migrations, alterações de dados, autenticação, permissões ou secrets.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: confirmar o check de Windows; depois seguir para auditoria funcional da Rotina individual (#370) e das Notas no Android, sem alterar permissões ou dados reais.


## Registro de continuidade — 04/12/2026, correção do painel de detalhes da Rotina

- Issue relacionada: #370 — corrigir atribuições, atividades individuais, persistência e sincronização. PR #369 permanece aberta, draft e sem merge.
- Causa confirmada do corte no painel: `detailsSheet()` renderizava todo o conteúdo diretamente dentro de `.sheet`, embora o contrato de altura/overflow do componente espere um filho direto `.sheet-body`. A folha usa `overflow:hidden`; sem o filho rolável, instruções, foto e ações podiam ficar fora da área visível.
- Corrigido o renderer para manter o cabeçalho fora da rolagem e colocar status, grade de metadados, instruções, etapas, comprovação e ações dentro de `.sheet-body.rt-details-body`. O atributo `data-state` foi adicionado ao status para permitir estilo semântico.
- A folha já possuía estilos de altura proporcional (até 94dvh), grade de detalhes e rolagem interna; a correção reutiliza esse contrato em vez de criar outro mecanismo.
- Removido de `index.html` o bloco legado `.rot-task-detail-scroll`, que não era referenciado pelo renderer atual. A regra antiga estava sendo usada indevidamente como delimitador de um teste da navegação; o teste foi corrigido para usar o próximo bloco visual real, sem reintroduzir CSS morto.
- `scripts/check-routine.mjs` agora exige a presença da área rolável no markup real e verifica o atributo de estado. `scripts/check-ui-standards.mjs` agora recorta o CSS da navegação por um marcador estrutural válido.
- Commits: `d73b3ca1ecdfa742e66e8b0fb48e4da24bb244a4` (renderer), `9d4c18a91bb67469bcb45053e3840d58c3508933` (remoção de CSS legado), `42cd503571db83eb4fdf867ac72cb3e199fd48d7` (teste estrutural), `e09ec8cb8f15d16bc65dc0fd61bf51c1f9f3fbde` (ajuste do matcher) e `ec4419fbafbe9d30ed6b1e0347cb5a732f7c5a36` (delimitador correto do teste de navegação).
- CI completo do HEAD `ec4419fbafbe9d30ed6b1e0347cb5a732f7c5a36`: Workers Build, build protegido, contratos de UI/Rotina/Notas, Node.js 22/24, Windows, login/sessão, auditoria npm e teste de dependências concluídos com sucesso.
- A correção é estrutural e automatizada; ainda precisa de validação visual real em Android/Chrome para confirmar rolagem com teclado, foto obrigatória e ações no final do painel.
- Não foram alterados dados reais, permissões/RLS, migrations, secrets, fila de sincronização, contas de teste, `main`, merge ou deploy de produção.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: continuar auditoria da persistência de atribuições e marcações individuais, acrescentando testes de integração cliente/fila antes de qualquer ajuste de permissão ou banco.


## Registro de continuidade — 04/12/2026, reconciliação de atribuições do cadastro

- Causa identificada: o cadastro do funcionário mantém modelos de checklist em `ckModels`; o módulo Rotina também permite atribuir o mesmo modelo pela seção de perfil. Essas atribuições podem ter a origem `person-profile`, mas a reconciliação do cadastro encerrava apenas `employee-profile-model` e `checklist-model`.
- Quando um modelo vinculado a checklist era removido do cadastro, uma atribuição ativa criada pela seção de perfil podia permanecer. Isso explica por que algumas rotinas pareciam removidas e reapareciam para o funcionário após atualizar.
- Ajustado `syncEmployeeProfileRoutineAssignments` para também encerrar atribuições `person-profile` quando o modelo tem `sourceChecklistId` e o checklist foi removido do cadastro.
- A regra não encerra modelos independentes (sem `sourceChecklistId`) nem atividades extras/manuais. O histórico e as ocorrências concluídas continuam preservados; o encerramento segue usando `until = ontem` e `active = false`.
- Teste de regressão ampliado com um modelo de checklist atribuído pelo caminho alternativo `person-profile` e uma atribuição manual independente. O teste confirma que o primeiro é encerrado e o segundo permanece ativo.
- Commits: `2b35e74b04f62c0ef445a077c44fb2987419137e` (reconciliação de origens) e `b10690b140292a257b01db3a54b5ccb65a2f676b` (teste de regressão).
- CI completo do commit de implementação `b10690b140292a257b01db3a54b5ccb65a2f676b`: build, contratos de UI/Rotina/Notas, Node.js 22/24, Windows, login/sessão, auditoria npm e dependências concluídos com sucesso.
- A validação automatizada cobre a reconciliação local. Ainda falta validar no preview, com conta de teste, a remoção do modelo e a atualização do login do funcionário após sincronização; não usar contas reais nem limpar filas pendentes.
- Não foram alterados dados, permissões/RLS, migrations, secrets, fila local, `main`, merge ou deploy de produção.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: continuar a auditoria da sincronização de marcações feitas por encarregados e confirmar que a fila local é preservada até o servidor confirmar.


## Registro de continuidade — 04/12/2026, matriz de autorização da marcação individual

- Revisão retomada após cancelamento acidental da conversa. PR #369 continua aberta, draft, sem merge; branch `integration/mainline-ui-notes-20261203`; HEAD de código testado `f92567810b2b49414a282b002e0e3d0c9e894e76`.
- Releitura das regras do repositório e do design system concluída. Não foram alterados permissões, RLS, migrations, dados ou contas.
- Auditoria comparou `canMark()` do módulo Rotina com `syncCanWrite()` e a fila `syncQueueChanges()`. Para o próprio funcionário, ambas aceitam a permissão `r:rot` tanto no perfil quanto na identidade. Para encarregado, a interface exige `r:rot` + `r:eqp` e pessoa visível na equipe; a fila aceita o tipo `r:rot`, enquanto o servidor continua sendo a autoridade final sobre vínculo de equipe, atribuição, modelo, data e executor. Master/Admin/Gerência permanecem sem autorização para marcar ocorrências.
- Acrescentados cenários runtime em `scripts/test-sync-persistence.mjs` para funcionário próprio, encarregado com pessoa da equipe, pessoa fora da equipe, ausência de `r:rot` e perfis de gestão. Os testes comprovam a decisão local da UI e do cliente; não simulam RPC real nem provam a autorização do banco em uma conta de teste.
- O primeiro CI revelou erro de montagem do harness de teste (separador de funções inserido como texto literal `\\n`). Corrigido carregando cada função separadamente no mesmo contexto VM. Nenhum código de produção foi alterado neste bloco.
- Commit do teste: `1aab37c18744d82c2d624516e05747d408695bf2`; correção do harness: `f92567810b2b49414a282b002e0e3d0c9e894e76`.
- No HEAD `f92567810b2b49414a282b002e0e3d0c9e894e76`, os contratos offline/cloud sync e Rotina, build protegido, Workers Build, Node.js 22/24, login/sessão, auditoria npm e dependências passaram. Check Windows ainda estava em andamento na última consulta; confirmar antes de declarar CI integralmente verde.
- Achado importante: a checagem genérica do cliente `syncCanWrite('r:rot','routineOccurrences')` não valida por si só a relação de equipe; a interface bloqueia pessoas fora da equipe e o banco revalida o vínculo por `team_lead_members`, a atribuição, o modelo, a data e o executor. Não afrouxar nem alterar esse limite sem reprodução real.
- Ainda não há evidência suficiente para atribuir a causa do caso histórico “encarregado marca e volta a pendente”: é necessário observar a resposta efetiva de `sync_push` (status/motivo) com uma conta de teste autorizada e verificar o vínculo no servidor. Não limpar a fila nem mudar permissões para tentar mascarar o erro.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: confirmar o check Windows e, em seguida, preparar validação controlada no preview para capturar a resposta da RPC sem modificar dados reais. A issue #370 permanece aberta.


### Confirmação final dos checks — 04/12/2026

- Consulta posterior ao GitHub confirmou que o check Windows também concluiu com sucesso no HEAD de código `f92567810b2b49414a282b002e0e3d0c9e894e76`.
- Resultado final desse HEAD: Workers Build, build protegido, contratos de sincronização e Rotina, Node.js 22/24, Windows, login/sessão, auditoria npm e dependências — todos concluídos com sucesso.
- O registro desta confirmação é documental; não altera o artefato do aplicativo.


## Registro de continuidade — 04/12/2026, nova hierarquia de leitura da Home

- Issue relacionada: #371 — redesign real da Home e unificação com Avaliação/Notas. PR #369 continua aberta, draft, sem merge.
- Auditoria da composição anterior: a Home já tinha cabeçalho editorial, grade de 12 colunas, widgets reordenáveis, cartões internos achatados e breakpoints. O problema restante era a leitura em um fluxo contínuo de widgets, sem separação clara entre resumo, prioridade e análise.
- Nova composição adiciona três seções sem reconstruir os renderizadores de dados:
  - **Resumo de hoje:** Rotinas e alertas.
  - **Indicadores da equipe:** procedimentos, nota média e visão por setor.
  - **Acompanhamento da operação:** tendências de sete dias, temperaturas e ranking.
- A seção é inserida apenas quando a categoria muda na sequência salva em `S.wid`. Assim, `wmv`, edição, inclusão/remoção e ordem personalizada continuam funcionando; se a pessoa intercalar grupos, os títulos acompanham a ordem real e podem reaparecer conforme a sequência.
- Títulos de seção são cabeçalhos editoriais, não cartões: usam divisor translúcido, acento vertical discreto azul-violeta, tipografia compartilhada e largura total da grade. Em celular, continuam em largura total e os widgets mantêm seus breakpoints anteriores.
- Não foram alterados dados, cálculos, funções dos widgets, IDs, ações, permissões, navegação ou estados semânticos. Não foi removida nenhuma opção de personalização.
- Teste de regressão em `scripts/check-dashboard.mjs` verifica o mapeamento dos grupos, títulos acessíveis, preservação da sequência `S.wid`, integração à grade existente e responsividade.
- Commits: `2315995218d3bc462b95306948ca70722e005a7c` (composição da Home) e `f1c8ec46dc9a1244f9e8b5c96182b89a61a5d290` (testes); `cfb9cb3b9415e406c027d5e194b8eebdb7777157` (documentação do design system).
- CI completo do HEAD de código `f1c8ec46dc9a1244f9e8b5c96182b89a61a5d290`: contrato do Painel, sync, Rotina, Notas, build protegido, Workers Build, Node.js 22/24, Windows, login/sessão, auditoria e dependências — todos concluídos com sucesso. O deploy isolado de preview foi concluído; o passo de deploy da distribuição protegida para produção ficou explicitamente ignorado.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- A composição está implementada e protegida por testes, mas ainda precisa de inspeção visual real em Android/Chrome e desktop, com ordem padrão e ordem personalizada. A aprovação visual do usuário continua necessária antes de merge.
- Próxima ação: comparar a prévia da Home com a Avaliação e o editor de Notas, refinando a composição sem alterar fluxos; depois retomar a validação funcional da issue #370 com uma conta de teste para capturar a resposta real da RPC.


### Complemento da auditoria de Avaliação e Notas — 04/12/2026

- Avaliação pública já compartilha os acentos do sistema: azul/violeta `#315FCB`/`#6B5CE7` no tema claro e `#8AB4F8`/`#A99BFF` no escuro. Os estados de erro/sucesso continuam semânticos. Foco, anúncios de status/erro e movimento reduzido estão presentes.
- Avaliação interna já utiliza os tokens globais de superfície, borda translúcida, raio e sombra no resumo da equipe.
- Notas já usam os tokens compartilhados nos controles e divisórias; cores do papel são preservadas como conteúdo do usuário. Não foi necessária outra camada CSS.
- Os contratos existentes em `scripts/check-ui-standards.mjs` e `scripts/check-notes.mjs` já cobrem essas integrações; nenhum código de Avaliação/Notas foi alterado neste bloco.
- Pesquisa de referência aplicada à composição: Duolingo documenta consistência com propósito e tipografia/espaçamento compartilhados; Apple HIG recomenda ordenar por importância, alinhar e agrupar conteúdo; Material 3 recomenda não forçar cartões quando títulos e divisórias organizam melhor.
- Limitação da validação: o preview isolado foi compilado e publicado com sucesso, mas não foi possível capturar screenshots reais nesta sessão porque não havia contexto de navegador conectado. Não alegar inspeção visual Android/Chrome/desktop. A prévia deve ser aberta pelo usuário para aceite visual e para decidir ajustes.
- Documentação do padrão: `docs/UI-DESIGN-SYSTEM.md`, commit `cfb9cb3b9415e406c027d5e194b8eebdb7777157`; continuidade desta etapa em commit documental posterior.


## Registro de continuidade — 04/12/2026, padronização dos cartões de menus e auditoria transversal

- PR #369 permanece aberta, Draft e sem merge; branch `integration/mainline-ui-notes-20261203`. Nenhuma alteração em produção.
- Releitura de `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md` e continuidade concluída antes da alteração.
- Confirmado: o design system global já está definido e documentado para toda a aplicação (temas claro/escuro, azul-violeta, tipografia, espaçamentos, cartões, botões, campos, chips, painéis inferiores, navegação, estados, acessibilidade e movimento). A aplicação ainda não estava inteiramente alinhada.
- Auditoria estática do `index.html` (5.031 linhas, CSS inline até a linha 2.456) identificou camadas históricas e regras repetidas: `.reg-menu-tile` aparecia em múltiplos blocos e overrides; `.c`, `.sheet`, `.page-heading`, navegação e controles também têm camadas históricas. Não remover essas camadas em massa sem mapear dependências e testar módulos.
- Divergência concreta corrigida: cartões de atalhos de Gestão/Ajustes e outros menus usavam fundo sólido `var(--cd)`, raio fixo de 15px e sombra local, apesar da regra global exigir que cartões principais de menus e submenus compartilhem os tokens de superfície, borda, raio e sombra.
- O bloco efetivo de `.reg-menu-tile` agora usa `--ui-card-padding`, `--ui-card-border`, `--ui-card-radius`, `--ui-card-surface` (fallback `--ui-card-background`) e `--ui-card-shadow`. O mobile preserva a densidade compacta, mas alinha recuo e raio aos cartões globais (13px/14px).
- `scripts/check-ui-standards.mjs` recebeu contrato para exigir esses tokens no bloco de cartões de menu e o ajuste mobile. `docs/UI-DESIGN-SYSTEM.md` agora explicita que `.reg-menu-tile` é cartão principal e não deve ter uma linguagem visual paralela.
- Commits deste bloco: `9f65a8e22279dc599be3ba25f95a2714b86c27aa` (CSS), `364ce7e1744e2c3a0cc6e6793e70646177a50244` (teste), `5545e128711515631d20efeb35654f85bbff008f` (design system). HEAD confirmado após os três commits: `5545e128711515631d20efeb35654f85bbff008f`.
- CI disparado para esse HEAD; no momento do registro, os workflows Node.js, auditoria de dependências, Windows, distribuição protegida, login/sessão e remediação de dependências estavam em andamento. Não declarar checks verdes até a conclusão.
- A auditoria transversal inicial também identificou que Rotina, Desempenho, Atribuições/Equipe e Gestão compartilham o shell e tokens de página, mas seus layouts internos precisam ser comparados por fluxo e viewport. A primeira correção acima alinha os cartões de navegação; não significa que todos os submenus já estejam aprovados.
- Próximos blocos: (1) inspecionar e padronizar cabeçalhos, grupos, filtros e cartões de Rotina; (2) revisar Desempenho e Atribuições/Equipe; (3) revisar Gestão e submenus; (4) revisar Ajustes e painéis inferiores. Consolidar CSS duplicado somente depois de mapear seletores usados em JavaScript e contratos de teste.
- Validação visual real em Android/Chrome e desktop ainda não ocorreu nesta etapa; o preview deve ser usado para conferência visual. Não afirmar que a aparência foi validada apenas por testes estáticos.
- Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Restrições preservadas: não alterar autenticação, permissões/RLS, sincronização, dados, migrations ou secrets; não fazer merge nem deploy de produção.


## Registro de continuidade — 04/12/2026, cartões internos de Rotina

- PR #369 permanece aberta, Draft e sem merge; branch `integration/mainline-ui-notes-20261203`. Nenhuma alteração em produção.
- Confirmado o CI integralmente verde do HEAD anterior `6dfffd54122ffa7c7ee06e429b08424014e67698`, inclusive Windows.
- Auditoria do módulo `routine.js` identificou uma divergência visual localizada na lista de modelos e no painel de atribuições: esses cartões eram renderizados apenas com a classe genérica `.c`, sem contrato explícito com a superfície azul-violeta, borda translúcida, raio e sombra do design system.
- Alinhados os cartões da lista de modelos (`.rt-model-card`), aviso de permissão (`.rt-model-notice`), estado vazio (`.rt-model-empty`) e painel de atribuições (`.rt-assignment-panel`) aos tokens globais. As linhas de modelos atribuídos usam divisórias discretas, sem cartões aninhados desnecessários. O painel de atribuições usa `--ui-card-inner-radius` quando aninhado em outro cartão.
- O ajuste preserva ações, IDs, permissões, atribuições, dados, cálculos e comportamento de Rotina. Nenhuma lógica de sincronização ou autorização foi alterada.
- `scripts/check-routine.mjs` agora verifica os tokens dos quatro novos seletores e a presença das classes nos renderizadores de modelos/atribuições.
- Commits: `3631201c583db3f7190508e49479ca974351e6ed` (Rotina), `3262f75daf0b3482abe239fa7dc09c165eae1d4e` (teste), `b5e47135c9c89332b7867cc5a69062e8c63f1388` (design system).
- A validação automatizada deste bloco está aguardando o CI acionado pelos commits; não declarar os testes como aprovados até consultar os resultados.
- Validação visual real Android/Chrome e desktop ainda não realizada nesta etapa. Preview isolado: https://super-tudo-pr369.josealissondos.workers.dev
- Próxima ação: verificar CI; depois seguir para a composição de cabeçalhos, filtros e painéis da Rotina, sem misturar correções funcionais de sincronização. Na sequência, revisar Desempenho, Atribuições/Equipe, Gestão e Ajustes.
- Restrições preservadas: sem alterações em autenticação, permissões/RLS, sincronização, dados, migrations, secrets ou `main`; sem merge e sem deploy de produção.


### Ajuste do contrato de teste da Rotina — 04/12/2026

- O primeiro CI do bloco visual detectou incompatibilidade entre o formato agrupado dos seletores CSS e o contrato de teste, que verifica cada cartão individualmente. O teste falhou antes de qualquer distribuição; a falha não indicou erro de execução do aplicativo.
- Corrigido o CSS para declarar separadamente `.rt-model-card`, `.rt-model-notice`, `.rt-model-empty` e `.rt-assignment-panel`, cada um com `--ui-card-surface`, `--ui-card-border`, `--ui-card-radius` e `--ui-card-shadow`, conforme o contrato existente. Fallback alinhado a `var(--cd)`.
- Commit de correção: `f1328c57c881707c34267732961c5a54bb39da73`. Aguardando nova execução do CI nesse HEAD; não declarar aprovação até consultar os jobs.


### Ampliação da padronização visual diária de Rotina — 04/12/2026

- A revisão da tela principal identificou outros cartões de primeiro nível que ainda usavam somente `.c`: resumo de progresso diário, cartões compactos por pessoa e tarefas individuais.
- Esses elementos agora declaram classes semânticas (`.rt-progress-card`, `.rt-person-card`, `.rt-task-row`) e usam a superfície, borda translúcida, raio e sombra globais. Atividades dentro do cartão de uma pessoa usam superfície interna neutra, divisor translúcido e `--ui-card-inner-radius`, mantendo a hierarquia sem criar caixas visuais concorrentes.
- O teste `scripts/check-routine.mjs` foi ampliado para proteger esses seletores e confirmar que o renderizador diário usa as classes esperadas.
- Commits: `49fc43c141dad61c9159fd974d9ad04833af95f1` (UI diária), `aa43fb6e75d973eaed80901abfcc4ce5b2b53c75` (testes), `b646ab2a8cb6cebacc1ffc2a9722a886cea240b5` (design system).
- O CI dos commits anteriores foi reiniciado/cancelado automaticamente quando a branch recebeu novos commits. A validação relevante deve ser lida no último HEAD após a atualização documental; não usar resultados cancelados como aprovação.


### Correção do escopo das asserções de Rotina — 04/12/2026

- O CI encontrou uma segunda falha somente no teste recém-adicionado: a asserção procurava a classe `.rt-task-row` dentro de `todayScreen()`, embora ela seja gerada pela função separada `card(o)`. O renderizador e os estilos estavam corretos; o teste foi ajustado para verificar cada função no escopo em que a classe realmente é produzida.
- Commit: `9abf0364741a95a62cb4d20707c5da3690af78bf`. Aguardando nova execução integral do CI no HEAD mais recente.

## Registro de continuidade — 04/12/2026, hierarquia visual das listas da Rotina

- PR #369 continua aberta, Draft, sem merge; branch `integration/mainline-ui-notes-20261203`.
- Reconsulta do HEAD anterior confirmou os seis checks de CI concluídos com sucesso, incluindo Windows. Preview isolado permanece: https://super-tudo-pr369.josealissondos.workers.dev
- Auditoria de `routine.js` identificou que cartões de atividade usavam a mesma superfície azul-violeta e sombra dos cartões principais. Isso deixava as listas densas e enfraquecia a hierarquia entre resumo de pessoa e atividades.
- Ajustado `.rt-task-row` para usar `var(--cd)`, borda global translúcida e sem sombra. Linhas expandidas dentro de cartões de pessoa também usam a superfície neutra `var(--cd)`, divisor compartilhado e raio interno concêntrico. Os cartões principais de pessoa continuam com a superfície azul-violeta global.
- A mudança respeita tema claro/escuro (sem branco absoluto), estados semânticos e comportamento de conclusão. Não altera dados, regras de negócio, permissões, sincronização ou fluxo de marcação.
- Testes de regressão em `scripts/check-routine.mjs` agora exigem a separação entre cartões principais e linhas neutras de atividade.
- Commits: `cbc6621de68fd853dfde4182d47856a372cd7b84` (estilo da Rotina) e `7e5638485a93f33d2fe1860f4dee32b4e878570f` (contratos visuais).
- Atualização do design system formaliza essa hierarquia para novas telas e listas densas.
- Próxima etapa: aguardar CI do novo HEAD e continuar a auditoria de Desempenho e Atribuições/Equipe, preservando a separação entre cartões principais e conteúdo interno.
- Limitação: esta alteração foi validada por inspeção de código e contrato automatizado; ainda não houve inspeção visual real em Android/Chrome ou desktop.
- Sem alteração de `main`, merge, produção, dados, migrations, permissões/RLS ou secrets.

### Continuação do bloco — responsividade de Desempenho

- A tela de histórico da Rotina usa quatro métricas (desempenho, concluídas, atrasadas e dispensadas). A grade de quatro colunas era mantida até 380px, comprimindo os cartões em celulares de largura intermediária.
- O breakpoint foi antecipado para 520px: as métricas passam a duas colunas com espaçamento e tipografia legíveis. A regra não altera datas, filtros, período máximo, cálculos ou dados exibidos.
- Teste de regressão adicionado em `scripts/check-routine.mjs` para proteger a reorganização em duas colunas.
- Commits adicionais: `d5362bc80f7781c1d9cbb685d8dc9f4335aecd3a` (responsividade) e `ea708b03937b61dfb1cfec76515c53bb11d88cb4` / `2285b1c7bb97615a0b39a2d4e984b34f5a6f8e9b` (contrato e ajuste da busca do teste).
- A validação de CI para o HEAD mais recente ainda está em andamento; confirmar o resultado antes de considerar concluído.

### Ajuste de contrato de teste — Rotina

- O primeiro CI após o refinamento visual falhou em `check:routine` porque o contrato legado incluía `.rt-task-row` entre as superfícies principais e exigia degradê/sombra nessa classe. O erro foi localizado no início de `scripts/check-routine.mjs`; a checagem geral de UI passou.
- Corrigido o contrato: a lista de superfícies principais continua exigindo os tokens globais para cartões de modelo, pessoa e progresso, enquanto verificações específicas exigem superfície neutra e sem sombra nas linhas de atividade. Não foi removida a cobertura; ela foi separada por hierarquia visual.
- Commit da correção: `6d37f0ee720ffd9c32ff072732d3d4ce497e7d4c`. O CI do novo HEAD precisa concluir para confirmar a correção.

### Continuação — lista de atribuições no cadastro da equipe

- Refinada a lista `#employeeRoutineModelList` renderizada pelo cadastro de funcionários: linhas em grade vertical, superfície neutra `--cd`, divisor translúcido, raio interno concêntrico e texto com quebra segura em nomes longos.
- O controle × de remoção agora é compacto e neutro, mantendo cor semântica de erro e rótulo acessível, sem transformar cada remoção em um botão vermelho dominante.
- A alteração é apenas visual; seleção, remoção, sincronização das atribuições e salvamento permanecem no fluxo existente.
- Testes adicionados em `scripts/check-routine.mjs`. Commits: `4481c0fdc8438596130e310752457d928716165b` (estilo) e `e551f55ef2b95b2db62b4761454cacfcf68d2f52` (testes).

## Registro de continuidade — 04/12/2026, cabeçalhos da Rotina

- PR #369 segue aberta, Draft e sem merge; main permanece intacta. Versão da branch: **3.75.51**.
- Padronizados os cabeçalhos de **Rotina de hoje**, **Desempenho da equipe** e **Modelos de Rotina** com o componente global `.page-heading`, títulos semânticos `h1`, descrições e ações agrupadas.
- Em telas até 520px, o cabeçalho passa a organizar título e ações em linhas separadas; os botões podem ocupar a largura disponível sem sobreposição. Não foram alterados fluxos, dados, cálculos, permissões ou sincronização.
- CSS responsivo e contrato automatizado registrados em `routine.js` e `scripts/check-routine.mjs`. O contrato de permissões dos botões administrativos foi atualizado para refletir o novo wrapper, sem reduzir a cobertura.
- A primeira execução detectou dois problemas nos testes: escape incorreto de regex inserida via script e uma asserção antiga que esperava o wrapper anterior dos botões. Ambos foram corrigidos; o próximo CI precisa confirmar a suíte completa no HEAD atual.
- Versão/cache alinhados: `package.json`, `package-lock.json`, `index.html` e `sw.js`. O histórico de versão foi atualizado sem alterar o comportamento do Service Worker.
- `docs/UI-DESIGN-SYSTEM.md` registra a aplicação do cabeçalho global e a baseline 3.75.51.
- Commits do bloco: `f2bd7de` (cabeçalhos), `de3b235` (primeiro contrato), `17f78a9` / `fd8e205` / `bf059c9` / `994d26a` (versão e cache), `ca55e18` (design system) e `31a3494` / `afe7ba6` (correções do contrato).
- Próximo passo: confirmar o CI do HEAD atual; depois continuar a auditoria dos cabeçalhos, grupos, filtros e painéis da Rotina, sem repetir os ajustes já feitos em cartões, bordas e raios. Na sequência, revisar Desempenho/Atribuições, Gestão e Ajustes.
- Limitações preservadas: prévia visual real em Android/Chrome e desktop ainda não foi validada pelo usuário; não fazer merge, deploy de produção, migrations, alterações de dados, permissões/RLS ou secrets.

### Validação do cabeçalho da Rotina — CI concluído

- HEAD validado: `4902b0a9a97260a144caecf74b230f57677b049a`.
- Workflow `Prepare deployment distribution` (run 47402242371): **sucesso**. Passaram os contratos de sincronização, hierarquia de setores, Painel, navegação, notificações, padrões globais de UI, Rotina/calendário, Service Worker, seletores, receitas, Notas, importações, consistência de versão e build protegido.
- A prévia isolada foi atualizada com sucesso; a etapa de deploy da distribuição de produção ficou **skipped**. Nenhum merge ou deploy de produção ocorreu.
- A correção final do contrato de permissões dos botões da tela Modelos está incluída na execução aprovada.

## Registro de continuidade — 04/12/2026, calendário responsivo da Rotina

- Continuidade na PR #369 (`integration/mainline-ui-notes-20261203`), ainda sem merge ou deploy de produção.
- A inspeção do calendário semanal/mensal identificou risco real de estouro horizontal no cabeçalho em celulares: título do mês e quatro controles disputavam a mesma linha; o breakpoint de 380px só reduzia padding e fonte, sem reorganizar o conjunto.
- Em até 520px, o título passa para uma linha própria e os controles usam grade de quatro colunas: setas com largura fixa e ações Hoje/Ver mês flexíveis. Abaixo de 380px há apenas ajuste fino de espaçamento. Navegação, swipe, seleção de datas, pontos de status e folha de atividades não foram alterados.
- Contrato de regressão acrescentado em `scripts/check-routine.mjs`; padrão documentado em `docs/UI-DESIGN-SYSTEM.md`.
- Versão/cache alinhados em `package.json`, `package-lock.json`, `index.html` e `sw.js`: **3.75.52**.
- Commits do bloco: `422056d8` (CSS responsivo), `750a3687` (teste), `5ee016e0` / `12b26bc3` / `a6489748` / `94a798b8` (versão/cache), documentação de UI em seguida.
- Próximo passo: confirmar CI e prévia isolada no HEAD mais recente; depois seguir a auditoria de Desempenho e Atribuições/Equipe e, na sequência, Gestão e Ajustes. Não repetir os cabeçalhos e cartões já padronizados.
- Sem alterações em regras de negócio, marcações, calendário de dados, permissões, RLS, sincronização, autenticação, dados ou migrations.

## Registro de continuidade — 04/12/2026, hierarquia do painel de atribuições

- Revisão do cadastro da equipe confirmou que `personSection()` insere `.rt-assignment-panel` dentro do cartão de pessoa. A regra anterior só reduzia o raio, mas mantinha fundo, borda e sombra de cartão principal, criando competição visual no conteúdo aninhado.
- No contexto aninhado, o painel agora usa superfície neutra `var(--cd)`, divisor translúcido `var(--ui-card-divider)`, raio interno concêntrico e sem sombra. Fora desse contexto, preserva a superfície principal global. A seleção, inclusão e remoção de modelos não foram modificadas.
- Teste automatizado acrescentado em `scripts/check-routine.mjs`; regra registrada em `docs/UI-DESIGN-SYSTEM.md`.
- Versão/cache alinhados: **3.75.53** em `package.json`, `package-lock.json`, `index.html` e `sw.js`.
- Commits: `15fbdf89` (estilo), `0c534c3c` (teste) e `fd7270d5` / `a1ebaf3b` / `f829229f` / `827ec07f` (versão/cache), documentação de UI em seguida.
- Próximo passo: validar o CI e a prévia isolada no HEAD mais recente; seguir auditoria visual de Gestão e Ajustes sem duplicar os padrões já consolidados na Rotina.
- Sem alteração em atribuições armazenadas, regras de negócio, permissões, RLS, sincronização, autenticação, dados ou migrations.

## Registro de continuidade — 04/12/2026, limpeza dos cartões de navegação

- Auditoria de `index.html` encontrou dois blocos antigos que voltavam a definir os cartões dos menus com borda sólida, raio de 9px, fundo legado, sombra zerada e ícones menores. Esses valores já eram sobrescritos por uma regra global mais recente baseada nos tokens da identidade visual, gerando CSS redundante e dificultando manutenção.
- Removidas apenas as declarações antigas de `.reg-menu-grid`, `.reg-menu-tile` e `.reg-menu-icon`, incluindo o ajuste mobile obsoleto de 520px. A regra global mais recente e o ajuste mobile atual de 520px/360px foram preservados; não foi alterada a estrutura, o conteúdo ou a navegação dos menus.
- `scripts/check-ui-standards.mjs` agora impede o retorno dos valores antigos. Padrão documentado em `docs/UI-DESIGN-SYSTEM.md`.
- Versão/cache alinhados: **3.75.54** nos quatro arquivos de versão.
- Commits: `3a4e8370` (limpeza), `cd365e46` (teste) e `2794340e` / `22eca079` / `73c82dfa` / `5096e04b` (versão/cache), documentação em seguida.
- Próximo passo: confirmar o CI e a prévia isolada no HEAD atual; depois continuar a auditoria de Gestão, Ajustes e submenus, removendo apenas camadas comprovadamente obsoletas e preservando as regras efetivas.
- Nenhuma alteração de autenticação, permissões, dados, sincronização, RLS, migrations ou produção.

### CI da versão 3.75.54 — concluído

- HEAD validado: `8aef27ad46f7399db3fc50ef3cae0e62caf52095`.
- Workflow `Prepare deployment distribution`, execução 47403383591: **success**. Passaram `Verify global UI standards`, `Check routine domain and recurrence`, navegação, sincronização, notificações, Notas, consistência de versão, build protegido, verificação da distribuição e publicação da prévia isolada.
- `Deploy isolated test preview`: **success**. `Deploy protected distribution to Cloudflare Workers`: **skipped**. Sem publicação de produção.
- PR #369 permanece aberta e Draft; `main` não foi alterada nem recebeu merge.
- Próxima etapa: continuar a auditoria dos submenus de Gestão e Ajustes, verificando regras CSS legadas e aderência aos tokens, sem mexer nos fluxos funcionais que já passaram nos testes.


## Registro de continuidade — 04/12/2026, auditoria de Gestão e Ajustes

- Reconfirmada a PR #369 aberta e Draft, branch `integration/mainline-ui-notes-20261203`, sem merge; `main` permanece intacta.
- O workflow completo do HEAD anterior `5e34b90135ce45c38bec328da5040968c39653f0` concluiu com sucesso (run 47403547722): verificações de UI global, Painel, navegação, sincronização, notificações, Rotina, Notas, versão, build protegido e prévia isolada passaram. A publicação de produção ficou skipped.
- A auditoria de Gestão e Ajustes encontrou uma camada genérica de cartão em `.c,details,.lgc,.reg-menu-tile,.dashboard-card,.metric-card`. Os quatro atributos de superfície de `.reg-menu-tile` já eram substituídos pela regra oficial específica dos menus, baseada nos tokens globais.
- Removida somente a participação de `.reg-menu-tile` desse seletor genérico. Mantidos estilos de interação, hover, foco, transição, dimensões responsivas e ajustes próprios de Ajustes.
- Adicionado contrato em `scripts/check-ui-standards.mjs` para impedir o retorno da camada redundante e confirmar o uso dos tokens oficiais.
- Versão/cache alinhados para **3.75.55** em `package.json`, `package-lock.json`, `index.html` e `sw.js`; histórico e parâmetros de cache dos módulos atualizados.
- Padrão registrado em `docs/UI-DESIGN-SYSTEM.md`.
- Próximo passo: aguardar CI e preview isolada no novo HEAD. Depois continuar a auditoria dos conteúdos internos dos submenus de Gestão e Ajustes, sem alterar permissões, autenticação, dados, sincronização, RLS ou produção.
- Limitação: inspeção por código e contratos automatizados; ainda falta validação visual real no Android/Chrome e desktop.


### Acompanhamento da validação 3.75.55

- A primeira execução do workflow após a limpeza encontrou uma falha no contrato de UI porque o cabeçalho da nova seção documental registrava a versão sem a palavra literal `versão`, exigida pela asserção de baseline. A falha foi documental, não uma falha de renderização ou do CSS.
- Corrigido o cabeçalho para declarar explicitamente **versão 3.75.55** e fortalecido o teste para exigir que a auditoria de Gestão/Ajustes esteja documentada.
- O HEAD da branch foi atualizado para `4fa89912ce7fee60532a5bc461149793bd9b8175`. Até este registro, não há nova execução de CI associada a esse HEAD; portanto, a versão 3.75.55 permanece **aguardando validação automatizada final**. Não declarar preview atualizada ou CI aprovado para este HEAD.


## Continuidade — 04/12/2026 — Ajustes 3.75.56

- Confirmado por consulta direta ao histórico de Actions que o HEAD `2e99b1a64e2662f68d7943aab55cd864bd0f45fd` (versão 3.75.55) passou nos workflows: preparação da distribuição, compatibilidade Node.js 22/24, validação Windows, login/sessão, auditoria de dependências e teste da árvore de dependências corrigida. Os jobs terminaram com sucesso.
- Na auditoria de interação de Ajustes, identificado que `.config-menu-card:active` sobrescrevia o feedback global de toque (`translateY(1px)`) com escala própria, e `.config-menu-card:focus-visible` sobrescrevia a cor/offset do foco global.
- Removidos apenas esses dois overrides. Cartões mantêm dimensões compactas, espaçamento, ícones, tipografia, cor específica de Sair, regras responsivas e movimento reduzido; toque e foco agora seguem o contrato compartilhado.
- Teste automatizado adicionado em `scripts/check-ui-standards.mjs`.
- Versão/cache alinhados para **3.75.56** em `package.json`, `package-lock.json`, `index.html` e `sw.js`; histórico e URLs cacheadas de módulos atualizados.
- Alterações registradas em `docs/UI-DESIGN-SYSTEM.md`.
- Próximo passo: aguardar CI e prévia isolada da versão 3.75.56; depois continuar a inspeção dos submenus internos, sobretudo navegação e superfícies de formulários. Sem merge, produção, mudanças em dados ou permissões.
- Limitação: auditoria por código e contratos; aparência ainda precisa ser conferida visualmente em dispositivos reais.


### Validação concluída — versão 3.75.56

- HEAD validado: `e5efc82b4f8c5c6309fffb049ce687218d7fc61c`.
- Workflows da PR concluídos com sucesso: `Prepare deployment distribution` (run 47406483650), `Test Node.js compatibility` (47406483557), `Validate login and session restoration` (47406483465), `Dependency security audit` (47406483551), `Test dependency security remediation` (47406483487) e `Validate dependency remediation on Windows` (47406485379).
- O job de build passou por `Verify global UI standards`, contratos de navegação, sincronização, Rotina, Notas, notificações, versão e build protegido.
- A prévia isolada foi publicada e verificada no endereço https://super-tudo-pr369.josealissondos.workers.dev.
- `Deploy protected distribution to Cloudflare Workers` ficou **skipped**; nenhuma publicação de produção foi feita.
- Próxima auditoria: cartões internos nas folhas de configurações (#sh), pois o estilo de cartão aninhado atual está explicitamente limitado a `.page-content .c .c`. Verificar com cuidado se o conteúdo de submenus em folhas também deve herdar o raio interno, fundo neutro, borda translúcida e sombra removida, sem alterar comportamento dos diálogos.


## Continuidade — versão 3.75.57 — cartões internos dos submenus

- A auditoria dos submenus de Ajustes confirmou que telas como Acessos e logins, Histórico de configurações, Distribuição de notificações e Mudanças programadas são renderizadas dentro de .sheet > .c.
- O padrão anterior de cartão aninhado estava restrito a .page-content .c .c. Assim, cartões internos das folhas não recebiam necessariamente o raio interno, fundo neutro, borda transparente e sombra removida.
- Expandida a regra global de cartão aninhado para .sheet > .c .c, mantendo o cartão externo da folha como superfície principal. Sem mudança de fluxo ou de dados.
- Adicionado teste em scripts/check-ui-standards.mjs para proteger o contrato visual.
- Versão/cache alinhados para 3.75.57 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.56 teve CI e prévia isolada aprovados; produção permaneceu sem publicação.
- Próximo passo: validar CI e prévia isolada da 3.75.57, depois seguir a auditoria dos submenus de Gestão.


### Validação concluída — versão 3.75.57

- HEAD validado: `cb08657ea9442eebc65cd230b1daaa8d7c0db338`.
- Todos os workflows da PR concluíram com sucesso: preparação da distribuição (run 47407128246), Node.js 22/24 (47407128168), validação Windows (47407128137), login/sessão (47407128312), auditoria de dependências (47407128219) e árvore de dependências corrigida (47407128202).
- O build confirmou os padrões globais de UI, navegação, sincronização, Rotina, Notas, notificações, consistência de versão e distribuição protegida.
- Prévia isolada publicada: https://super-tudo-pr369.josealissondos.workers.dev.
- Publicação protegida em produção: **skipped**. Nenhuma alteração na produção.
- Próximo bloco: auditar os formulários e cartões internos das áreas de Gestão (cadastros, lançamentos, Estoque e históricos), mantendo a mesma hierarquia de superfícies e sem mexer na lógica de negócio.


## Continuidade — versão 3.75.58 — campo de busca de Ajustes

- Auditoria do campo .config-menu-search confirmou que altura, padding, borda, raio, fundo, cor e fonte declarados localmente eram substituídos pela regra global mais específica de campos. O foco local também não era a fonte efetiva do foco do campo.
- Removidas as declarações redundantes; o seletor local mantém apenas display e margem inferior. O filtro e sua função permanecem intactos.
- Adicionado contrato em scripts/check-ui-standards.mjs para exigir que o campo use os tokens globais.
- Versão/cache alinhados para 3.75.58 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.57 passou nos workflows e na prévia isolada; produção permaneceu sem publicação.
- Próximo passo: validar CI e prévia isolada da 3.75.58 e seguir a auditoria de Gestão.


### Validação concluída — versão 3.75.58

- Código validado no HEAD `e268d1db8118fd99c65dd490683ff00340635572`; a branch recebeu depois apenas este registro de continuidade.
- A primeira execução do teste de UI encontrou um problema de escape na expressão regular do novo teste, não no campo nem no CSS. A expressão foi corrigida e a suíte foi executada novamente.
- Todos os workflows da execução corrigida passaram: preparação da distribuição (run 47407846916), Node.js 22/24 (47407846856), Windows (47407846626), login/sessão (47407846620), auditoria de dependências (47407846675) e teste da árvore de dependências corrigida (47407846834).
- Build protegido, verificação global de UI, consistência de versão e prévia isolada concluídos com sucesso.
- Prévia: https://super-tudo-pr369.josealissondos.workers.dev.
- Publicação protegida em produção: **skipped**.
- Próximo passo: prosseguir com auditoria visual de Gestão, começando pelos cartões de Estoque, Equipamentos e Conferências. Preservar a lógica de lançamentos e as permissões existentes.


## Continuidade — versão 3.75.59 — Gestão/Lançamentos

- Auditoria de CSS de Gestão encontrou três declarações de .launch-card: as duas primeiras tinham padding/raio totalmente substituídos por regras posteriores. Também encontrou uma regra base .launch-primary duplicada e um ajuste mobile de gap/padding que era sobrescrito.
- Consolidada a superfície de .launch-card em uma única regra (padding 14px 16px, raio 18px) e o layout base de .launch-primary em uma regra (flex, alinhamento central, gap 12px, min-height 82px).
- Removidas somente declarações sem efeito. Mantidos os ajustes mobile ainda efetivos para o botão de adicionar e o texto auxiliar. Nenhuma lógica de lançamento ou histórico alterada.
- Teste adicionado em scripts/check-ui-standards.mjs.
- Versão/cache alinhados para 3.75.59 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.58 teve CI aprovado e prévia isolada publicada; produção não foi alterada.
- Próximo passo: validar CI/prévia 3.75.59 e seguir auditoria dos formulários e cartões de Estoque/Equipamentos/Conferências.


### Validação concluída — versão 3.75.59

- Código validado no HEAD `3c05c224f9b331e893e9dd7c2b126b876524f70c`.
- A primeira execução apontou um erro de escape na expressão regular recém-adicionada ao teste de consolidação dos cartões. A expressão foi corrigida antes da execução final; o CSS consolidado permaneceu inalterado.
- Todos os workflows concluíram com sucesso: preparação da distribuição (run 47408401123), Node.js 22/24 (47408401064), Windows (47408401166), login/sessão (47408401235), teste da árvore de dependências corrigida (47408401260) e auditoria de dependências (47408401277).
- Verificação global de UI, Rotina, navegação, sincronização, Notas, notificações, consistência de versão e build protegido passaram.
- Prévia isolada publicada: https://super-tudo-pr369.josealissondos.workers.dev.
- Publicação de produção: **skipped**.
- Próximo passo: continuar a auditoria de Estoque, Equipamentos e Conferências, separando regras efetivas das antigas e sem mexer na lógica de lançamentos.


## Continuidade — versão 3.75.60 — detalhes de Lançamentos

- Continuação da limpeza visual de Gestão: três regras base de .launch-plus foram consolidadas em uma (52px, raio 14px, fundo primário, fonte 27px e sem sombra); duas regras de .launch-info foram consolidadas em uma (13px/1.55).
- Mantidos os seletores mais específicos de contexto e o ajuste mobile do botão/descrição, que continuam efetivos.
- Teste automatizado acrescentado para impedir que as regras base duplicadas retornem.
- Versão/cache alinhados para 3.75.60 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.59 passou nos workflows e na prévia isolada; produção não foi publicada.
- Próximo passo: validar CI e prévia 3.75.60; depois revisar superfícies de Equipamentos e Conferências.


### Validação concluída — versão 3.75.60

- Código validado no HEAD `593bbd740d3131d46df5e7815a01150fa1751de6`.
- A primeira tentativa de CI apontou apenas escapes incorretos no teste novo de seletores; as expressões foram corrigidas antes da execução final. A implementação CSS consolidada não precisou de alteração.
- Todos os workflows concluíram com sucesso: build/prévia (run 47408886088), Node.js 22/24 (47408886001), Windows (47408886194), login/sessão (47408886009), árvore de dependências corrigida (47408886091) e auditoria de dependências (47408886158).
- Verificação global de UI, Rotina, navegação, sincronização, Notas, notificações, consistência de versão e build protegido passaram.
- Prévia isolada publicada: https://super-tudo-pr369.josealissondos.workers.dev.
- Deploy protegido em produção: **skipped**.
- Próximo passo: continuar auditoria dos formulários e cartões de Equipamentos e Conferências. Até agora, os componentes examinados reutilizam os campos e superfícies globais; não foram encontradas outras declarações redundantes seguras para remover nesse trecho.


## Continuidade — versão 3.75.61 — linhas de listas e Atribuições

- Na auditoria de Atribuições e listas compartilhadas, o seletor .it tinha seis declarações em camadas. A regra final com !important substituía gap/padding/divisor das regras anteriores; a regra posterior de gap 11px e padding horizontal 2px também não tinha efeito.
- Consolidada a regra .it em uma declaração com display flex, alinhamento central, gap 12px, padding vertical 11px e divisor superior. Mantida a regra .it>div.
- Encontrado um detalhe funcional visual: .it:first-child tentava remover o divisor sem !important e perdia para o divisor superior importante. Corrigido para remover a borda do primeiro item de fato.
- Teste automatizado adicionado em scripts/check-ui-standards.mjs.
- Versão/cache alinhados para 3.75.61 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.60 passou nos workflows e na prévia isolada; produção não foi publicada.
- Próximo passo: validar CI/prévia 3.75.61 e continuar a auditoria de listas e formulários dos submenus.


### Validação concluída — versão 3.75.61

- Código validado no HEAD `1412f18945c38648f418cc4bff62f73e86b81c01`.
- Todos os workflows da PR concluíram com sucesso: build/prévia (run 47409483078), Node.js 22/24 (47409483152), Windows (47409483209), login/sessão (47409483136), árvore de dependências corrigida (47409483057) e auditoria de dependências (47409483093).
- Verificação global de UI e consistência de versão passaram; a prévia isolada foi publicada em https://super-tudo-pr369.josealissondos.workers.dev.
- Publicação protegida em produção: **skipped**.
- Próximo passo: auditoria de outras listas e formulários nos submenus de Gestão/Ajustes, mantendo o padrão consolidado e sem alterar fluxos de negócio.


## Continuidade — versão 3.75.62 — cartão de perfil em Ajustes

- Auditoria do cabeçalho de perfil encontrou bordas sólidas baseadas em var(--bd), apesar de já existir o token global translúcido --ui-card-border.
- O cartão de perfil agora usa --ui-card-border, --ui-card-radius e --ui-card-surface. O indicador de sincronização usa --ui-card-border e bordas de estado com mistura para transparent.
- Preservados layout, conteúdo, estado de sincronização e regras responsivas.
- Teste adicionado em scripts/check-ui-standards.mjs.
- Versão/cache alinhados para 3.75.62 em package.json, package-lock.json, index.html e sw.js.
- A versão 3.75.61 passou nos workflows e na prévia isolada; produção não foi publicada.
- Próximo passo: validar 3.75.62 e continuar auditoria de componentes de Ajustes e Gestão.


### Validação concluída — versão 3.75.62

- Código validado no HEAD `c985c038a3769c72e66f9d2aef11e126dc4662bc`.
- Todos os workflows concluíram com sucesso: build/prévia (run 47409985013), Node.js 22/24 (47409984765), Windows (47409985053), login/sessão (47409984741), árvore de dependências corrigida (47409984843) e auditoria de dependências (47409984784).
- Verificação global de UI e consistência de versão passaram; a prévia isolada foi publicada em https://super-tudo-pr369.josealissondos.workers.dev.
- Publicação de produção: **skipped**.
- Próximo passo: prosseguir auditoria das superfícies e formulários dos demais submenus, sem alterar fluxos funcionais.


## Auditoria de Gestão — Equipamentos, Conferências e Estoque — 04/12/2026

- Retomada a partir do HEAD `8d0bfe20c460aa5edc15c3369f71fc167490da68` (documentação da versão 3.75.62). A PR #369 permanece aberta, draft e baseada em `main`; não houve merge.
- Conferidos os estilos globais e os pontos de renderização de Gestão para Equipamentos, Conferências, Estoque, Lançamentos e listas. Os formulários usam os controles globais `input/select/textarea`; cartões internos são cobertos pela regra compartilhada de cartões aninhados; linhas usam o contrato global `.it`.
- A varredura encontrou regras repetidas de `.launch-insight`, `.launch-primary`, `.reg-menu-*` e `.config-menu-*`, mas a inspeção dos contextos mostrou que são ajustes deliberados por breakpoint (até 420px/360px, desktop ≥1024px) ou variantes de menu. Não foram removidas: consolidá-las sem preservar os breakpoints mudaria dimensões em celulares estreitos ou desktop.
- A auditoria não encontrou, nesta passagem, uma declaração isolada comprovadamente sem efeito nos submenus de Equipamentos/Conferências/Estoque que justificasse alteração de CSS. Portanto, nenhum código funcional ou visual foi alterado às cegas.
- CI do HEAD `8d0bfe20c460aa5edc15c3369f71fc167490da68` confirmado: seis workflows concluídos com sucesso (distribuição protegida/preview, Node.js 22/24, Windows, login/sessão, auditoria de dependências e remediação). Isso não equivale à validação manual em Android/Chrome.
- Preview isolado conhecido: https://super-tudo-pr369.josealissondos.workers.dev. Deploy de produção continua skipped; nenhum merge, migration, alteração de dados reais, permissões ou secrets.
- Próxima ação: inspeção dirigida dos formulários renderizados de Equipamentos, Conferências e Estoque, incluindo estados vazio/erro, campos de data/valor, listas longas e largura mobile; só alterar quando houver problema reproduzível e cobrir com contrato de regressão. Em paralelo, manter pendentes os testes reais de Rotina/sincronização e a validação visual de Home/Avaliação/Notas.


## Gestão — validação de limites de temperatura dos equipamentos — versão 3.75.63

- A auditoria funcional do formulário de equipamento identificou uma condição de integridade: era possível salvar a temperatura tolerável igual ou inferior à ideal, apesar de o texto da tela definir a faixa tolerável como acima da ideal.
- `saveEq()` agora bloqueia esse caso antes de alterar `S.equip` e informa claramente que o limite tolerável deve ser maior que o ideal. O limite igual também é rejeitado porque não cria uma faixa tolerável válida.
- Adicionado teste de regressão em `scripts/check-ui-standards.mjs`, verificando a condição e sua execução antes de qualquer mutação.
- Versão/cache alinhados para 3.75.63 em `package.json`, `package-lock.json`, `index.html` e `sw.js`; histórico interno atualizado.
- Não houve alteração de permissões, registros existentes, dados reais, produção ou `main`. Aguardar workflows da PR #369 antes de considerar a correção validada.
- Próxima inspeção: confirmar a mesma coerência de limites no cadastro/edição e nos alertas gerados a partir dos registros de temperatura; depois seguir para formulários de Conferências e Estoque.


### Ajustes pós-CI — versão 3.75.63

- A primeira execução revelou três contratos a corrigir antes da validação: o lockfile tinha versão divergente no pacote raiz, o design system não declarava a versão/campo contratual exigidos pelo verificador e a lista de sessões compatíveis perdeu 3.75.62 ao atualizar o APP_VERSION.
- Corrigido o pacote raiz do `package-lock.json` para 3.75.63, mantida a aceitação explícita de sessões autenticadas 3.75.62, e completada a seção 15 do design system com o contrato de campos/foco e baseline 3.75.63.
- A falha de navegação era exclusivamente o teste de compatibilidade de sessão anterior; não foi alterada a lógica de autenticação nem o formato de sessão.
- Aguardar nova execução dos workflows no HEAD atualizado. Nenhuma publicação em produção.


## Gestão — validação de novos lançamentos de temperatura — versão 3.75.64

- A leitura de `addL()` mostrou que os campos do formulário eram copiados diretamente para o registro, sem validar se um equipamento ainda cadastrado foi selecionado e sem impedir temperatura vazia/não numérica.
- Novos lançamentos (`_0x571d06`) agora exigem um equipamento existente em `S.equip` e temperatura numérica finita antes de prosseguir com a criação. Edições históricas sem vínculo não são bloqueadas por essa regra de criação.
- Teste de regressão adicionado ao verificador de UI; valida a presença e a posição do bloqueio antes das etapas seguintes de `addL()`.
- Versão 3.75.64 alinhada em `index.html`, `package.json`, `package-lock.json` e `sw.js`; compatibilidade de sessões 3.75.63 e 3.75.62 preservada.
- A rodada anterior do CI para 3.75.63 concluiu os seis workflows com sucesso. A nova rodada da 3.75.64 precisa passar antes de considerar esta correção validada.
- Nenhuma alteração de permissões, dados existentes, migrations, produção ou `main`.


### CI final — versão 3.75.64 — 04/12/2026

- Corrigido o ponto de inserção da validação em `addL()`: a extração dos campos usa uma expressão de condição com operador vírgula; a validação ficou após a extração e após o enriquecimento de fita, antes do enriquecimento/gravação de temperatura. A sintaxe foi verificada pelo workflow.
- Ajustado o teste para exigir que o bloqueio aconteça antes do enriquecimento do registro de temperatura.
- A seção 15 de `docs/UI-DESIGN-SYSTEM.md` foi atualizada para versão 3.75.64 e passou a identificar explicitamente os Menus Gestão e Ajustes, conforme o contrato do verificador.
- CI do HEAD `ca27911bec8aea870f18196233c3509a4dfafc28`: seis workflows concluídos com sucesso — distribuição/preview, auditoria de dependências, remediação de dependências, compatibilidade Node.js, Windows e login/sessão.
- A preparação de distribuição foi concluída com sucesso. A publicação protegida de produção não foi executada; a PR permanece draft e sem merge.
- A versão 3.75.64 segue em branch/PR para revisão. Não houve alterações de permissões, dados reais ou migrations.


## Reconciliação ampla de conversas e pendências — 04/12/2026

Esta seção foi acrescentada após pedido explícito do usuário para recuperar solicitações antigas que poderiam ter ficado fora do registro. Ela consolida lembranças de conversas anteriores com o estado atual das issues abertas e da PR. **Não transforma requisitos em trabalho concluído** e não substitui os critérios de aceite das issues.

### Estado do GitHub no momento da reconciliação

- PR principal: #369, branch `integration/mainline-ui-notes-20261203`, base `main`, aberta, draft, não mesclada.
- HEAD atual da PR/documentação consultado: `f49853e841422f345bb73f63430946c13a59b1ae`.
- Issues abertas encontradas na consulta: #371, #370, #350, #358, #351, #184, #349, #364 e #359.
- A consulta confirmou que as issues #350, #358, #370, #351 e #184 continuam abertas; portanto, seus critérios pendentes não podem ser tratados como concluídos.
- A PR continua sem autorização para merge ou produção. Preview conhecido: https://super-tudo-pr369.josealissondos.workers.dev.
- CI verde comprova somente os testes automatizados executados no commit correspondente. Não equivale a validação manual em Android/Chrome, teste com contas reais de teste, aprovação visual ou publicação.

### Pendências recuperadas que precisam continuar visíveis

#### 1. Identidade visual e Home — issues #350 e #371

- O usuário rejeitou uma mudança que parecesse apenas troca de cor (especialmente acrescentar vermelho). A identidade visual só estará concluída quando houver mudança perceptível e coerente na experiência, não apenas tokens, fonte ou ícones.
- Exigir comparação antes/depois com a prévia real para Home, Avaliação e editor de Notas.
- A Home já tem composição operacional e módulos de dados existentes. Evoluir a hierarquia e a distribuição sem reconstruir gráficos, cálculos, progresso, temperaturas, ranking, alertas, setores ou atalhos que já funcionam.
- O degradê azul-violeta discreto dentro dos cartões foi aprovado como referência de direção; manter exceções semânticas para progresso e alertas. Não transformar todo cartão em gradiente forte.
- Preservar logo e nome “Super Tudo”, navegação e fluxos. Não confundir identidade visual do produto com White Label.
- Inventariar pictogramas por sequência/grupo visual e classificar por contexto; substituir somente ícones funcionais. Preservar emojis em texto/conteúdo do usuário e sinais textuais de estado.
- A identidade deve ser consistente também nos submenus, listas, formulários e telas internas, não só no cabeçalho ou nos atalhos.
- Critérios visuais permanentes lembrados das conversas: paleta escura baseada em `#111827`/`#1B2637`, azul `#8AB4F8`, violeta `#A99BFF`, degradê azul-violeta sutil; bordas translúcidas em vez de contornos hexadecimais sólidos que briguem com o fundo; em cartões aninhados, raio interno = raio externo menos o padding. Evitar camadas CSS repetidas: consolidar na regra efetiva, sem apagar variantes necessárias a breakpoints.
- A proposta precisa parecer produto profissional, não template genérico de IA. Não alterar regras de negócio, permissões ou sincronização durante o redesign.
- Aprovação visual do usuário ainda é obrigatória antes de merge/publicação.

#### 2. Rotina, cadastro, permissões e sincronização — issue #370

- A correção preventiva de IDs de checklist obsoletos foi commitada e coberta por testes, mas a funcionalidade completa continua **sem validação prática**.
- Testar o ciclo completo: atribuir modelo no cadastro, remover chip/modelo, salvar, atualizar a página e entrar como funcionário; atribuição removida não pode reaparecer.
- Funcionário deve ver atividades individuais atribuídas, não o modelo inteiro; cada atividade precisa apresentar nome/horário e abrir detalhes com instruções, foto obrigatória e prazo/horário limite quando configurados.
- Líder/encarregado deve acompanhar e marcar subordinados conforme os vínculos e permissões reais. Gerência/supervisão deve ver os níveis inferiores e marcar suas próprias atividades. Master/Admin deve ter visão compacta por pessoa (nome + concluídas/total), expandindo uma pessoa por vez; admin não recebe rotina automaticamente sem atribuição/criação.
- Confirmar isolamento de ocorrências por executor; marcação individual não pode tentar gravar modelos administrativos. Preservar histórico concluído ao remover atribuições.
- Testar perfis distintos (funcionário, encarregado/líder, gerente/supervisor, Admin e Master), troca de usuário no mesmo aparelho, duas abas, dispositivos diferentes, offline/online e reconexão.
- Confirmar que as alterações feitas por funcionário/encarregado aparecem no painel de gestão sem refresh manual e que marcações permanecem concluídas após reload.
- Investigar fila antiga e respostas por operação (`applied`, `forbidden`, `conflict`, `error`); HTTP 200 de `sync_push` isoladamente não prova que a operação foi aplicada. A auditoria recente ainda não comprovou o resultado interno por operação.
- Não apagar filas persistidas nem dados; não ampliar permissões/RLS, alterar migrations ou contornar validações sem diagnóstico e autorização.
- Requisitos de experiência lembrados: painel inferior de detalhes alto e utilizável no celular; listas compactas por pessoa; acordeão de edição dentro do mesmo painel, um editor aberto por vez; ao salvar, abrir o próximo; preservar posição de rolagem ao copiar itens; seletor de horário com ação “Salvar” e sem fechar/perder valor por padrão; feedback de conclusão discreto sem piscar a tela inteira.
- Atribuições removidas não podem ressurgir após login/refresh; divergências históricas de quantidade de atividades entre funcionários (ex.: 22 atribuídas a Murilo versus 16 esperadas para outro funcionário) precisam ser verificadas com dados de teste e vínculo do executor, não corrigidas por filtro visual.
- A issue #370 permanece aberta até cumprir os testes práticos e a sincronização.

#### 3. Sincronização e armazenamento local — issue #351

- Os testes automatizados agora cobrem `QuotaExceededError` e `SecurityError`, preservação da fila anterior e pausa de novas gravações; run 47359353108 passou.
- Permanecem pendentes: quota/armazenamento cheio no navegador real, falha real de `localStorage`, JSON inválido/estrutura incompleta, confirmação de que nenhuma operação é enviada sem persistência local, rollback visual/dados, recuperação após restaurar armazenamento, duas abas, troca de usuário/sessão e repetição em Android/Chrome.
- A revisão identificou ausência de coordenação comprovada por `storage` event/`BroadcastChannel`; duas abas concorrentes continuam uma lacuna aberta. Não improvisar escrita concorrente em localStorage nem integrar o protótipo IndexedDB da PR #212 sem decisão arquitetural.
- Nunca anunciar sincronização antes de confirmar persistência; não apagar/substituir fila durável em falha; não fazer retry cego nem sobrescrever estado mais recente.

#### 4. Bloco de Notas — issues #358 e #184

- A PR #369 contém parte do redesign do mural compacto, metadados, ações com rótulos/menu e filtro de cores mais discreto. Não declarar o módulo pronto sem validação móvel.
- Testar Android/Chrome: abrir mural, abrir nota, editar, salvar, voltar e reabrir; testar título/placeholder e editor colorido, toolbar, paleta, checklist/desenho, filtros, notas fixadas, arquivadas e lixeira; verificar ações e alvos de toque em telas estreitas.
- Testar navegação entre mural/editor/outras telas, falha controlada na primeira carga de `notes.js` e fallback, rascunho offline, fechar/reabrir, reconectar e sincronizar entre usuários/dispositivos.
- Preservar salvamento, compartilhamento, permissões, cores, lixeira, dados e mecanismo de armazenamento. Não adicionar CSS duplicado ao título sem reproduzir o defeito no Chrome/Android.
- A issue #184 exige registrar versão, navegador, resultado e stack trace quando houver falha. Continua aberta.

#### 5. Setores e subsetores — issue #349

- A modelagem e os cálculos básicos já existem: múltiplos `sectorIds`, subtotais e consolidação sem duplicidade; não reimplementar.
- Falta concluir/validar a experiência de seleção em cascata no cadastro: pai marcado/desmarcado/indeterminado; clique no pai indeterminado seleciona todos; filhos podem ser escolhidos individualmente; setor sem filhos permanece seleção simples.
- Testar qualquer cargo/função com múltiplos setores e subconjuntos diferentes; cadastro novo e edição antiga; salvar/recarregar/sincronizar; subtotais e total consolidado sem duplicidade.
- A issue está marcada para depois dos blocos prioritários; não iniciar isoladamente se a modelagem compartilhada ainda tiver dependência.

#### 6. Segurança e operações — issue #359

- Token de relatórios de erro: verificar o 403 do fluxo `bug-reports`, confirmar token com Issues: Read/Write e Metadata: Read, atualizar o secret `GITHUB_TOKEN` somente no painel do Supabase e testar criação/comentário sem expor o token.
- Supabase Auth: a proteção contra senhas vazadas aparece como warning no projeto de teste; avaliar efeito e habilitar somente com ação explícita no painel após conferir documentação e impacto.
- Não expor tokens, não mudar secrets automaticamente e não revogar EXECUTE de `sync_pull`/`sync_push` sem auditoria específica.
- Ambos os itens exigem ação no painel/segredos e confirmação do usuário; não são tarefas que possam ser consideradas feitas por alteração no frontend.

#### 7. White Label — issue #364 (adiado)

- Continuar adiado por decisão do usuário. Não renomear o app nem iniciar multi-tenant/branding dinâmico até solicitação explícita.
- Manter “Super Tudo” durante o desenvolvimento; o nome comercial futuro não foi decidido.

#### 8. Estoque e Gestão

- Requisito histórico lembrado: Gestão deve oferecer acesso ao Estoque/histórico de itens; histórico de vencidos/avariados permanece em Gestão.
- Há também intenção anterior de revisar registros, filtros e histórico do Estoque. Contudo, o documento e o escopo mais recente registram **Estoque adiado/não iniciar agora**. Preservar o requisito para retomada, mas não iniciar trabalho de Estoque até o usuário reautorizar.
- A auditoria recente de Gestão incluiu Equipamentos, Conferências, Estoque, Lançamentos e listas; a validação funcional dos formulários de Conferências ainda não foi concluída. O próximo exame de Conferências deve descobrir os nomes e fluxos reais no código, sem assumir nomes de funções pesquisados anteriormente.

#### 9. Calendário e navegação da Rotina

- Calendário semanal/mensal existente deve ser validado, não reconstruído: semana compacta de domingo a sábado, indicadores por dia, Hoje, Nova atividade, detalhes e navegação.
- Reproduzir perda de atividades após atualização e comportamento de expansão/arraste do painel inferior (parada em torno de 92%, sem efeito mola exagerado) se ainda ocorrer.
- Navegação inferior: tocar novamente no menu atual deve retornar à raiz daquele menu e limpar a pilha/subtela anterior; preservar a regra de não exibir tela “Bem-vindo” e não reintroduzir loop de “verificando sessão”.
- Corrigir flashes globais periódicos durante sincronização; feedback de sync deve ser localizado e discreto.

#### 10. Prevenção de perdas — contexto operacional, não confundir com pendência de código

- O usuário solicitou estruturar um processo temporário de prevenção de perdas no supermercado, sem assumir sozinho uma carga operacional inviável. Contexto: VR Master registra perdas/avarias/trocas; triagem e destinação precisam de organização, validação e acompanhamento dos setores.
- A proposta de checklists recorrentes e acompanhamento compartilhado pode usar o módulo Rotina, mas não deve ser marcada como concluída até que o fluxo de Rotina esteja validado.
- Não misturar esse processo com a prioridade atual da PR #369 nem criar módulos sem autorização.

### Ordem de retomada após esta reconciliação

1. Conferências: inspecionar o formulário e o fluxo real de criação/edição/importação/salvamento; corrigir somente defeitos reproduzíveis, com testes.
2. Concluir a auditoria estrutural da Home e a proposta visual de #371, harmonizando #350 e #358; apresentar preview comparativo antes/depois para aprovação.
3. Validar os testes práticos de Rotina e capturar a resposta interna de `sync_push` por operação.
4. Executar o roteiro de navegador real para #351 e #184; documentar Android/Chrome separadamente do CI.
5. Retomar seleção tri-state de setores (#349) após os blocos prioritários.
6. Manter #359 dependente de ação explícita no painel de segurança/secrets; manter #364 e Estoque adiados.

### Regra reforçada para toda conversa futura

- Antes de dizer “continue”, reler esta seção e consultar as issues abertas; depois conferir o código/CI da branch.
- Ao concluir cada bloco, atualizar este documento **na mesma branch**, com data, arquivos, commit, testes, preview, limitações e próximo passo. Atualizar a issue correspondente com a evidência.
- Toda solicitação antiga recuperada deve ficar classificada como: concluída com evidência, parcialmente implementada, pendente de teste manual, bloqueada por decisão/ação do usuário ou adiada.
- Não usar “CI passou” como sinônimo de “está pronto”; não afirmar que conversas inteiras foram lidas literalmente quando a recuperação é baseada em histórico disponível, memórias e issues.


## Retomada — Conferências — etapa 1: mapeamento do fluxo real — 04/12/2026

- Reaberto o trabalho pela ordem registrada na reconciliação.
- Conferido o arquivo principal index.html da branch. O módulo de Conferências está implementado no próprio arquivo principal (não em um módulo separado com os nomes inicialmente presumidos).
- Identificados no código os fluxos reais: impConf() (importação de conferências por XLSX/XLS/CSV), confMetaArquivo()/confRemMeta() (metadados de remarcação e data do arquivo), confListsHTML()/confListDetail() (listas e detalhes), confListDel()/confListDelItem() (exclusões), cfDraftable()/cfElegivel()/cfView()/cfD()/cfApply()/cfSet()/cfSetDirect() (rascunho e marcação de itens), cfAssign() (atribuição dos itens não encontrados), cfRupDirect() (integração com ruptura), além de impXL() (importação de planilhas de lançamentos de perdas/avarias, fluxo distinto).
- A importação impConf() lê linhas via readRows(), procura colunas equivalentes a descrição/produto/nome, código, EAN, preço, quantidade, lote e validade; cria a conferência com uid(), guarda metadados do arquivo e chama save(). A tela oferece listas importadas e exclusão de lista/produto.
- A primeira busca por nomes de função não encontrou os símbolos porque a nomenclatura inicialmente tentada não correspondia ao código real. Nenhuma conclusão de defeito foi tirada dessa busca.
- Resultado desta etapa: mapeamento inicial concluído; nenhuma alteração de código, dado ou permissão foi feita. Ainda não há teste de navegador nem evidência de defeito reproduzido.
- Próxima etapa: examinar o ciclo completo de renderização/abertura da conferência, edição de status, atribuição, salvamento e importação, incluindo as implementações de save() e readRows(), para identificar riscos concretos e montar testes direcionados antes de corrigir qualquer coisa.


## Retomada — Conferências — etapa 2: auditoria do importador e gravação — 04/12/2026

- Examinados os fluxos de abertura e edição: rConfOpen()/rConfOpenBase(), cfSet(), cfSetDirect(), cfD(), cfSave(), cfCancel(), cfBack(), cfAssignD(), cfAssign(), cfRupDirect(), além de readRows(), csvObjs() e ensureXLSX().
- Confirmado que save() retorna true somente após gravar o estado local e iniciar a sincronização; em falha de localStorage retorna false e informa que nada foi gravado. Há fluxos de importação/edição que respeitam esse retorno (por exemplo impXL()), mas impConf() chama save() e, independentemente do resultado, muda V.cfO/V.rs e renderiza a conferência. Isso permite apresentar a conferência recém-importada na sessão mesmo quando a persistência local falhou. O comportamento precisa ser corrigido sem perder a prévia nem anunciar sucesso.
- Identificada uma limitação objetiva em csvObjs(): o texto é dividido em linhas antes de interpretar aspas; portanto, quebras de linha dentro de campos entre aspas não são preservadas. O parser também alterna o estado de aspas a cada aspas encontrada e não trata explicitamente o escape CSV de aspas duplicadas (""). Como readRows() compartilha esse caminho entre importação de conferências e importação de registros, a correção precisa manter compatibilidade com ambos.
- readRows() não define tratamento próprio para FileReader.onerror nem captura falhas de XLSX.read()/sheet_to_json(); ensureXLSX() trata apenas falha ao carregar o script. O usuário pode ficar sem retorno útil em arquivo inválido ou erro de leitura. Confirmar tratamento e cobertura antes de alterar.
- Não foi alterado código nesta etapa. Os achados são de inspeção estática direta; ainda falta teste automatizado de parser/importação e simulação de falha de armazenamento no fluxo específico de Conferências.
- Próxima ação: implementar parser CSV com suporte a aspas escapadas, delimitador vírgula/ponto e vírgula, CRLF/LF e quebra de linha dentro de campo; tornar impConf() condicional ao retorno de save(), com restauração do snapshot/estado da conferência em falha sem descartar o arquivo já lido; acrescentar testes de regressão e revisar tratamento de erro de leitura. Preservar XLSX/XLS e importação de perdas que compartilha readRows().


## Retomada — Conferências — etapa 3: correção do CSV e persistência de importação — 04/12/2026

### Alterações realizadas

- index.html: substituído csvObjs() por parser CSV com leitura caractere a caractere, preservando quebras de linha dentro de campos entre aspas, delimitadores vírgula/ponto e vírgula, BOM UTF-8, CRLF/LF, aspas duplicadas escapadas e validação de aspas não fechadas.
- index.html: readRows() agora trata erros síncronos de interpretação CSV/XLSX, falha de FileReader e ausência de primeira aba válida; mensagens informam que a leitura falhou sem criar uma conferência parcial.
- index.html: impConf() agora verifica o retorno de save(). Se a gravação local falhar, remove apenas o registro recém-criado da lista em memória, não abre a conferência nem apresenta sucesso, e informa que o usuário deve liberar espaço/verificar armazenamento e importar novamente. Não toca em conferências anteriores.
- Criado scripts/test-csv-import.mjs com testes para BOM, delimitadores, separador dentro de campo citado, aspas duplicadas, campos com quebra de linha, CRLF, vírgula dentro de campo, aspas não fechadas e arquivo vazio.
- package.json: o comando check:imports agora executa também test-csv-import.mjs.

### Commits desta etapa

- Parser CSV e tratamento de leitura: ceb875d46cc207fc7da4221cf98fe6b56231b788.
- Falha de persistência em impConf(): 1cf563d18a7ecf056c47e5bb292b5a7a3bc67025.
- Teste automatizado do parser: f03e0d0636076eab7447a79e48f1f820211a926f.
- Integração do teste em check:imports: 9d4210fe36b100858b41a93df0015ecd7088b311.

### Validação e limites

- O teste de regressão foi adicionado ao pipeline check:imports; o resultado do CI do HEAD consolidado ainda precisa ser consultado.
- A leitura de XLSX/XLS mantém a biblioteca e o fluxo existentes; agora captura erros de leitura e valida a primeira aba, mas ainda precisa de teste com arquivos reais no navegador.
- Não foi possível executar aqui um navegador Android/Chrome nem simular quota cheia no aparelho. A falha de save() foi tratada no fluxo de importação, mas a edição de status/atribuição em conferências existentes (cfSetDirect(), cfAssign(), cfSave()) ainda precisa de uma auditoria específica de rollback quando localStorage falha.
- Nenhum dado real, migration, permissão, secret, main ou produção foi alterado.
- Próximo passo: consultar o CI no HEAD atual; se aprovado, auditar o rollback das marcações e atribuições de Conferências sob falha de persistência, sem ampliar o escopo para Estoque.


## Retomada — Conferências — etapa 4: teste do parser e auditoria de rollback — 04/12/2026

- Executada validação isolada em Node da lógica do parser atualizado: 5 grupos de cenários passaram (BOM/delimitador e campos citados; aspas duplicadas; quebra de linha dentro de campo; separador dentro de campo; aspas não fechadas/arquivo vazio). O arquivo scripts/test-csv-import.mjs registra esses cenários para o pipeline.
- Consultado o GitHub Actions para o HEAD atual fffeef1533ab28b686d4e1557ba2fe370e86c52e: não há runs associados ao evento pull_request nem push até a consulta. O status combinado também não retornou checks. Portanto, o CI do HEAD atualizado está **pendente/não executado**, não aprovado. A PR informa mergeable, mas isso não substitui CI.
- A auditoria ampliada encontrou outros fluxos de Conferências que ignoram o retorno booleano de save(): cfSetDirect(), cfRupDirect() e cfAssign() alteram dados e redesenham a tela mesmo quando a gravação local falha. Esses caminhos podem exibir uma marcação/atribuição que não foi persistida.
- cfSave() já condiciona a mensagem de sucesso ao retorno de save(), mas altera S.conf, cria registros auxiliares e pode chamar notify() antes de tentar persistir. Como notify() também inicia envio remoto, um rollback simples depois da falha não seria suficiente para garantir atomicidade. Não alterar esse caminho sem separar efeitos colaterais e testar a ordem de persistência.
- Próximo passo: corrigir os caminhos diretos com snapshot/rollback limitado aos registros da conferência e seus registros auxiliares; manter a seleção em tela se a gravação falhar; acrescentar testes de regressão para o retorno false de save(). Em seguida, tratar cfSave() separadamente, adiando notificações até a persistência local ser confirmada. Não ampliar o escopo para outras áreas.


## Retomada — Conferências — etapa 5: rollback de gravações diretas — 04/12/2026

### Correções realizadas

- index.html: criado confStateSnapshot()/confStateRestore() para preservar/restaurar a conferência e os registros auxiliares de ruptura e etiquetas afetados pelos caminhos diretos.
- cfSetDirect(): agora captura snapshot antes da marcação, restaura o estado se save() falhar e só mantém o novo status quando a persistência local confirma.
- cfRupDirect(): agora reverte a ocorrência de ruptura e o indicador no item se save() falhar.
- cfAssign(): agora verifica save() antes de limpar a seleção; se falhar, restaura os dados e mantém os itens selecionados para nova tentativa.
- Após a edição, conferidas as declarações no index.html: uma ocorrência de cada função confStateSnapshot, confStateRestore, cfRupDirect, cfAssign, cfSetDirect, cfPick, csvObjs e readRows. A conferência evitou deixar definições duplicadas após a substituição dos handlers.

### Testes acrescentados

- Criado scripts/test-conference-persistence.mjs, com cenários de falha em cfSetDirect(), cfRupDirect() e cfAssign(), além de cenário de atribuição bem-sucedida.
- package.json: check:imports executa agora check-imports.mjs, test-csv-import.mjs e test-conference-persistence.mjs.
- Parser CSV teve validação isolada manual dos cinco grupos descritos na etapa 4. Os dois scripts que dependem do index.html e o conjunto completo npm ainda aguardam execução no ambiente de CI/repositório; não marcar como aprovados até obter o resultado.

### Commits desta etapa

- Rollback inicial e handlers diretos: 35a94743ff87b108cf6ba681644fb17f8fc431c7.
- Remoção de duplicidade acidental durante a refatoração: 749830691a35ba3717fc01d9589fb873f1cc5bc0.
- Restauração do handler de atribuição com rollback: 5bffcd5e9385aa74a7a017694b7bdc98bcb51e82.
- Testes de persistência de Conferências: 19df3d64444a215f7ba4424423b257266f79605f.
- Inclusão dos testes no comando check:imports: 94349726a38a3c588613ae02927687662d12f4ad.

### Pendências que permanecem

- cfSave() ainda precisa de tratamento transacional para falha de persistência, especialmente porque etqCheck() e notify() criam efeitos locais/remotos antes do save(). Não basta restaurar arrays depois que a notificação já foi enviada.
- confListDel(), confListDelItem() e impConf() foram avaliadas quanto ao retorno de save(); impConf() já foi corrigida. Exclusões ainda precisam de snapshot/rollback e tombstone só deve ser criado/confirmado de forma coerente com a persistência.
- A leitura XLSX/XLS e o comportamento de erro foram cobertos estaticamente, não testados com arquivos reais no Chrome/Android.
- CI do HEAD atual ainda não retornou runs; nenhuma aprovação de pipeline ou validação móvel deve ser presumida.
- Próximo passo: revisar exclusão de listas/produtos e a gravação em lote de cfSave(), separar notificações da persistência, acrescentar testes e só então encerrar o bloco de Conferências.


## Retomada — Conferências — etapa 6: auditoria de exclusões e tombstones — 04/12/2026

- Inspecionados confListDel(), confListDelItem() e delConf(), além da implementação real de tomb().
- Confirmado que tomb() acrescenta um registro em S.log.dl (fila de exclusão lógica). confListDel() e delConf() removem a conferência e criam o tombstone antes de save(); se a persistência local falhar, o código antigo não restaura a conferência nem remove o tombstone. confListDelItem() também altera a lista em memória antes do save() e não restaura o item se a gravação falhar.
- A auditoria também confirmou que as exclusões usam a mesma fila/tombstone da sincronização; portanto, rollback precisa incluir S.log.dl, além da conferência. Não apagar tombstones antigos nem alterar o mecanismo global.
- Próximo passo: ampliar o snapshot local de Conferências para incluir dl e aplicar rollback aos três caminhos de exclusão, mantendo a tela/seleção no estado anterior quando save() falhar; adicionar cenários de regressão para lista, produto e exclusão da conferência.


## Retomada — Conferências — etapa 7: rollback de exclusões — 04/12/2026

### Alterações realizadas

- confStateSnapshot()/confStateRestore() agora incluem S.log.dl, a fila de tombstones usada pelas exclusões.
- confListDel(): cria a exclusão lógica e tenta persistir; se save() falhar, restaura a conferência e o tombstone, mantendo os identificadores/estado da tela. Só limpa a seleção e fecha a lista após persistência confirmada.
- confListDelItem(): se save() falhar, restaura a lista completa e o produto removido.
- delConf(): aplica o mesmo rollback para a exclusão avulsa da conferência.
- Criado scripts/test-conference-deletions.mjs com casos de falha de persistência para exclusão de lista, produto e conferência, além de um caso de exclusão bem-sucedida com tombstone.
- package.json: check:imports agora inclui os quatro testes de importação/persistência: parser CSV, rollback direto, exclusões e o contrato preexistente de importações.

### Commits

- Rollback de exclusões: c4c182b454bde9b5a7bf85dc01017c0db39c94f9.
- Testes de exclusão: aa0f6bd7555791ca395cca4f2cf5a80617cf7c3d.
- Integração no comando check:imports: 8087e2e36eb3d828dc14ee04a162d9fd7da12ace.

### Limitações

- Testes foram adicionados, mas ainda não executados pelo pipeline do GitHub Actions; não marcar como aprovados.
- cfSave() continua como o maior ponto pendente: mudanças em lote podem alterar conferência, registros de ruptura/etiqueta e notificações antes de save(). A próxima etapa deve separar a criação das notificações do envio remoto e só dispará-las depois de persistência local confirmada.
- Nenhum registro real foi excluído; as exclusões descritas foram apenas revisadas no código e cobertas por testes isolados planejados.


## Retomada — Conferências — etapa 8: persistência em lote e notificações diferidas — 04/12/2026

### Alteração realizada

- index.html: cfSave() agora captura snapshot dos registros de Conferências e dos registros auxiliares (ruptura, etiquetas e tombstones) antes de aplicar o lote.
- index.html: foi introduzido um buffer temporário de notificações durante cfSave(). As chamadas de notify() feitas pela criação de ruptura e por etqCheck() ficam em memória durante a montagem do lote; não criam registros locais de notificação nem iniciam envio remoto antes da confirmação de save().
- Se save() falhar, os registros afetados são restaurados, o rascunho V.cfD permanece disponível para nova tentativa e as notificações pendentes são descartadas. Se a gravação for confirmada, o buffer é liberado e as notificações são criadas/enviadas depois.
- Erros inesperados durante a montagem do lote também restauram o snapshot e mantêm o rascunho; o erro é registrado no console e uma mensagem orienta a nova tentativa.
- Criado scripts/test-conference-save.mjs para cobrir rollback do lote, retenção do rascunho, ausência de notificações em falha e criação das notificações somente após sucesso.
- package.json: check:imports inclui também test-conference-save.mjs.

### Commit

- Persistência em lote e notificações diferidas: 8bf3e6512a7496ba853c73f95962637c7071741c.
- Teste de lote: 671775b20b907448ad17fed4aeee012ef389e13f.
- Inclusão do teste no comando check:imports: 69543e8c84b3fa90c17f6fb69815f03693b6fcc2.

### Estado de validação

- A alteração e o teste estão salvos na branch. Ainda não há execução confirmada dos scripts no GitHub Actions nem em navegador; não declarar o bloco aprovado.
- O parser CSV já teve sua lógica exercitada isoladamente em Node; os novos testes de rollback, exclusão e lote ainda aguardam execução no ambiente do repositório.
- Próximo passo: revisão estática final de todas as operações de Conferências que chamam save(), checagem de sintaxe/build e consulta de CI. Depois, se CI passar, documentar que a validação real XLSX/XLS/CSV e Android/Chrome ainda depende de teste manual.


## Retomada — Conferências — etapa 9: fluxos vinculados a pedidos de compra — 04/12/2026

- A revisão final de save() encontrou que o módulo de Conferências também inclui a conferência de pedidos de compra, que sincroniza S.conf e S.pdc.
- pdcPurchaseSave() e pdcPurchaseSet() atualizam simultaneamente a linha da conferência e a linha correspondente do pedido, recalculam o pedido e chamam save() sem rollback.
- pdcConfSet() atualiza a divergência na conferência e chama save() sem rollback.
- pdcConfSave() dispara notify() antes de chamar pdcConfSet(); portanto, a notificação pode ser enviada mesmo se a persistência local da divergência falhar.
- pdcDelete() remove o pedido e a conferência vinculada e só chama R() se save() retornar true, mas não restaura os dados nem os estados de navegação quando a gravação falha.
- Esses fluxos fazem parte da experiência de Conferências e precisam seguir o mesmo contrato: persistência local confirmada antes de notificar, refletir sucesso ou limpar seleção; falha deve restaurar pedido, conferência e estado da tela.
- Próximo passo: ampliar o snapshot para incluir S.pdc; corrigir pdcPurchaseSave(), pdcPurchaseSet(), pdcConfSet()/pdcConfSave() e pdcDelete(); adicionar testes de rollback e de notificação diferida.


## Retomada — Conferências — etapa 10: persistência de pedidos vinculados — 04/12/2026

### Alterações realizadas

- O snapshot/rollback de Conferências foi ampliado para incluir S.pdc, preservando simultaneamente a conferência e o pedido relacionado.
- pdcPurchaseSave(): alterações de status, quantidade, motivo, comprador e recálculo agora são revertidas se save() falhar.
- pdcPurchaseSet(): marcações Comprado/Não comprado/Parcial são revertidas nos dois registros vinculados se a gravação falhar.
- pdcConfSet(): agora retorna booleano e restaura a divergência/metadata quando save() falha.
- pdcConfSave(): a notificação da divergência só é criada depois de pdcConfSet() confirmar a persistência local.
- pdcDelete(): se save() falhar, restaura pedido, conferência e estado de navegação; só limpa os identificadores da tela depois de sucesso.
- Criado scripts/test-conference-purchase-persistence.mjs para os fluxos vinculados e incluído no comando check:imports.

### Commits

- Handlers de pedidos vinculados com rollback: 34eac1aa77ab07fde380570058ab47dfb92a1dbd.
- Testes dos pedidos vinculados: 9d5b06f05aaa855db38a39479211d1111db4b8ec.
- Inclusão no check:imports: 0b277eecfaf0ca5953e0c71b220ce2378a76d906.

### Próximo passo

- Fazer revisão estática consolidada dos fluxos de Conferências e do comando de testes; consultar o estado do CI no HEAD final.
- Não considerar o módulo encerrado até que o CI execute os novos scripts e que importações/edições/exclusões sejam testadas no navegador real, incluindo Android/Chrome.


## Retomada — Conferências — etapa 11: revisão estática final e CI iniciado — 04/12/2026

- Revisão final do index.html confirmou uma definição ativa de cada handler principal de Conferências e pedidos vinculados: csvObjs, readRows, confStateSnapshot/Restore, cfRupDirect, cfAssign, cfSetDirect, cfSave, confListDel, confListDelItem, delConf, pdcPurchaseSave, pdcConfSet, pdcConfSave, pdcPurchaseSet e pdcDelete. A contagem por busca textual precisa considerar que "async function" contém a expressão "function"; a conferência visual dos trechos confirmou as declarações únicas.
- package.json confirma que check:imports executa o contrato de importação existente e os cinco scripts de regressão adicionados: CSV, persistência direta, exclusões, gravação em lote e pedidos vinculados.
- O GitHub Actions iniciou seis workflows para o HEAD 1fd25e1d3935cad11c0e4de1a4a98ef12426969: Test dependency security remediation, Test Node.js compatibility, Validate login and session restoration, Prepare deployment distribution, Dependency security audit e Validate dependency remediation on Windows. No momento desta anotação, todos os seis ainda estavam em andamento; o build de distribuição estava executando.
- Portanto, o resultado de CI permanece pendente. Ainda não declarar sucesso até consultar as conclusões e logs do build, que inclui check:imports.
- PR #369 permanece draft, aberta, não mesclada; nenhuma publicação em produção foi feita.


## Retomada — Conferências — etapa 12: primeiro CI da rodada e falha de fixture — 04/12/2026

- O CI foi executado no commit de código 1fd25e1d3935cad11c0e4de1a4a98ef12426969 (antes da última atualização apenas documental).
- Passaram: Dependency security audit, Validate login and session restoration e os passos de validação geral executados antes de check:imports.
- O build falhou no passo check:imports, precisamente no primeiro teste test-conference-persistence.mjs. CSV parser e o contrato preexistente de importações passaram.
- Causa observada no log: o snapshot foi corretamente ampliado para incluir S.pdc e S.log.dl, mas os fixtures antigos do teste de rollback direto não inicializavam esses campos. Após o rollback, o helper restaurava pdc:[]/dl:[], enquanto a expectativa comparava com um estado de teste sem essas propriedades. É uma divergência do fixture, não evidência de perda de dados em produção.
- Node.js 24 também falhou/cancelou o build protegido por causa do mesmo erro no comando check:imports; Node.js 22 foi cancelado durante a matriz. A validação Windows ainda estava em andamento na consulta.
- Próximo passo: alinhar os fixtures de teste à estrutura persistida real (pdc, dl, rup e etna inicializados), executar novamente a suíte e confirmar que todos os testes novos passam. Não enfraquecer o snapshot nem remover os campos protegidos para fazer o teste passar.


## Retomada — Conferências — etapa 13: ajuste dos fixtures e nova rodada de CI — 04/12/2026

- Corrigidos os fixtures de scripts/test-conference-persistence.mjs, scripts/test-conference-deletions.mjs e scripts/test-conference-save.mjs para inicializar explicitamente pdc e as filas rup/etna/dl usadas pelo snapshot completo.
- O snapshot de produção foi mantido intacto; não foi removida a cobertura de pedidos vinculados nem de tombstones.
- Commits dos fixtures: 53eb7b5177b0612497fd81fd7d081e3bfad4e652, 3832b18b0a452f4c1a63fdfec5e6219dcdd674f1 e 23b0cb3d862c32b4766e1ccdcbdb202599d7ce5c.
- Uma nova rodada de seis workflows foi iniciada para o HEAD 23b0cb3d862c32b4766e1ccdcbdb202599d7ce5c. No momento da consulta, o build de distribuição e os testes Node/Windows ainda estavam em andamento; os workflows de auditoria de dependências, segurança de dependências e contrato de login já haviam concluído com sucesso.
- Resultado dos testes de Conferências permanece pendente até o passo check:imports concluir no build e nas matrizes Node.


## Retomada — Conferências — etapa 14: segundo CI e ajuste do harness de pedidos — 04/12/2026

- Na nova execução, os testes de parser CSV, persistência direta, exclusões e gravação em lote passaram.
- A última etapa de check:imports falhou em test-conference-purchase-persistence.mjs porque o harness extraiu os handlers de pedidos, mas não incluiu as funções reais confStateSnapshot()/confStateRestore() das quais eles dependem. O erro foi ReferenceError no ambiente vm, não falha do fluxo de produção.
- O mesmo erro fez falhar o build e as matrizes Node.js 22/24; os testes anteriores da sequência já haviam passado em ambas.
- Próxima ação: incluir no harness o trecho real dos helpers de snapshot/restore, mantendo os testes de regressão; depois consultar novamente o CI. Não substituir os helpers por versões simplificadas no teste.


## Retomada — Conferências — etapa 15: harness de pedidos corrigido e CI reexecutado — 04/12/2026

- O teste de pedidos vinculados foi corrigido para extrair os helpers reais confStateSnapshot()/confStateRestore() do index.html antes de executar pdcPurchaseSave(), pdcConfSet(), pdcConfSave(), pdcPurchaseSet() e pdcDelete(). Isso remove a dependência ausente identificada no CI anterior.
- Commit do ajuste: 0bd39d10f0af245cf08443c3bd87995c50653b7f.
- Nova execução detectada para o commit: build do evento push (run 47421828936) e builds do evento pull_request (run 47421837173), além da validação de login (run 47421837098). Na última consulta, os builds estavam instalando dependências; check:imports ainda não havia começado.
- Resultado do bloco de Conferências permanece aguardando CI. Não mesclar nem publicar até a confirmação final.


## Retomada — Conferências — etapa 16: suíte de importação aprovada — 04/12/2026

- Nos runs 47421828936 (push) e 47421837173 (pull_request), o passo "Check CSV imports and duplicate protection" concluiu com sucesso.
- Isso confirma que, no ambiente do GitHub Actions/Node, passaram em sequência: check-imports.mjs, test-csv-import.mjs, test-conference-persistence.mjs, test-conference-deletions.mjs, test-conference-save.mjs e test-conference-purchase-persistence.mjs.
- O build protegido Cloudflare ainda estava em execução na última consulta; não declarar o workflow completo aprovado até a conclusão.
- O teste de compatibilidade/login concluiu sucesso no run 47421837098.


## Retomada — Conferências — etapa 17: CI final aprovado — 04/12/2026

- A rodada final do HEAD de código/documentação fa00494e28a1e0a9512e0d2a925b33bedd31702c concluiu com sucesso os seis workflows:
  1. Dependency security audit — run 47421952760.
  2. Test Node.js compatibility (Node.js 22 e 24) — run 47421952938.
  3. Validate dependency remediation on Windows — run 47421952738.
  4. Validate login and session restoration — run 47421952865.
  5. Test dependency security remediation — run 47421952928.
  6. Prepare deployment distribution — run 47421952724 (PR) e run 47421939767 (push).
- No workflow de distribuição, check:imports passou incluindo os seis scripts/contratos; o build protegido Cloudflare foi gerado e verificado; a configuração foi validada sem publicação; a prévia isolada foi implantada; upload da distribuição protegida e da prévia de hierarquia de setores concluídos.
- A etapa "Deploy protected distribution to Cloudflare Workers" foi **skipped**. Não houve deploy de produção.
- O resultado confirma CI/build e preview isolado, não substitui teste manual de arquivos XLSX/XLS/CSV no Android/Chrome nem teste de falhas reais de armazenamento no aparelho.
- PR #369 continua draft e não mesclada. Próximo passo funcional: executar teste manual de Conferências com arquivos representativos e validar o estado da prévia; depois retomar a Home/identidade visual (#371/#350) conforme a ordem consolidada.


## Retomada — Conferências — etapa 18: confirmação da rodada do HEAD documental — 04/12/2026

- Após o commit documental 701220b386d9d668b13f7ec6780842e6433d4b8f, o GitHub executou novamente os workflows da PR.
- Os seis workflows do HEAD documental concluíram com sucesso: Dependency security audit (47422131118), Test Node.js compatibility — Node 22 e 24 (47422131031), Validate dependency remediation on Windows (47422131037), Validate login and session restoration (47422131098), Test dependency security remediation (47422131226) e Prepare deployment distribution (47422131054).
- O build executou check:imports, build protegido, verificação da distribuição e preview isolado com sucesso. O deploy protegido para produção permaneceu skipped.
- Assim, tanto o HEAD de código fa00494e28a1e0a9512e0d2a925b33bedd31702c quanto o HEAD documental 701220b386d9d668b13f7ec6780842e6433d4b8f tiveram CI/build aprovados.
- A validação manual Android/Chrome com arquivos reais continua pendente; CI não substitui esse teste.
