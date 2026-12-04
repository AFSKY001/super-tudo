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
- HEAD registrado nesta atualização: `ec1356c06a5f72a71fcf8ab3e37e00fb6342906e`.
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
