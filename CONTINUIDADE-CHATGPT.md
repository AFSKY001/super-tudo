# Continuidade do Super Tudo — ChatGPT

**Atualizado em:** 2026-12-04  
**Repositório:** `AFSKY001/super-tudo`  
**Branch de referência:** `main`

## 1. Ponto de partida confirmado no GitHub

- Repositório público e acessível; branch padrão `main`.
- O arquivo `CONTINUIDADE-CHATGPT.md` não existia na raiz de `main` no momento da retomada (consulta retornou 404). Este documento passa a ser o ponto de continuidade versionado.
- Último commit consultado: `679868ff2c58ad50a0343d5df38fb28b13f336e6` — testes de fallback do módulo de anotações, em 2026-12-03.
- Commits imediatamente anteriores incluem consolidação dos testes de Rotina, validação de tipagem da Edge Function de relatórios e proteções da fila de sincronização.
- Versão declarada em `package.json`: **3.75.36**; Wrangler fixado em **4.169.1**. Não alterar versão/cache sem mudança real do artefato publicado.
- `index.html` tem aproximadamente 1,05 MB e concentra CSS e boa parte do JavaScript protegido/ofuscado. Evitar substituições em massa ou regex sem delimitação e testes.
- `AGENTS.md` e `docs/UI-DESIGN-SYSTEM.md` são as regras obrigatórias de implementação. Foram lidos nesta retomada.

## 2. Regras visuais aprovadas e obrigatórias

- Uma única identidade visual global; não criar estilos exclusivos quando houver componente/token compartilhado.
- Reutilizar tokens semânticos, manter tema claro/escuro, mobile/desktop, acessibilidade e movimento reduzido.
- Cartões usam o contrato global: padding 16px; cartão aninhado 12px; raio 16px; margem vertical 9px; sombra e superfície via tokens.
- Em cartões aninhados, o raio interno deve respeitar a geometria do cartão externo e seu padding; bordas não devem competir com o fundo. Preferir borda sutil/translúcida compatível com o tema, sem cores sólidas arbitrárias.
- Controles: altura global de botão 42px, chip 36px, campo 44px.
- Movimento global curto e funcional; não usar animação contínua decorativa nem causar piscadas periódicas.
- Não adicionar camadas de CSS no fim do arquivo para encobrir regras antigas. Corrigir a origem compartilhada e limpar somente duplicações comprovadas, preservando cascata, temas e breakpoints.
- Não alterar autenticação, permissões, sincronização, dados ou regras de negócio durante correção apenas visual.
- Merge no GitHub não prova publicação no Cloudflare; verificar deploy ativo e versão servida separadamente.

## 3. Trabalho técnico já protegido no repositório

Confirmado por arquivos e commits consultados:
- `scripts/check-ui-standards.mjs` valida contratos globais de UI, tokens, navegação, acessibilidade e duplicações CSS comprováveis.
- `build:deploy` executa verificações de versão, UI, performance, navegação, notificações, sincronização, hierarquia de setores, Rotina, service worker, seletores, receitas, notas e importações antes do build protegido.
- Testes automatizados de sincronização e Rotina foram consolidados recentemente.
- A checagem de CSS diferencia duplicação integral de seletor repetido por tema, estado, media query ou cascata; não remover repetições apenas por contagem.
- A documentação de auditoria registra que o JavaScript principal é ofuscado e que refatoração ampla exige fonte legível/testável.

## 4. Pendências funcionais e de produto trazidas das conversas

Manter no backlog; não considerar concluídas apenas porque existem verificações estáticas:
- **Identidade visual:** conferir os demais menus e submenus, não apenas Painel/Dashboard; aplicar os mesmos cartões, cabeçalhos, campos, botões, filtros, espaçamentos, ícones e estados. O usuário relatou que a identidade ainda não estava consistente e que uma atualização anterior só acrescentou vermelho.
- **CSS:** continuar auditoria por grupos pequenos e seguros; remover somente regras comprovadamente obsoletas/duplicadas; não empilhar overrides. Validar resultado visual em claro/escuro e mobile/desktop.
- **Painel:** preservar a referência aprovada com degradê discreto dentro dos blocos, sem copiar literalmente nem alterar o comportamento.
- **Cartões:** manter o raio dos cartões internos coerente com o raio externo menos o padding; bordas sutis/translúcidas que não briguem com o fundo.
- **Rotina:** verificar atribuições individuais e contagem por funcionário; resolver divergência histórica em que um usuário via 22 atividades quando 16 eram suas e 22 pertenciam a outro colaborador; testar perfis/níveis e liderança marcando atividades de subordinados; garantir que exclusões não retornem após refresh/login; revisar erros de permissão e fila não confirmada.
- **Rotina — experiência:** editor de checklist em acordeão dentro da mesma folha, um aberto por vez e avançando após salvar; preservar rolagem ao selecionar atividades; seletor de horário com ação Salvar; calendário compacto e restauração da expansão/rolagem; atualização em tempo real sem piscar a tela.
- **Setores:** múltiplos setores principais por pessoa, subcategorias e totais agregados; seleção pai/filho com estado indeterminado.
- **Navegação:** reabrir item da barra inferior deve limpar pilhas/telas internas antigas; conferir rótulos e ícones padronizados.
- **Gestão:** manter acesso claro ao Estoque/histórico de itens; históricos de vencidos e avariados permanecem em Gestão.
- **Ajustes:** remover opções/configurações duplicadas e textos legados de Cronograma; o modelo vigente é Rotina.
- **Login/sessão:** evitar loop de login/verificação e tela intermediária de boas-vindas; preservar o contrato de sessão existente.
- **Rodapé/créditos:** remover atribuição pública ao autor conforme pedido anterior, sem apagar avisos legais necessários sem revisão.

## 5. Restrições de segurança e execução

- O usuário ainda não tinha dados reais cadastrados no sistema quando informou isso; mesmo assim, não apagar dados ou armazenamento como atalho.
- Não mexer em produção/Supabase, permissões, autenticação ou migrações sem escopo explícito e revisão separada.
- Não afirmar que houve teste visual real, E2E ou publicação se só houver verificação estática/commit.
- Agrupar mudanças relacionadas em blocos maiores quando forem seguras, mas separar alterações visuais de funcionais e manter commits rastreáveis.
- A cada etapa relevante, atualizar este arquivo com o que foi alterado, arquivos, commit, testes e pendências restantes.

## 6. Próxima etapa recomendada

Retomar pela auditoria visual dos módulos e submenus da branch `main`, usando `docs/UI-DESIGN-SYSTEM.md` como contrato. Antes de editar CSS, mapear os blocos e componentes já existentes no `index.html`; escolher um grupo de componentes compartilhados, corrigir a origem e validar com `npm run check:ui` e os testes aplicáveis. Não publicar automaticamente sem confirmar build e deploy.


## 7. Atualização executada em 2026-12-04 — cartões aninhados

- Commit `f7a0e04b151f17176cde3e3e1d9c545832d9d377`: o seletor de cartões internos passou de `.page-content .c .c` para `.c .c`, tornando a regra global. Padding interno permanece em `--ui-card-nested-padding`; raio agora deriva de `max(0px, calc(var(--ui-card-radius) - var(--ui-card-nested-padding)))`; borda usa `color-mix(in srgb, var(--bd) 58%, transparent)`.
- Commit `6842f033c57cb2e90efd083b4d2e729de343077`: documentada a regra e a razão geométrica (16px de raio menos 12px de padding = 4px no padrão atual).
- Commit `aaf018040caa6ade4822baf0e6d218047a1ef937`: adicionadas verificações estáticas para impedir regressão do raio derivado e da borda translúcida.
- Os três arquivos foram relidos na branch `main` após as gravações. **Ainda não foi executado o pipeline npm nem uma validação visual em navegador**; não declarar a mudança como testada visualmente ou publicada.
- Próxima ação: validar `npm run check:ui` e `npm run build:deploy` em ambiente com dependências instaladas; depois conferir cartões aninhados em módulos diferentes, tema claro/escuro, celular e desktop. Só então seguir para o próximo grupo de CSS.


## 8. Revisão ampliada das conversas e do GitHub — 2026-12-04

Esta seção corrige a primeira versão do checkpoint, que não continha toda a situação operacional. A revisão cruzou o contexto recuperável das conversas anteriores, as issues abertas e as PRs do repositório. O conteúdo abaixo distingue implementação em código, validação automatizada, teste manual e decisão adiada.

### 8.1 Situação real de branches e PRs

- **PR #369 — aberta, draft:** `integration/mainline-ui-notes-20261203`, baseada no commit `679868ff2c58ad50a0343d5df38fb28b13f336e6`. É a linha de integração das mudanças de identidade visual, Avaliação, Bloco de Notas e atribuições individuais da Rotina. Não está integrada à main. O corpo da PR exige workflows novamente contra a main, preview isolado e testes práticos da issue #184; não publicar em produção.
- PRs #368, #367 e #366 foram fechadas sem merge; suas mudanças foram portadas/reconciliadas na #369. Não reabrir nem tentar mesclar o histórico divergente antigo.
- PR #363 (fallback runtime de Notas), #362 (consolidação de testes da Rotina) e #360 (type-check da Edge Function bug-reports) estão integradas à main.
- A PR experimental #365 de identidade dinâmica por organização foi fechada sem merge. White Label continua adiado.
- A main recebeu, depois do commit-base da #369, commits diretos de documentação e cartões aninhados em 04/12/2026: `75dc33d6d898226a72798cb53668b804aa343333`, `f7a0e04b151f17176cde3e3e1d9c545832d9d377`, `6842f033c57cb2e90efd083b4d2e729de343077`, `aaf018040caa6ade4822baf0e6d218047a1ef937`, `10778be626dea7c871860dc74acd3969cfabf006`. Antes de atualizar a PR #369 ou criar outra integração, comparar novamente sua base com a main atual e evitar sobrescrever estes commits.

### 8.2 Issues abertas confirmadas (04/12/2026)

1. **#371 — Redesign da tela inicial e experiência dos módulos.** A tela inicial precisa mudar de composição/hierarquia, não apenas de cor. Entregar comparativo real antes/depois da Home, Avaliação e editor de Notas; preservar navegação, dados, ações e permissões. Preview Android/Chrome e desktop, contraste e aprovação do usuário antes de merge/publicação.
2. **#370 — Rotina: atribuições individuais, persistência e sincronização.** Issue aberta identificada pela busca com título `[Rotina] Corrigir atribuições e atividades individuais, persistência e sincronização`; manter referência pelo título até confirmar seu número. Testar atribuir/remover modelos no cadastro, salvar/recarregar/login, funcionário vê somente suas atividades, líderes marcam subordinados, progresso Master/Admin, detalhes com foto/prazo/instruções, atualização entre usuários, offline/online, fila antiga e troca de usuário. A branch #369 já contém parte da implementação e testes; isso não prova a operação real.
3. **#350 — Identidade visual global.** Continua aberta. A paleta, fonte e alguns ícones não bastam; é necessário demonstrar composição e linguagem visual coerentes em Home, Avaliação e Notas. Vermelho da marca usado com moderação; estados semânticos independentes. Não remover emojis que sejam conteúdo do usuário. A contagem preliminar de 283 caracteres Extended_Pictographic em `index.html` não equivale à contagem final de ícones funcionais; classificar por uso/arquivo/módulo. Antes de publicar, apresentar resumo visual e aguardar aprovação.
4. **#358 — Redesign do Bloco de Notas.** PR #369 implementa parte do mural compacto, título/prévia/metadados, ações rotuladas e filtro discreto. Falta validar em Android/Chrome o campo de título, editor, safe-area/FAB, rolagem, teclado, temas e telas estreitas; preservar busca, filtros, ordenação, fixar, arquivar, lixeira, compartilhamento, salvamento e permissões. Não fechar #184 por CI.
5. **#351 — Sync: persistência local sob quota cheia e falhas reais do navegador.** Issue aberta identificada pelo título `[Sync] Testar persistência local sob quota cheia e falhas reais do navegador`; manter referência pelo título até confirmar o número. Testes automatizados recentes cobrem QuotaExceededError e SecurityError, preservação da fila e pausa de sync. Run 47359353108 passou e houve preview isolado. Ainda falta teste real no navegador/Android, recuperação após restaurar armazenamento, rollback visual/dados, duas abas e troca de usuário. Auditoria não encontrou listener `storage` nem `BroadcastChannel`; não improvisar concorrência em localStorage sem decisão arquitetural.
6. **#184 — Notas: validar abertura, fallback e recuperação offline no Android/Chrome.** Main possui fallback, 62 contratos, testes runtime integrados (#363) e suporte a rascunhos offline via IndexedDB. Ainda falta abrir/editar/salvar/voltar/reabrir, navegar entre telas, simular falha da primeira carga, criar/editar offline, fechar/reabrir, restaurar conexão e sincronizar entre usuários/dispositivos. Registrar versão, navegador e resultado. Não alterar banco/permissões nem publicar produção para esse teste.
7. **#349 — Cadastro: checkbox tri-state e seleção em cascata.** Issue aberta identificada pelo título `[Cadastro] Checkbox tri-state e seleção em cascata de setores e subsetores`; manter referência pelo título até confirmar o número. Não iniciar antes das pendências prioritárias. Base de dados já suporta múltiplos setores/subsetores por qualquer função; cálculos de subtotal/total e deduplicação já existem. Escopo restante é experiência pai/filho marcada/desmarcada/indeterminada, persistência e validação dos indicadores no navegador. Não reimplementar modelagem nem cálculos sem bug reproduzível.
8. **#364 — White Label / multiempresa:** issue aberta, mas explicitamente **ADIADA**. Não implementar identidade dinâmica, renomeação comercial do app nem personalização por organização até solicitação expressa. O nome Super Tudo permanece por enquanto.
9. **#359 — Segurança: token de relatórios e senhas vazadas:** issue aberta. Revisar token GitHub `GITHUB_TOKEN` da Edge Function `bug-reports` (histórico 403; escopo Issues read/write + Metadata read) e proteção contra senhas vazadas no Auth do projeto Supabase de teste. São ações de painel/secrets e exigem autorização explícita; nunca expor token. Não alterar permissões de `sync_pull`/`sync_push` sem auditoria própria.

### 8.3 Requisitos recuperados das conversas que precisam permanecer no backlog

**Rotina — comportamento e interface**
- Modelos são atribuídos no cadastro do funcionário como chips/linhas removíveis; o funcionário vê atividades individuais, não o modelo inteiro.
- Detalhe da atividade em painel inferior com instruções, foto obrigatória e horário/prazo limite.
- Líderes/encarregados e níveis superiores podem marcar atividades dos subordinados conforme a hierarquia; repositor não deve marcar a própria atividade quando a regra de negócio exige validação do líder.
- Visão Master/Admin compacta por pessoa (nome + concluídas/total), uma pessoa expandida por vez; lista clara e painel de detalhes confortável.
- Um usuário pode ter múltiplos setores principais e subsetores; totais dos filhos sobem ao pai sem duplicidade. O tri-state é derivado, não persistido.
- Editor de checklist em acordeão na mesma folha, somente um aberto; após salvar, abrir o próximo automaticamente.
- Seletor de horário precisa ter ação visível “Salvar”; conferir horário inicial indevido 08:00.
- Preservar rolagem ao copiar/selecionar atividades de modelos.
- Calendário em folha inferior: semana compacta domingo–sábado, pontos de status vermelho/azul/verde, ação Hoje e Nova atividade; manter atividades após atualizações e expansão com ponto de parada em torno de 92%.
- Marcação deve atualizar progresso sem recarregar/piscar a tela; feedback discreto de sincronização, conclusão e desfazer.
- Corrigir divergência histórica de 22 atividades exibidas para pessoa que deveria ver 16, sendo as 22 de outro funcionário.
- Não permitir que atribuições excluídas reapareçam após refresh/login; filas antigas de outro usuário não podem contaminar sessão atual.
- Problemas históricos para reproduzir com diagnóstico, não presumir ainda ativos: `routineModels`, `legacy-assigned-checklist`, `forbidden`, `ck|pad`, erros de permissão 15/16/48 e alterações pendentes quando Master e funcionário usam o mesmo aparelho.
- A revisão de 04/12 confirmou que `pExtra()` é chamada em `rPes()` no formulário com acesso total; não tratar a antiga suspeita de ausência dessa chamada como bloqueador atual.

**Navegação e módulos**
- Repetir toque no item da barra inferior deve resetar pilha/tela interna antiga e voltar ao início daquele módulo.
- Padronizar rótulos: Avaliação → Avaliações; Desempenho pode usar rótulo compacto; revisar ícones e navegação inferior sem alterar estrutura aprovada.
- Gestão deve manter acesso claro a Estoque/histórico de itens; históricos de vencidos e avariados permanecem em Gestão. Não há issue de Estoque identificada na lista aberta atual; transformar em item rastreável antes de iniciar.
- Remover Configuração duplicada em Ajustes e todas as referências residuais a Cronograma; o conceito vigente é Rotina.
- Login não deve entrar em loop de “verificando sessão/entrando” nem exibir tela intermediária “Bem-vindo”; manter restauração de sessão.
- Rodapé não deve expor crédito público ao autor conforme pedido anterior, preservando avisos legais necessários.
- Evitar flashes de tela em sincronização periódica; existe commit `a055485` na main para evitar reconstruções desnecessárias, mas confirmar comportamento real.
- Não desativar nem remover a função remota `criar-usuario` como efeito colateral; commit de remoção do código local legado não removeu a função remota, mas preservar e testar o fluxo de criação de usuários.

**Visual / CSS**
- A proposta do Painel com degradê discreto dentro dos blocos foi aprovada como referência; reaproveitar com moderação nos demais módulos, sem copiar literalmente.
- Unificar todos os menus/submenus com a mesma identidade: cabeçalhos, cartões, campos, botões, filtros, espaçamentos, ícones e estados; auditar antes de adicionar novas regras.
- Evitar camadas CSS em cascata e overrides tardios. Corrigir a regra original e remover somente duplicações comprovadas no mesmo contexto de cascata.
- Cartões aninhados: raio interno derivado de raio externo menos padding e borda translúcida; regra já implementada/documentada/testada estaticamente nos commits de 04/12.
- Não afirmar identidade visual concluída até o usuário aprovar comparativo real de Home, Avaliação e Notas.

### 8.4 Itens antigos com status que não pode ser confundido

- **Setores/subsetores e hierarquia:** commits e testes indicam que suporte multi-setor, subtotais, totais e deduplicação já existem; falta validação de interface tri-state e casos reais no preview.
- **Flashes de sincronização:** há correção integrada em commit `a055485`; confirmar no dispositivo, não reimplementar sem reproduzir.
- **Rotina:** há consolidação de testes (#362) e commits recentes de hierarquia/setores/autorizações. Isso não equivale a aprovação dos testes reais de atribuição individual, sessão, offline e sincronização.
- **Bloco de Notas:** correção histórica do erro `document` na versão 3.74.67; fallback/runtime e IndexedDB estão presentes. Testes reais da issue #184 continuam pendentes.
- **Estoque:** requisito de Gestão lembrado das conversas, mas não foi encontrado como issue aberta nem incluído na PR #369. Criar/confirmar escopo antes de executar.
- **PRs #342/#345 e tarefas antigas de Gestão/Relatórios/Avaliações:** referências de contexto histórico; não assumir que ainda estão abertas. Reconciliar com a main atual e issues vigentes antes de repetir trabalho.

### 8.5 Próxima ordem de execução sugerida (sem exigir nova decisão do usuário agora)

1. Atualizar/reconciliar a PR #369 com a main atual e conferir seus workflows; manter draft.
2. Concluir revisão da composição visual da Home e módulos (#371/#350), preparar preview comparativo real e pedir aprovação antes de merge/publicação.
3. Executar roteiro de Rotina individual e sync no preview com contas de teste e registrar resultado por perfil; não alterar dados de produção.
4. Executar roteiro Android/Chrome das Notas (#184) e concluir conferência visual do mural/editor.
5. Executar testes reais de persistência local e concorrência de abas; não adicionar mecanismo paralelo sem desenho técnico.
6. Só depois avançar para tri-state, Estoque e segurança operacional conforme escopos e autorizações.
7. White Label permanece pausado até solicitação explícita.

**Regra de manutenção:** toda sessão que fizer progresso deve acrescentar data, commit/PR, arquivos, testes realmente executados, resultado e pendências restantes neste documento. Não marcar teste visual, teste de navegador, migração, deploy ou aprovação como concluídos sem evidência verificável.


## 9. Execução iniciada em 04/12/2026 — auditoria da integração #369

### 9.1 Estado confirmado no início desta etapa
- Documento consultado na `main`: blob `3dfc34598171089287e76d2e4f9ebc88ebc3a58c` (conteúdo com 20672 caracteres).
- PR [#369](https://github.com/AFSKY001/super-tudo/pull/369) permanece aberta e em draft; branch `integration/mainline-ui-notes-20261203`, HEAD `6cc23a90e674df7e9ed9cd185a18816bdcef10ae`, base registrada no PR `679868ff2c58ad50a0343d5df38fb28b13f336e6`.
- O PR declara 509 commits, 26 arquivos alterados, 4219 adições e 394 remoções.
- Comparação da `main` atual com a base antiga do PR: `main` está 7 commits à frente; esses commits são os ajustes de cartões aninhados e a criação/atualização deste checkpoint. A branch da PR e a `main` atual não devem ser mescladas às cegas.
- Comparação direta `main...integration/mainline-ui-notes-20261203` retornou estado `diverged`, com base comum em `679868ff2c58ad50a0343d5df38fb28b13f336e6`, `ahead_by=509` e `behind_by=7`. O contador de commits é incomum frente ao diff de arquivos; validar grafo e endpoint de commits antes de qualquer rebase/merge. O GitHub reportou `mergeable=false`; não assumir que isso, isoladamente, prova conflito textual.
- Diff atual da PR contém 26 arquivos, incluindo `index.html`, `avaliacao.html`, `notes.js`, `routine.js`, design system, contratos de teste e workflows. Há alterações substanciais na Home (756 adições/269 remoções em `index.html`) e testes de dashboard; não descartar nem reimplementar antes de revisão.
- A branch da PR contém também `docs/CONTINUIDADE-CHATGPT.md` (arquivo novo, cerca de 165 KB), enquanto o checkpoint oficial já está na raiz da `main`. Isso cria risco de dois documentos de continuidade concorrentes; decidir depois de comparar conteúdo e histórico. O arquivo oficial permanece `/CONTINUIDADE-CHATGPT.md` na raiz.
- `package.json` da branch da PR está em versão `3.75.64`, com `check:dashboard` e testes adicionais de importação/Rotina; a `main` está em `3.75.36`. Não copiar a versão ou lockfile isoladamente: validar conjunto de mudanças e fluxo de release.

### 9.2 Validações observadas
- Os seis workflows de PR mais recentes para o HEAD `6cc23a90...` terminaram com sucesso: auditoria de dependências, contrato de login/sessão, remediação de dependências, compatibilidade Node, build/distribuição e validação Windows.
- O check de preview Cloudflare `Workers Builds: super-tudo` para esse HEAD também terminou com sucesso. Isso comprova geração/publicação de preview pelo workflow, não validação visual manual em Android/Chrome nem aprovação do usuário.
- Nenhum merge, rebase, deploy de produção ou alteração de dados foi executado nesta etapa.

### 9.3 Próximas ações obrigatórias para reconciliar com segurança
1. Inspecionar o estado real da PR (mergeable_state, checks, comentários/reviews e paginação completa de commits) e identificar por que a comparação aponta 509 commits.
2. Comparar os 7 commits da `main` com os arquivos tocados na PR, principalmente `docs/UI-DESIGN-SYSTEM.md`, `index.html`, `scripts/check-ui-standards.mjs` e checkpoint.
3. Auditar a proposta atual da Home e as regras CSS consolidadas na branch antes de fazer qualquer nova alteração visual; verificar se o progresso mais recente já cobre #371/#350 e se os testes protegem a intenção sem validar apenas strings frágeis.
4. Manter a PR em draft e sem merge até reconciliar o histórico, confirmar todos os workflows e preparar preview comparativo para aprovação visual.
5. Manter somente o checkpoint da raiz como registro oficial; não apagar o documento da branch sem antes preservar e reconciliar seus registros úteis.

**Registro desta etapa:** auditoria remota concluída; nenhum arquivo funcional alterado. A atualização deste documento é o único arquivo a ser modificado nesta etapa. Testes locais não foram executados; os resultados acima são checks observados no GitHub Actions.


## 10. Recuperação do histórico detalhado da branch #369 — 04/12/2026

A auditoria encontrou um segundo arquivo de continuidade dentro da branch da PR: docs/CONTINUIDADE-CHATGPT.md (164.979 caracteres, 1.412 linhas). Ele registra trabalho recente que ainda não estava refletido no checkpoint oficial da raiz. Seu conteúdo foi consultado por seções e comparado ao código/testes da branch. Não remover nem ignorar esse histórico; o checkpoint oficial continua sendo o arquivo da raiz na main.

### 10.1 Trabalho já realizado na branch — não reimplementar sem reproduzir defeito

- **Home / #371:** a Home já recebeu composição operacional própria, com grade responsiva de 12 colunas, resumo/progresso diário, alertas semânticos, indicadores da equipe, setores e acompanhamento operacional; a hierarquia foi dividida em seções como “Resumo de hoje”, “Indicadores da equipe” e “Acompanhamento da operação”. Widgets mantêm ordem personalizada. Há layout para tablet, mobile e telas estreitas; anel de progresso tem rótulo acessível. O teste scripts/check-dashboard.mjs protege composição, semântica, ordem salva, breakpoints, gradientes e estados. Isso é implementação existente, não aprovação visual do usuário.
- **CSS / design system:** a branch já removeu uma camada redundante de acabamento visual (~1,5 KB), consolidou tokens de dimensão (botões 42px, chips 36px, campos 44px), removeu declaração global duplicada do cartão principal, preservou a exceção mobile até 420px e manteve o contrato de cartão aninhado. O teste global protege a regra canônica. Repetições por breakpoint/tema/estado foram mantidas quando intencionais; não apagar por contagem.
- **Avaliação e Notas:** resumo de equipe da Avaliação usa tokens compartilhados e borda translúcida; toolbar do editor de Notas foi simplificada para uma superfície rolável com botão X fixo, sem segunda regra concorrente. Testes protegem os contratos. O mural/editor ainda precisa de validação manual em Android/Chrome.
- **Rotina:** painel de detalhes passou a ter .sheet-body rolável, preservando cabeçalho e ações; CSS legado sem uso foi removido. A reconciliação de atribuições também encerra atribuições de origem person-profile quando o checklist foi removido do cadastro, preservando modelos independentes, extras manuais e histórico. Testes cobrem a origem alternativa.
- **Permissões da Rotina:** matriz de testes do cliente/UI cobre funcionário próprio, encarregado com pessoa da equipe, pessoa fora da equipe, ausência de permissão e perfis de gestão. Isso não substitui a confirmação da resposta real por operação de sync_push/RLS. Não ampliar permissões nem limpar filas.
- **Navegação/menus:** cartões de menus, Rotina, listas e cabeçalhos receberam padronização; foram removidos overrides legados comprovadamente substituídos. Ajustes, Gestão/Lançamentos, linhas de lista, cartões de perfil e busca receberam refinamentos incrementais nas versões 3.75.54–3.75.62. Conferir no preview; não repetir sem reproduzir defeito.
- **Gestão / Equipamentos:** versões 3.75.63–3.75.64 validam que limite tolerável de temperatura seja maior que o ideal e que novos lançamentos usem equipamento existente e temperatura numérica finita. Testes estáticos foram adicionados e CI do HEAD ca27911bec8aea870f18196233c3509a4dfafc28 foi registrado como aprovado. Não reescrever sem bug.
- **Conferências:** o histórico da branch registra correções adicionais em importação CSV, rollback da persistência local, exclusões/tombstones, gravação em lote com notificações diferidas e fluxos vinculados a pedidos de compra. Foram adicionados scripts/test-csv-import.mjs, scripts/test-conference-persistence.mjs, scripts/test-conference-deletions.mjs, scripts/test-conference-save.mjs e scripts/test-conference-purchase-persistence.mjs, incorporados a check:imports. Houve falhas iniciais de fixtures/harness, corrigidas sem enfraquecer snapshot/rollback; a etapa 18 registra que todos os seis workflows do HEAD documental 701220b386d9d668b13f7ec6780842e6433d4b8f passaram, incluindo build protegido e preview. A etapa de deploy protegido para produção foi skipped. Ainda faltam testes manuais com arquivos XLSX/XLS/CSV reais no Android/Chrome.

### 10.2 Evidência atualizada da PR #369 (HEAD 6cc23a90...)

- PR aberta, draft, mergeable_state=dirty, mergeable=false; 509 commits, 26 arquivos, +4.219/-394. A comparação com a main atual retorna diverged, base comum 679868ff2c58ad50a0343d5df38fb28b13f336e6, branch com 509 commits à frente e 7 atrás. Não executar merge/rebase forçado; entender o grafo e os conflitos primeiro.
- Seis workflows mais recentes do HEAD 6cc23a90e674df7e9ed9cd185a18816bdcef10ae passaram: auditoria de dependências (run 47422293693), login/sessão (47422293802), remediação (47422293803), compatibilidade Node (47422293776), build/distribuição PR (47422293798) e Windows (47422293917). O Workers Build de preview também passou. Produção não foi publicada.
- package.json da branch está na versão 3.75.64 e inclui check:dashboard, check:routine-calendar e novos testes de importação; main ainda está na 3.75.36. A versão não pode ser copiada isoladamente: avaliar todos os arquivos e o histórico de release em conjunto.
- O diff da PR inclui docs/CONTINUIDADE-CHATGPT.md (164.979 caracteres) como arquivo adicionado, enquanto a raiz da main contém o checkpoint oficial menor. Há risco de dois registros concorrentes. Antes de encerrar a integração, consolidar as informações úteis deste arquivo no checkpoint da raiz e planejar a retirada/arquivamento do duplicado somente na branch, sem perder histórico.
- Preview isolado conhecido: https://super-tudo-pr369.josealissondos.workers.dev. O sucesso do workflow confirma o preview técnico, não teste visual manual nem aprovação do usuário.

### 10.3 Ordem atualizada — não repetir o que já foi feito

1. Continuar reconciliação técnica da PR #369: compreender por que o histórico aponta 509 commits e mergeable_state=dirty; revisar commits/arquivos que causam conflito e a divergência documental. Não fazer merge/rebase forçado.
2. Como Conferências já recebeu correções de persistência e rollback na branch, não iniciar outro bloco de correções sem antes validar os novos testes/fluxos; primeiro confirmar que a suíte check:imports passou no HEAD atual (os seis workflows recentes passaram) e manter o teste manual com arquivos reais como pendência.
3. A Home já possui redesign estrutural e testes; próximo passo visual é inspecionar o preview real e preparar comparativo antes/depois de Home, Avaliação e Notas para aprovação do usuário. Não redesenhar por cima.
4. Depois executar validação controlada de Rotina/sync e Notas Android/Chrome, registrando os resultados por perfil e dispositivo.
5. Manter #351 (duas abas/quota real), #349 (tri-state), #359 (ações no painel/secrets), #364 (adiado), Estoque (adiado) e prevenção de perdas (contexto operacional) nas respectivas condições já documentadas.

**Registro desta etapa:** recuperado o histórico do checkpoint duplicado da PR e incorporados os resumos de Home, CSS, Avaliação/Notas, Rotina, Gestão e Conferências ao checkpoint oficial. Nenhuma alteração funcional foi feita. O estado e os testes foram lidos do GitHub; não foram executados localmente nesta etapa.


## 11. Divergência visual concreta entre main e PR #369 — 04/12/2026

A comparação dos três arquivos tocados tanto pela main quanto pela PR confirmou que a reconciliação não é apenas de documentação.

- **index.html / main:** o contrato mais recente usa seletor global .c .c, padding var(--ui-card-nested-padding), raio max(0px, calc(var(--ui-card-radius) - var(--ui-card-nested-padding))) e borda translúcida color-mix(in srgb, var(--bd) 58%, transparent). A regra está depois das regras antigas, portanto redefine raio/borda/padding nos cartões internos.
- **index.html / branch #369:** o padrão visual anterior usa seletores mais específicos .page-content .c .c:not(...) e .sheet > .c .c:not(...), token --ui-card-inner-radius (calculado com padding e largura da borda), borda transparente e superfície interna neutra. O teste da branch ainda exige esse contrato e exclusões específicas para o Dashboard.
- **docs/UI-DESIGN-SYSTEM.md:** main documenta o raio como raio externo menos padding e a borda translúcida. A branch documenta contratos anteriores para cartão interno e também cartões de folhas/submenus. É necessário harmonizar texto e exceções, sem deixar dois padrões globais concorrentes.
- **scripts/check-ui-standards.mjs:** main exige diretamente o seletor .c .c, raio derivado e borda translúcida; a branch tem verificações mais extensas do sistema v5, incluindo token --ui-card-inner-radius e seletores de exceção. Os testes precisam convergir para o padrão da main e preservar apenas exceções de contexto realmente necessárias.
- **Interpretação:** o conflito não deve ser resolvido simplesmente adicionando o CSS da main no final da branch. É preciso identificar a ordem efetiva, a especificidade e os contextos de .page-content, .sheet, Dashboard e forced-colors. A preferência do usuário registrada é uma regra global única, cartões internos neutros, raio concêntrico e borda translúcida; não empilhar overrides.
- **Ação segura seguinte:** consolidar a regra de cartões na branch para que .c .c seja a fonte canônica conforme main, preservar superfície neutra e sem sombra somente se isso for parte do padrão de hierarquia já aprovado e não contradisser o novo contrato; alinhar documentação e testes; executar workflows. Não alterar os dados, renderizadores, navegação ou regras de negócio.
- **Estado de merge:** PR #369 continua mergeable_state=dirty. A comparação da main desde a base 679868ff contém 7 commits em 4 arquivos (checkpoint raiz novo, design system, index e verificador). O ponto de cartões é uma sobreposição confirmada; outros conflitos precisam ser consultados depois de corrigir/validar este bloco.
- O checkpoint oficial da raiz foi atualizado e relido após a recuperação do histórico duplicado; commit documental mais recente antes desta seção: 4cb877f1ab8880d58b95e833026365c277e8d909.

**Registro desta etapa:** conflito de contrato visual identificado em código, documentação e testes. Ainda não houve alteração na branch #369; nenhuma mesclagem, rebase ou publicação foi feita. Próximo bloco é a reconciliação do contrato de cartões na branch e sua validação automatizada.


## 12. Reconciliação da regra de cartões — etapa 1: CSS na branch #369 — 04/12/2026

- Alterado somente index.html na branch integration/mainline-ui-notes-20261203.
- Commit: 8a6e924792c9d13fe49b733a332b4184825c4617.
- A regra canônica global .c .c agora usa o mesmo contrato já integrado à main: padding de --ui-card-nested-padding (12px), raio max(0px, raio externo 16px menos padding interno 12px) e borda translúcida color-mix(... 58%, transparent).
- O estilo contextual de cartões aninhados em .page-content e folhas .sheet foi reduzido a margem, superfície neutra --sf e sombra removida. Ele deixou de sobrescrever padding, raio e borda da regra global; também deixou de excluir cartões aninhados do Dashboard.
- O token --ui-card-inner-radius foi alinhado à mesma fórmula (raio externo menos padding aninhado), para componentes específicos da Rotina que o reutilizam.
- A alteração foi aplicada com substituições exatas e checagem de unicidade dos trechos antes da gravação. O arquivo foi salvo na branch; testes ainda não foram executados neste commit.
- Não houve alteração de dados, permissões, autenticação, sincronização, navegação, renderizadores, migrations, main, merge ou produção.
- Próxima etapa: alinhar docs/UI-DESIGN-SYSTEM.md e scripts/check-ui-standards.mjs ao contrato novo; depois executar workflows e corrigir somente falhas reais dos testes.


### Etapa 2 — documentação da regra canônica de cartões — 04/12/2026

- Atualizado docs/UI-DESIGN-SYSTEM.md na branch integration/mainline-ui-notes-20261203.
- Commit: eee789cf3bb178ebcd9e02079c8151f3535afcd9.
- A documentação agora define raio interno como raio externo menos padding interno; com raio 16px e padding aninhado 12px, o resultado é 4px. O token --ui-card-inner-radius deve seguir a mesma fórmula.
- O trecho de cartões em páginas/folhas foi corrigido para explicar que a regra global .c .c controla padding, raio e borda translúcida; as regras contextuais só preservam superfície neutra e ausência de sombra, sem sobrescrever a geometria.
- Nenhum código funcional foi alterado nesta etapa; os testes do conjunto ainda aguardam atualização e execução.


### Etapa 3 — contratos automatizados de cartões — 04/12/2026

- Atualizado scripts/check-ui-standards.mjs na branch integration/mainline-ui-notes-20261203.
- Commit: 2ddf67753d318c9bcc4e77e750e20e77f587c2f1.
- O teste agora exige a regra global .c .c com raio calculado por raio externo menos padding aninhado e borda translúcida de 58%; o token --ui-card-inner-radius segue a mesma fórmula.
- O contrato contextual de páginas/folhas é testado separadamente e não pode sobrescrever padding, borda ou raio canônicos; deve preservar somente superfície neutra e ausência de sombra.
- Os testes foram atualizados no código, mas ainda não executados localmente nem no GitHub Actions após este commit.
- Conjunto de commits do bloco até aqui: index.html 8a6e924792c9d13fe49b733a332b4184825c4617; docs/UI-DESIGN-SYSTEM.md eee789cf3bb178ebcd9e02079c8151f3535afcd9; scripts/check-ui-standards.mjs 2ddf67753d318c9bcc4e77e750e20e77f587c2f1.
- Próxima etapa: revisar os três arquivos gravados, conferir se nenhum contrato antigo permaneceu e consultar os workflows do novo HEAD da PR.


## 9. Retomada iniciada — auditoria das integrações (2026-12-04)

### PR #369 — identidade visual, Avaliações, Notas e Rotina
- Estado consultado: aberta e draft; branch `integration/mainline-ui-notes-20261203`; head `2ddf67753d318c9bcc4e77e750e20e77f587c2f1`; base `main`.
- Comparação GitHub `main...integration/mainline-ui-notes-20261203`: status `diverged`, 511 commits à frente e 12 atrás. O GitHub reportou `mergeable=false` na consulta anterior. Isso contradiz a descrição da PR que diz estar baseada em main limpa; tratar como integração não segura até explicar a divergência.
- Arquivos alterados (26): workflow de build, `avaliacao.html`, documentação de continuidade/design/auditoria, `index.html`, `notes.js`, `notification-sounds.js`, `package.json`/lock, `routine.js`, verificações de dashboard/navegação/notas/sons/Rotina/sync/UI e testes de conferência/importação.
- O diff de `routine.js` inclui apresentação das atribuições como linhas removíveis e reutilização dos tokens de cartões; o diff de `notes.js` altera cartões do mural, metadados, menu de ações, FAB e permite H1/H2 no sanitizador. Isso é relevante, mas ainda exige revisão funcional e de segurança do HTML sanitizado.
- O diff de `docs/UI-DESIGN-SYSTEM.md` atualiza paleta e superfícies azul-violeta e documenta cartões principais/internos; não considerar a identidade concluída sem prévia visual real.
- O diff de `package.json` muda a versão de 3.75.36 para 3.75.64 e adiciona testes. Não copiar a versão/cache sem verificar a versão atual da main e o artefato que será efetivamente publicado.
- O patch completo de `index.html` não foi disponibilizado pela consulta por arquivo (patch nulo); como é o arquivo central de ~1 MB, não fazer cherry-pick/rebase/merge cego nem sobrescrever a main.
- A comparação não autoriza mesclar a PR. Próximo procedimento seguro: reconciliar por arquivo e por contrato em uma branch nova criada a partir da main atual, começando por documentação/tokens e componentes compartilhados pequenos; mudanças grandes em `index.html` precisam de diff legível e testes locais antes de transplantar.
- Uma execução de workflow de push observada para commit da main `10778be626dea7c871860dc74acd3969cfabf006` concluiu com sucesso; isso não valida a cabeça da PR #369 nem equivale ao pipeline completo de PR.

### PR #212 — protótipo de snapshot durável
- Aberta e draft; branch `feat/durable-local-snapshot-prototype-20261125`, empilhada sobre a PR #211, não direcionada à main.
- Implementa módulo isolado `scripts/durable-store.js`, testes `scripts/check-durable-store.mjs`, comando de teste no `package.json` e workflow dedicado.
- O corpo da PR reporta 25 testes aprovados, 0 falhas e 0 ignorados no Node 24 com `fake-indexeddb`, incluindo concorrência/revisão, identidade empresa/usuário, corrupção, aborto de transação e versionchange.
- O próprio escopo declara que não altera o fluxo real do app, login, `save()`, pull/flush, tabelas, RPCs ou dados Supabase. Não conectar nem integrar sem desenho de arquitetura, testes em navegador/Android e revisão de recuperação/conflitos.
- Permanecem testes reais de quota, bloqueio/upgrade, duas abas, encerramento forçado e troca de usuário/empresa.

### Decisão desta retomada
- Nenhum código funcional da aplicação foi alterado nesta etapa; foi feita auditoria do estado das PRs e dos riscos de integração.
- Manter #369 e #212 abertas como drafts; não mesclar, não fechar, não alterar base e não publicar em produção.
- Próxima ação de implementação: criar uma linha de trabalho nova sobre a `main` atual e fazer a reconciliação seletiva, preservando os commits recentes de cartões aninhados e as regras de `AGENTS.md`. Antes de transplantar qualquer mudança de interface, mapear os seletores/tokens atuais e validar os testes de UI disponíveis.


### Diagnóstico da primeira rodada de CI da regra de cartões — 04/12/2026

- Runs 47424225633 e 47424318617 falharam no check-ui porque o teste ainda exigia o contrato anterior de cartões; após a atualização de scripts/check-ui-standards.mjs, o check-ui passou no run 47424445704.
- O run 47424445704 avançou além do check-ui e revelou uma segunda asserção desatualizada em scripts/check-routine.mjs:30. Ela ainda exigia raio interno calculado por raio externo menos padding principal e espessura da borda. A regra atual aprovada é raio externo menos padding aninhado (16px - 12px = 4px).
- A falha é do contrato de teste desatualizado, não evidência de quebra funcional da Rotina. O teste deve ser alinhado à regra global e manter o teste de superfície neutra do painel de atribuições.
- A validação do CI atual não concluiu o build; os passos seguintes foram skipped. Nenhuma publicação ou alteração de dados ocorreu.


### Correção do contrato de teste da Rotina — 04/12/2026

- Atualizado scripts/check-routine.mjs na branch integration/mainline-ui-notes-20261203.
- Commit: 6c6207957450f63b0e328e151c575db2e02a7acf.
- A asserção que exigia subtrair o padding principal e a espessura da borda foi atualizada para exigir o token --ui-card-inner-radius calculado por raio externo menos padding aninhado.
- A validação específica de superfície neutra/divisor do painel de atribuições da Rotina foi mantida; somente a fórmula obsoleta do teste foi corrigida.
- Aguardando nova execução de CI; nenhum teste foi executado localmente nesta etapa.


### CI após o ajuste do contrato de Rotina — 04/12/2026

- Novo HEAD da PR #369: 6c6207957450f63b0e328e151c575db2e02a7acf.
- Workflow de distribuição/build run 47424635247 foi iniciado e estava em andamento na última consulta. Dependências, lockfile, Wrangler, sync, hierarquia de setores e Progresso passaram; a verificação da Home estava em andamento; ainda não havia resultado para UI global, Rotina, Notas, importações, build protegido e preview.
- Não declarar a rodada aprovada até o run terminar. O run anterior 47424445704 falhou apenas na asserção antiga da Rotina, depois de o check-ui passar.
- Checkpoint atualizado na main; nenhuma alteração em produção.


### Resultado do CI após reconciliar cartões — 04/12/2026

- Run 47424635247 para HEAD 6c6207957450f63b0e328e151c575db2e02a7acf concluiu com sucesso.
- Passaram no build: contratos de sync, hierarquia de setores, Progresso, Home/Dashboard, navegação, sons de notificação, padrões globais de UI, confiabilidade de notificações, Rotina/calendário, Service Worker, pickers, receitas/Lançamentos, Notas, importação CSV e proteção contra duplicidade, consistência de versão e build protegido.
- A validação de configuração Cloudflare sem publicar, verificação da distribuição e deploy da prévia isolada também passaram; a prévia foi gerada.
- Deploy protegido de produção permaneceu skipped. Isso confirma build/CI e preview, não teste visual manual nem aprovação do usuário.
- A regra canônica de cartões e os contratos de UI/Rotina agora passaram juntos no mesmo HEAD.


### Etapa 4 — completar alinhamento documental e de verificadores — 04/12/2026

- docs/UI-DESIGN-SYSTEM.md na branch recebeu a regra global consolidada da main, incluindo aplicação em Dashboard/folhas, raio 16px menos padding 12px = 4px e separação entre geometria global e superfície neutra contextual. Commit: 8afc553b08e6eef154444094d9c33fd79c500bbf.
- scripts/check-ui-standards.mjs recebeu também os dois padrões de regressão explícitos da main para raio derivado e borda translúcida, além dos checks comportamentais já atualizados. Commit: 2adc19592d8888ccdaf88d9e92a5c1b3f5e53a45.
- O build completo anterior no HEAD 6c620795... passou; estes dois commits documentais/de teste ainda precisam de nova rodada de CI.
- A reconciliação agora cobre os três arquivos sobrepostos (index.html, docs/UI-DESIGN-SYSTEM.md e scripts/check-ui-standards.mjs), além do teste de Rotina. Próxima etapa: confirmar CI deste HEAD e montar um commit de integração com a main como segundo pai, preservando o checkpoint oficial da raiz e sem mesclar para produção.


### CI da etapa 4 — em andamento — 04/12/2026

- O HEAD atual da PR é 2adc19592d8888ccdaf88d9e92a5c1b3f5e53a45.
- Run 47425111743 (Prepare deployment distribution) está em andamento; o run intermediário 47425104934 para o commit apenas documental anterior foi cancelado automaticamente após novo push.
- A última rodada completa aprovada permanece a 47424635247 no HEAD 6c6207957450f63b0e328e151c575db2e02a7acf.
- Aguardar a conclusão do run 47425111743 antes de criar o commit de integração com a main.


### Diagnóstico da rodada de CI 47425111743 — regex de regressão — 04/12/2026

- O build avançou pelos contratos de sync, setores, Home, navegação e demais verificações até check:ui, onde falhou em dois novos padrões: raio derivado e borda translúcida.
- Causa confirmada por leitura do arquivo: os padrões regex adicionados ao scripts/check-ui-standards.mjs foram gravados com barras invertidas duplicadas (\\\\.) e por isso procuravam uma barra literal, não os seletores CSS .c .c. O CSS está presente e os checks diretos já o validam.
- Correção necessária: alinhar a sintaxe das duas regex ao padrão já usado na main; não alterar CSS nem reduzir a exigência do teste.
- O workflow falhou antes de Rotina/build protegido/preview. Nenhuma publicação ocorreu.


### Correção final das regex de cartões — 04/12/2026

- scripts/check-ui-standards.mjs foi corrigido na branch integration/mainline-ui-notes-20261203.
- Commit: d1d4cc87696d01d896015194e7039ef3c7cde0e9.
- As duas regex de regressão agora usam a mesma sintaxe correta da main para localizar .c .c, validando raio derivado e borda translúcida. O CSS e os requisitos do teste não foram alterados.
- Aguardar novo CI do HEAD atualizado antes de criar o commit de integração com a main.


### CI após corrigir regex — 04/12/2026

- HEAD atual da PR: d1d4cc87696d01d896015194e7039ef3c7cde0e9.
- Run 47425333617 (Prepare deployment distribution) iniciou para este HEAD e está em andamento.
- A última falha foi isolada às duas regex com escape duplicado; ambas foram corrigidas sem alterar os requisitos. Aguardar o novo resultado completo.


### Progresso parcial do CI — HEAD d1d4cc8 — 04/12/2026

- No run 47425333617, os contratos até o fim de check:imports passaram: sync, setores, Progresso, Home, navegação, notificações, UI global, Rotina/calendário, Service Worker, pickers, receitas, Notas, importações CSV, consistência de versão e build protegido.
- A configuração Cloudflare foi validada sem publicar e a distribuição protegida foi verificada. A implantação da prévia isolada estava em andamento na última consulta.
- Aguardar o resultado final do preview e confirmar que o deploy protegido de produção permaneceu skipped.


### CI final aprovado após alinhamento das regex — 04/12/2026

- Run 47425333617 do HEAD d1d4cc87696d01d896015194e7039ef3c7cde0e9 concluiu com sucesso.
- Todos os contratos, build protegido, verificação da configuração Cloudflare, verificação da distribuição e preview isolado passaram.
- Deploy protegido de produção ficou skipped. A prévia técnica foi atualizada; validação visual manual e aprovação do usuário continuam pendentes.
- A regra global de cartões, os testes de UI e o contrato de raio da Rotina passaram juntos no build final.


## 13. Superfície global dos cartões — PR #372 em validação (2026-12-04)

- Criada branch `integration/global-card-surface-mainline-20261204` para trabalhar sobre a main e aberta PR #372 como draft: https://github.com/AFSKY001/super-tudo/pull/372.
- Alteração limitada ao token global `--ui-card-background` em `index.html`: degradê sutil derivado da cor primária (8% no início, 2% no trecho intermediário) e da superfície atual do tema. Não foi criada camada CSS nova nem regra por módulo.
- Cartões internos continuam com a superfície neutra `--sf`, raio concêntrico derivado e borda translúcida; a regra existente foi preservada.
- `docs/UI-DESIGN-SYSTEM.md` documenta o contrato e `scripts/check-ui-standards.mjs` protege o degradê e a neutralidade dos cartões internos.
- Commits de conteúdo: `bdd55c5719d94e64416e1b0779d81e1dd79478de`, `e257bc7f47c985276b3a19e1a66c474a2424ec0a`, `9025f0800debc1c7f3f27e0c79c73443ab5c412d`; checkpoint da branch: `bc6e1c420e48119cde6d3ac0cfbae6813db956c8`; commit de alinhamento com a main na hora da criação: `9b559a0db114b6713aa3851ca3ad9034b92c7c44`.
- Verificação estática direta dos arquivos confirmou: token exato presente, regra neutra dos cartões internos presente e regex do novo teste corresponde ao CSS.
- Ainda não foi possível executar `npm run check:ui` nem o build completo localmente (ambiente sem acesso de rede para clonar o repositório). A consulta aos Actions não mostrou execução de PR para o HEAD da #372; não declarar CI aprovado.
- A main continuou recebendo commits documentais de outra etapa enquanto esta branch era preparada, por isso #372 aparece temporariamente atrás da main e mergeable=false. Não forçar merge nem sobrescrever os commits concorrentes; alinhar novamente após estabilização da main.
- Nenhuma publicação em produção foi executada. O degradê ainda depende de prévia visual real em tema claro/escuro, celular e desktop e de aprovação do usuário.


## 13. Reconciliação do histórico com a main — commit de integração na branch #369 — 04/12/2026

- Criado commit de merge com dois pais, mantendo a PR branch como primeiro pai e a main atual como segundo pai: 51f85878b4e6317ab52f6de036e00a03acb95ea7.
- Atualizada a referência integration/mainline-ui-notes-20261203 por fast-forward com expected_sha, sem force push. A main não foi alterada por esta operação.
- O commit de integração incorpora o checkpoint oficial da raiz da main e preserva os ajustes de cartões, design system e verificadores já reconciliados na branch.
- O arquivo duplicado docs/CONTINUIDADE-CHATGPT.md foi movido para docs/archive/CONTINUIDADE-CHATGPT-PR369-2026-12-04.md, com aviso explícito de arquivo histórico e link para a fonte oficial da raiz. O histórico de 164.979 caracteres foi preservado; não será mais atualizado.
- O commit de merge foi construído sobre a árvore da branch, adicionando o checkpoint oficial da main e arquivando o documento duplicado. Pais: branch anterior d1d4cc87696d01d896015194e7039ef3c7cde0e9 e main 8e732ea0cd9073567a69e29875e881dbc0d57643.
- Não houve merge da PR #369 para main, deploy de produção, migration, alteração de dados ou permissões.
- Próxima etapa: confirmar que o GitHub reconhece a branch como atualizada/sem conflitos, conferir o diff final e aguardar CI do commit de merge.


### Resultado da reconciliação do histórico — 04/12/2026

- Após o commit 51f85878b4e6317ab52f6de036e00a03acb95ea7, o GitHub passou a informar mergeable=true e mergeable_state=unstable (checks ainda em andamento), deixando de reportar dirty/conflito.
- O merge-base da PR agora é o commit main 8e732ea0cd9073567a69e29875e881dbc0d57643; a comparação não indica mais divergência textual que impeça mesclagem. A main avançou mais dois commits documentais depois desse ponto; a branch está apenas atrás desses registros recentes.
- Confirmado na árvore do commit: o checkpoint oficial CONTINUIDADE-CHATGPT.md está presente na raiz; o antigo docs/CONTINUIDADE-CHATGPT.md não existe mais; o histórico foi preservado em docs/archive/CONTINUIDADE-CHATGPT-PR369-2026-12-04.md.
- Checks do commit de integração: auditoria de dependências, login/sessão e remediação de dependências já passaram; Node.js 22/24, Windows e distribuição/preview estavam em andamento na última consulta.
- PR #369 permanece aberta e draft. Nenhum merge para main nem deploy de produção foi executado.


### CI completo do commit de integração — 04/12/2026

- Para HEAD 51f85878b4e6317ab52f6de036e00a03acb95ea7, todos os seis workflows de PR concluíram com sucesso:
  - Prepare deployment distribution — run 47425624510.
  - Validate dependency remediation on Windows — run 47425624605.
  - Test Node.js compatibility (Node.js 22 e 24) — run 47425624593.
  - Dependency security audit — run 47425624492.
  - Validate login and session restoration — run 47425624579.
  - Test dependency security remediation — run 47425624534.
- O build/distribuição do evento push também passou no run 47425614936.
- O workflow de distribuição da PR passou por contratos, build protegido, configuração Cloudflare, verificação do artefato e preview isolado. Deploy protegido de produção permaneceu skipped.
- Não houve teste manual em Android/Chrome nem aprovação visual do usuário; esses pontos continuam pendentes.


## 14. Estado final da reconciliação — PR #369 limpa e CI verde — 04/12/2026

- PR #369 permanece aberta e draft, HEAD 51f85878b4e6317ab52f6de036e00a03acb95ea7, base registrada 8e732ea0cd9073567a69e29875e881dbc0d57643.
- GitHub agora confirma mergeable=true e mergeable_state=clean. O estado anterior dirty foi resolvido pelo commit de integração com a main; não há conflito bloqueando o merge.
- Todos os checks do HEAD 51f85878b4e6317ab52f6de036e00a03acb95ea7 passaram: Workers Build, Node.js 22 e 24, Windows, build protegido, login-contract, teste de dependências e auditoria npm. O build do push e da PR passou.
- Preview isolado disponível em https://super-tudo-pr369.josealissondos.workers.dev. O deploy de preview foi concluído; deploy de produção permaneceu skipped.
- O checkpoint oficial da raiz foi incorporado à árvore da branch. O documento antigo foi movido para docs/archive/CONTINUIDADE-CHATGPT-PR369-2026-12-04.md como histórico, sem perder os registros.
- Nenhuma mesclagem da PR para main foi feita. A PR continua draft porque falta validação visual manual e aprovação do usuário para Home, Avaliações, Notas e identidade global.
- Próxima ação pendente: abrir a prévia em celular/desktop e conferir tema claro/escuro, composição da Home, Avaliações, editor/mural de Notas, cartões internos, navegação e responsividade. Registrar a versão/dispositivo e a aprovação ou defeitos encontrados. Não promover a PR a ready, mesclar ou publicar antes disso.


### Limitação da validação visual nesta sessão — 04/12/2026

- A prévia técnica está disponível e o CI confirmou a publicação isolada, mas não foi possível abrir a URL em um navegador conectado nesta sessão nem obter uma captura real da interface pelo leitor web.
- Portanto, não declarar a Home, Avaliações, Notas ou identidade visual aprovadas visualmente. A revisão manual em aparelho/navegador continua explicitamente pendente; o usuário pode abrir o preview acima e enviar uma captura ou confirmar o que observou.


### PR #372 — CI e preview isolado concluídos (04/12/2026)

- Após adicionar etapa exclusiva de prévia para a PR #372, o HEAD `1113efd6ab6fb045a6bc6ec2f3df7f5332bd9b2e` passou novamente por build e testes.
- Run de build `47425913694`: **success**. Passaram dependências/lockfile/Wrangler, sync, hierarquia de setores, Progresso, navegação, sons, padrões globais de UI, notificações, Rotina, Service Worker, pickers, receitas, Notas, importações, versão, build protegido, configuração Cloudflare e verificação da distribuição.
- Runs de compatibilidade `47425913693`: **success** em Node 22 e Node 24. Run de contrato de login/sessão `47425913803`: **success**.
- A etapa **Deploy PR 372 isolated visual preview** concluiu com sucesso e publicou somente o Worker isolado `super-tudo-pr372`: https://super-tudo-pr372.josealissondos.workers.dev
- O deploy protegido de produção ficou **skipped**. A etapa antiga de preview também ficou skipped; a nova etapa exclusiva da #372 foi a que publicou a prévia.
- A prévia foi confirmada pelos logs do workflow. Ainda falta inspeção visual humana em claro/escuro, celular e desktop; o endpoint não pôde ser aberto pelo leitor web desta sessão. Não declarar aprovação visual final.
- PR #372 permanece draft e não foi mesclada. Próxima etapa: inspecionar a prévia em navegador real, registrar diferenças e ajustar somente se necessário; depois aguardar aprovação do usuário antes de qualquer merge/publicação.


## 15. Reconciliação visual das PRs #369 e #372 — 05/12/2026

- Releitura das duas PRs e comparação dos arquivos efetivos confirmou que a #369 é a linha visual que deve ser preservada. Ela já define `--ui-dashboard-card-surface` como degradê azul-violeta discreto (7% de acento no início e 5% no final, com superfície do tema no meio), liga `--ui-card-surface` a esse token e usa `--ui-card-background:var(--ui-card-surface,var(--cd))` como fallback global.
- O portal administrativo também consome `--ui-card-background`; portanto, na árvore da #369 ele já recebe a superfície global sem precisar copiar a declaração literal de degradê proposta pela #372.
- A #372 foi criada sobre uma árvore anterior da main e muda diretamente `--ui-card-background` para um segundo degradê, além de alterar documentação e verificadores. Essa implementação não deve ser aplicada por cherry-pick sobre a #369: seria redundante para os cartões gerais e poderia criar duas fontes de verdade para a superfície global.
- O contrato de cartões internos da #369 permanece correto: superfície neutra contextual, padding de 12px, raio derivado de 16px − 12px = 4px e borda translúcida. Não alterar essa regra.
- Estado consultado: PR #369 aberta/draft, HEAD informado pelo GitHub `51f85878b4e6317ab52f6de036e00a03acb95ea7`, mergeable=true; seis workflows associados a esse HEAD concluídos com sucesso. Preview isolado informado na discussão da PR: https://super-tudo-pr369.josealissondos.workers.dev. CI verde não substitui revisão visual manual.
- PR #372 permanece aberta/draft, HEAD `f5aaef1b372594f50e2d78af69bf468d74f8c68c`, base registrada `098f4d552e4f69fc6053b07b74b74795e7b8e773`. Não foi mesclada nem alterada nesta etapa.
- Nenhuma PR foi mesclada, nenhum deploy de produção foi executado e não houve alteração de banco, migrations, permissões ou dados.
- Próxima etapa: validar a prévia da #369 em navegador/aparelho real (Home, Avaliações, Notas, cartões em claro/escuro e responsividade). Se houver defeitos, corrigir na linha #369 com alteração localizada e nova rodada de CI. Manter #372 sem cherry-pick até revisão visual; não promover #369 para ready nem mesclar sem aprovação explícita.


## 16. Auditoria estática adicional da autorização e sincronização da Rotina — 05/12/2026

- Revistos na branch integration/mainline-ui-notes-20261203 os contratos de routine.js, scripts/check-routine.mjs, scripts/test-sync-persistence.mjs, scripts/check-sync-contract.mjs e as migrations de autorização/escopo da Rotina.
- A cadeia de autorização do servidor está coerente no código versionado: a migration 20261202194524_enforce_routine_assignment_date_window.sql renomeia a verificação-base para can_write_routine_record_before_assignment_window e cria can_write_routine_record como wrapper, adicionando validação de data e janela da atribuição. O gatilho guard_routine_app_record_write continua chamando o wrapper, portanto também aplica a janela.
- A migration 20261203101120_block_management_roles_from_marking_routine_occurrences.sql altera a função-base preservada pelo wrapper para impedir que Master/Admin/Gerência marquem ocorrências, mantendo esses perfis como acompanhamento. Não encontrei divergência estática entre essa regra e a matriz de autorização coberta pelos testes do cliente.
- A permissão de gravação de ocorrências também valida vínculo entre ocorrência, atribuição, modelo, executor e equipe do encarregado; o cliente interrompe o envio quando a identidade/geração da fila muda. Os testes cobrem troca de conta na mesma instância, falhas de armazenamento, filas pertencentes a outra identidade, marcação permitida/negada e remoção/reatribuição de modelos.
- Não foi encontrado defeito estático novo que justifique alterar código ou permissões nesta etapa. Não alterei migrations, RLS, RPCs, filas, dados ou secrets.
- Lacunas reais continuam abertas: resposta da RPC sync_push com conta de teste autorizada, duas abas simultâneas, troca de usuário/reconexão em Android/Chrome e atualização entre dispositivos. Não simular sucesso nem alterar autorização para contornar esses testes.
- A prévia da #369 não pôde ser aberta pelo leitor web nesta sessão; a extensão de navegador também não estava conectada ao contexto de origem. Isso não é falha do aplicativo e não equivale a teste visual. Manter a inspeção manual em Android/Chrome como pendência.
- Próximo bloco seguro: continuar auditoria estática das Notas e dos fluxos de persistência local sem duplicar regras; em paralelo, a validação visual/funcional da prévia continua necessária antes de promover ou mesclar a PR #369.


## 17. Limpeza de CSS legado do Bloco de Notas — 05/12/2026

- Na branch integration/mainline-ui-notes-20261203, a auditoria confirmou que o mural já renderiza .nt-list como lista flexível compacta, mas ainda carregava declarações antigas de grade/post-its (.nt-list com grid-template, .nt-card com min-height/borda superior/fundo de cartão, estilos de ações antigas e breakpoints correspondentes). A nova lista já sobrescrevia essas regras, tornando-as CSS sem efeito ou fonte de cascata desnecessária.
- Removidas apenas as declarações comprovadamente obsoletas do mural em grade. Preservados: classe .nt-card como hook de marcação/animação, estilos de prévia e destaques do conteúdo, animação de exclusão, menu atual de ações, editor, título, paleta, desenho, toolbar, safe-area e responsividade do editor.
- A regra de espaço inferior do mural foi consolidada no seletor original .nt-page, eliminando o override posterior duplicado. A regra de movimento reduzido manteve todos os componentes ativos e deixou de citar .nt-card como bloco animado independente; a lista compacta já possui sua própria regra de movimento reduzido.
- Arquivos: index.html (remoção de 1.399 caracteres de CSS legado; commit 78ac440cd50afa861ac0cd470a926ae603f1db3f) e scripts/check-notes.mjs (assertion para impedir o retorno do CSS antigo; commit 47eba4009f5679f6fd39a70832ecd4dde87450cd).
- Os dois arquivos foram buscados novamente após gravação e comparados integralmente com o conteúdo enviado. Verificações de leitura confirmaram ausência dos antigos seletores de grade/cartão e presença da lista compacta, do editor e do título com appearance/-webkit-appearance normalizados.
- CI disparado para o HEAD 47eba4009f5679f6fd39a70832ecd4dde87450cd: seis workflows da PR em andamento (distribuição, auditoria, remediação, login/sessão, Node.js e Windows), além do build de push. Não declarar aprovação até todos concluírem; não houve deploy de produção.
- A PR #369 permanece draft. O GitHub reportou mergeable=false logo após os dois commits, possivelmente por atualização concorrente da main; não foi feito force push nem tentativa de merge. Reavaliar a base e o estado de conflito após a CI.
- Nenhuma lógica de salvamento, sincronização, compartilhamento, permissões, tabela, migration, dados ou secrets foi alterada. A validação visual Android/Chrome da issue #184 e a inspeção da prévia continuam pendentes.


## 18. Correção da dependência minimatch identificada pelo CI — 05/12/2026

- A falha do workflow Test dependency security remediation não foi causada pela limpeza de CSS. O log identificou a versão fixada minimatch 11.0.8, dependência transitiva de javascript-obfuscator 5.11.0, dentro da faixa afetada pelo advisory GHSA-3924-r96c-gp9w / CVE-2026-141514 (11.0.6 a 11.0.9; correção publicada em 11.0.10).
- Atualizado o override de desenvolvimento em package.json de 11.0.8 para 11.0.10 (commit a2c7333771d65835ce49ea1c56c1b908ad056094).
- Atualizado o único pacote minimatch do package-lock.json para 11.0.10, com URL e integrity do tarball correspondente; dependências transitivas e demais pacotes foram mantidos (commit 1d89a1b734163ba7996ca5439515be42a51c7da8).
- Os dois arquivos foram relidos após gravação. O lock contém uma única entrada node_modules/minimatch e ela aponta para 11.0.10; package.json e lockfile estão alinhados quanto ao override. A validação definitiva depende de npm ci, auditoria e build no CI.
- A versão corrigida é apenas ferramenta de desenvolvimento/build; não altera o código servido nem a versão do aplicativo. Não houve mudança de autenticação, dados, permissões ou deploy.
- Próxima etapa: confirmar que npm ci instala minimatch 11.0.10 e que o workflow de remediação conclui; depois conferir check:notes, UI global, build protegido e preview da PR #369. Se restar vulnerabilidade baixa sem correção, ajustar a política do workflow sem esconder ou rebaixar o alerta.


### CI parcial após corrigir minimatch e limpar o mural — 05/12/2026

- No HEAD 1d89a1b734163ba7996ca5439515be42a51c7da8, o workflow Test dependency security remediation (run 47505097729) concluiu com sucesso: npm ci, npm audit fix, verificação de vulnerabilidades high/critical, contrato de sync, padrões globais de UI e upload do manifesto candidato passaram.
- Dependency security audit (run 47505097720) também concluiu com sucesso.
- No build principal da PR (run 47505097704), passaram todos os contratos até o build protegido: sync, setores, Progresso, Home, navegação, sons, UI global, confiabilidade de notificações, Rotina/calendário, Service Worker, pickers, receitas/Lançamentos, Notas e segurança, importações CSV, versão, configuração Cloudflare e verificação da distribuição.
- A etapa de preview isolado estava em andamento na última consulta. Ainda não declarar o workflow completo nem a publicação da prévia até confirmar o resultado final. O deploy protegido de produção segue condicionado e não foi autorizado.


### Preview da #369 atualizado após a limpeza das Notas — 05/12/2026

- No HEAD 1d89a1b734163ba7996ca5439515be42a51c7da8, o workflow Prepare deployment distribution (run 47505097704) concluiu com sucesso, incluindo todos os contratos e build protegido.
- A prévia isolada foi implantada com sucesso no Worker super-tudo-pr369: https://super-tudo-pr369.josealissondos.workers.dev. O log confirma o deploy do HEAD atualizado.
- O deploy protegido de produção ficou skipped. O artefato protegido foi gerado e enviado como artefato de CI, não publicado em produção.
- Node.js 22/24, auditoria, remediação, login/sessão e distribuição já passaram. A validação Windows ainda estava em andamento na última consulta.
- PR #369 continua draft. O campo mergeable voltou a false na consulta, apesar da comparação da branch com a main atual indicar ausência de commits pendentes da main; não forçar atualização nem tentar merge enquanto o GitHub não esclarecer o estado. A inspeção visual humana da prévia continua pendente.


## 19. CI completo aprovado para a limpeza das Notas e correção de minimatch — 05/12/2026

- No HEAD 1d89a1b734163ba7996ca5439515be42a51c7da8, os seis workflows de PR concluíram com sucesso: Prepare deployment distribution (47505097704), Test dependency security remediation (47505097729), Dependency security audit (47505097720), Validate login and session restoration (47505097721), Test Node.js compatibility (47505097771) e Validate dependency remediation on Windows (47505097749).
- O build principal passou por todos os contratos, inclusive check:ui e check:notes, e pelo build protegido. O preview isolado também passou e foi atualizado no Worker super-tudo-pr369. O deploy de produção ficou skipped.
- O teste de remediação confirmou npm ci, npm audit fix, auditoria high/critical, contratos de sync/UI e manifesto candidato. A versão minimatch 11.0.10 está efetivamente instalada/aceita pelo pipeline.
- A comparação do HEAD da PR com a main mais recente (commit de referência bfec315a46083be880ba86962a4b3976548c6e41) informa 13 commits de diferença desde a base comum, mas os únicos arquivos modificados pela main nesse intervalo são as 138 linhas novas de CONTINUIDADE-CHATGPT.md; não há alteração de código concorrente da main. Ainda assim, a API da PR continua reportando mergeable=false e sua base_sha exibida permanece antiga (8e732ea0cd9073567a69e29875e881dbc0d57643). Não fazer force push, merge, mudança de base ou fechamento automático; manter draft e investigar o estado do GitHub antes de promover.
- Preview atual: https://super-tudo-pr369.josealissondos.workers.dev. Continua sem inspeção visual humana em Android/Chrome/desktop. O usuário precisa conferir a prévia visualmente antes de aprovar qualquer integração.
- Nenhuma publicação em produção, mudança de dados, migração, permissão ou configuração de autenticação ocorreu nesta etapa.


## 20. Consolidação das regras CSS do editor de Notas — 05/12/2026

- Depois de remover as regras antigas do mural em grade, a auditoria encontrou mais quatro blocos de CSS em camadas para o mesmo editor: .nt-editor, .nt-editor-head, .nt-editor-tools e .nt-title. As declarações finais estavam espalhadas entre o bloco base e um override posterior.
- Consolidadas as propriedades finais em uma única regra base por componente, preservando display/flex, rolagem horizontal contida, safe-area, fundo gradiente do papel, borda superior colorida, sombra, altura, cabeçalho, toolbar, appearance/-webkit-appearance do título, placeholder e foco visível. O override mobile do editor e o estado body.nt-editing foram mantidos porque são contextos responsivos/de estado, não duplicações equivalentes.
- Arquivos: index.html (commit 2c45f4182897877d6ccee214639bdb8c81de8bc3) e scripts/check-notes.mjs (commit 0b5a9967f74c06a07679ed68dd649d99a6b9be59). O teste agora exige a regra canônica e rejeita os overrides antigos.
- Os arquivos foram relidos após gravação; verificações estáticas confirmaram uma única declaração base de .nt-editor e ausência dos quatro overrides removidos. A regra mobile e a regra de estado permanecem.
- A CI da limpeza anterior e do pin minimatch 11.0.10 já passou integralmente no HEAD 1d89a1b734163ba7996ca5439515be42a51c7da8. A consolidação do editor gera novo HEAD e precisa de nova CI antes de considerar o bloco concluído.
- Nenhuma regra de negócio, salvamento, sincronização, compartilhamento, permissão, dado ou migration foi alterada. O preview visual precisa ser atualizado após a CI e ainda requer conferência humana em Android/Chrome e desktop.


### CI final da consolidação do editor de Notas — 05/12/2026

- HEAD validado: 9f434b5b9bd3c1b8228516d6c4863513198392e2.
- Os seis workflows da PR passaram: build/distribuição 47505331599, remediação de dependências 47505331537, auditoria 47505331583, login/sessão 47505331538, Node.js 22/24 47505331598 e validação Windows 47505331597. O workflow de push 47505327836 também concluiu com sucesso.
- No build principal passaram check:ui, check:notes com as novas asserções de CSS canônico, todos os contratos de sync/Rotina/setores/Home/navegação/notificações/receitas/importações, build protegido e verificação de distribuição.
- Preview isolado foi atualizado com sucesso no Worker super-tudo-pr369: https://super-tudo-pr369.josealissondos.workers.dev. Deploy protegido de produção ficou skipped.
- PR #369 segue aberta e draft, com mergeable=true na última consulta. Não foi mesclada nem promovida a ready; a aprovação visual do usuário ainda é necessária.
- O checkpoint oficial da raiz foi atualizado e verificado após a gravação. A branch da PR contém a versão do checkpoint sincronizada até a seção 20, sem criar outro commit somente para este resultado de CI.


## 21. Revalidação da continuidade e divergência da PR #369 — 05/12/2026

- Retomada feita a partir do arquivo oficial da branch `main`, além de `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md`, `scripts/check-ui-standards.mjs` e `package.json`.
- A main está no commit `602639155cde00894c7bf5454882f81faa251c42`. A última versão da PR #369 continua aberta e draft; a prévia documentada é `https://super-tudo-pr369.josealissondos.workers.dev`. A PR #372 continua aberta/draft, com CI e preview isolado registrados em sua descrição.
- Nova comparação direta `main...integration/mainline-ui-notes-20261203` retornou `status=diverged`, `ahead_by=525`, `behind_by=16`, merge-base `8e732ea0cd9073567a69e29875e881dbc0d57643`. A lista de arquivos mostra mudanças em código, documentação e workflows dos dois lados. Isso substitui a observação anterior de que a diferença era somente documental; aquela conclusão não deve ser usada para decidir merge/rebase.
- A PR #369 contém a versão `3.75.64`, com `minimatch 11.0.10`; a main ainda declara `3.75.36` e override `minimatch 11.0.8`. Portanto, a correção de dependência e o incremento de versão estão na linha da PR, não na main. Não portar parcialmente nem tentar sincronizar refs sem reconciliar o histórico e repetir todos os testes.
- As regras globais obrigatórias permanecem: reutilizar tokens/componentes, não empilhar overrides, preservar claro/escuro e mobile/desktop, respeitar movimento reduzido e não alterar lógica funcional em tarefa visual.
- Nenhuma alteração de código, merge, force push, deploy de produção, mudança de dados, migration, permissão ou secret foi executada nesta retomada. Foi apenas revalidado o estado remoto.
- Próximo passo seguro: manter #369/#372 isoladas até a inspeção visual humana e aprovação do usuário. Em paralelo, pode-se continuar auditoria estática/documental sem editar a linha divergente. Depois da aprovação, reconciliar a PR com a main por revisão explícita de arquivos e histórico; não usar merge automático baseado apenas em `mergeable`.

## 22. Auditoria geral dos cartões — 05/12/2026

- Escopo inspecionado na linha visual da PR #369 (branch integration/mainline-ui-notes-20261203): contrato global .c/details, atalhos de menus e submenus, cartões de Ajustes, widgets da Home/Painel, setores, alertas, cartões de pessoas e tarefas da Rotina, calendário/histórico, Notas e formulário público de Avaliação. Foram consultados index.html, routine.js, notes.js, avaliacao.html, docs/UI-DESIGN-SYSTEM.md, docs/UI-VISUAL-AUDIT-2026-12.md, AGENTS.md e scripts/check-ui-standards.mjs.
- Outlier confirmado na Home para celular: o cartão de Progresso diário tem min-height de 190px no conteúdo interno e também no widget em telas até 680px; ocupa a linha inteira. É o primeiro candidato a compactar. Alertas também ocupam linha inteira no celular, mas sua altura depende da quantidade de alertas; não reduzir altura fixa nem cortar conteúdo.
- Menus e submenus: o CSS efetivo dos atalhos usa mínimo de 84px e tokens globais; Ajustes usa 82px (76px em telas menores). Há regras históricas anteriores de 98px/104px e regras específicas de lançamento, mas as regras canônicas posteriores prevalecem. A redução deve ser feita na regra efetiva, sem adicionar outro override.
- Cartões de conteúdo comuns: usam --ui-card-padding:16px, --ui-card-radius:16px, borda translúcida e superfície global. No mobile há uma compactação existente para 13px/14px. Não há evidência estática de que todos esses cartões estejam grandes; manter como baseline até validar conteúdo real.
- Rotina: cartões de pessoa e progresso usam os tokens globais; cabeçalho de pessoa tem mínimo de 54px; linha de atividade tem mínimo de 68px; calendário usa padding 14px; prévia de atividade tem mínimo de 62px. Modelos e atribuições usam padding 14px. São medidas funcionais e não foram classificados como excesso sem evidência visual.
- Notas: os cartões são linhas de mural (nt-card nt-row) com conteúdo e ações, não cartões genéricos .c; precisam ser avaliados pela densidade da prévia e metadados, sem aplicar redução global que prejudique leitura.
- Avaliação pública: formulário usa cartões de pergunta com 19px/18px de padding no desktop e 16px/14px no mobile; os campos e alvos de seleção têm alturas próprias. Não reduzir indiscriminadamente, pois legibilidade e toque são prioritários.
- Estrutura CSS: o contrato global tem regra-base e uma regra mobile específica, além de tratamentos próprios para cartões internos. Isso não é duplicação equivalente; a limpeza deve preservar exceções responsivas e estados. Foram identificadas regras antigas de menu ainda presentes antes da regra canônica; avaliar consolidação por origem, sem apagar regras funcionais de lançamento.
- Resultado desta etapa: auditoria estática concluída; nenhuma dimensão ou regra visual foi alterada e nenhum teste foi declarado como validação visual. A prévia #369 continua sendo a referência para inspeção humana, mas não foi possível confirmar o renderizado real em Android/Chrome/desktop nesta etapa.
- Próxima alteração recomendada: compactar apenas a composição do cartão de Progresso diário e reequilibrar o widget de Alertas se a prévia confirmar excesso, preservando a hierarquia e os dados. Em seguida, revisar visualmente os cartões dos demais módulos em telas reais antes de mexer nas medidas globais.
- Segurança de integração: a auditoria foi feita na branch isolada da PR #369; o arquivo oficial de continuidade foi atualizado na main sem transportar código da PR. Não houve merge, rebase, force push, publicação em produção, mudança de dados, permissões, autenticação ou sincronização.

## 23. Compactação controlada do cartão de Progresso diário — 05/12/2026

- Na branch isolada integration/mainline-ui-notes-20261203 (PR #369), alteradas diretamente as duas regras canônicas que definiam min-height:190px no conteúdo do cartão de Progresso diário e no breakpoint mobile para min-height:160px. Redução de 30px (~15,8%), mantendo a estrutura, o SVG de 104px, textos, padding, cores, gradiente e responsividade.
- Não foram alterados os cartões de Alertas nem tokens globais: sua altura é determinada pelo conteúdo e não há evidência suficiente para comprimir sem risco de cortar informação. Os demais módulos permanecem intactos nesta etapa.
- Commit da alteração visual: aea983a09c4c02dc6a1a7ef2bdddac878b6aee5d. O arquivo index.html foi lido antes e depois da alteração; exatamente duas ocorrências foram substituídas. Nenhum override foi acrescentado.
- A validação automática pós-commit ainda precisa ser consultada no GitHub Actions. A validação visual em Android/desktop também permanece pendente. Preview de referência: https://super-tudo-pr369.josealissondos.workers.dev.
- A atualização deste checkpoint foi gravada separadamente na main; não sincronizar nem mesclar a branch da PR sem reconciliação explícita do histórico divergente registrado na seção 21. Nenhuma publicação em produção foi feita.
- Verificação após o commit: GitHub Actions iniciou o workflow `Prepare deployment distribution` (run 47507529312). As etapas de dependências, contratos de sync, hierarquia de setores, desempenho, dashboard, navegação, notificações, padrões globais de UI, Rotina, Service Worker, pickers, receitas, Notas, importações e versão concluíram com sucesso. No último polling, a etapa `Build protected Cloudflare distribution` ainda estava em andamento; portanto, build final, preview e resultado total do workflow não foram declarados concluídos.

## 24. CI concluído e bloqueio de integração revalidado — 05/12/2026

- Reconsulta do workflow `Prepare deployment distribution`, run `47507529312`, disparado pelo commit visual `aea983a09c4c02dc6a1a7ef2bdddac878b6aee5d`: job `build` concluiu com `success`. Passaram as etapas de dependências/lockfile, contratos de sync e hierarquia, desempenho, dashboard, navegação, sons/notificações, UI standards, Rotina/calendário, Service Worker, pickers, receitas, Notas, importações CSV/conferências, versão, build protegido, configuração Cloudflare sem publicação, auditoria de vulnerabilidades, verificação da distribuição e deploy isolado da prévia. A etapa de deploy de produção não foi executada; o workflow é de preparação/preview.
- A prévia de teste da PR #369 continua `https://super-tudo-pr369.josealissondos.workers.dev`. O link foi confirmado nos registros da PR; a ferramenta de navegação desta sessão não conseguiu abrir/renderizar o Worker, então não há captura real nem aceite visual novo.
- Revalidação do histórico: comparação `main...integration/mainline-ui-notes-20261203` permanece `diverged`, agora com 526 commits à frente e 20 atrás. Há alterações relevantes em `index.html`, `routine.js`, `avaliacao.html`, `notes.js`, scripts, workflow e documentação. A branch #369 não deve ser mesclada, rebaseada ou sincronizada cegamente. A PR #372 também segue aberta/draft com superfície global de cartões; evitar aplicar a mesma alteração em duplicidade.
- Reconsulta das issues #350/#371/#358/#184: identidade visual final e redesign perceptível da Home continuam pendentes de aceite; Notas ainda precisam de validação prática Android/Chrome; Avaliação pública já tem reformulação na branch e exige comparação visual. A issue #371 registra explicitamente que o próximo trabalho visual deve manter os dados e callbacks reais, com composição do Painel baseada em resumo diário, prioridades e indicadores secundários, preservando widgets reordenáveis e visão Hoje/Mês.
- Inspecionada visualmente a imagem real `logo.webp` da branch: marca com predominância de vermelho, branco e detalhes amarelos. Não foram atribuídos códigos HEX oficiais sem amostragem instrumental. A paleta azul-violeta permanece baseline implementada, não identidade final aprovada; vermelho semântico de erro/destruição deve continuar separado do vermelho de marca.
- Próxima etapa segura: antes de novas alterações transversais de CSS, reconciliar a base divergente e estabelecer uma única branch de trabalho sem perder commits nem duplicar o escopo da PR #372. Depois, seguir a auditoria transversal de cartões nos módulos Rotina, Desempenho/Atribuições/Equipe, Gestão e Ajustes, validando composição mobile/desktop; não fazer alterações especulativas com base apenas em CSS estático.
- Segurança: nenhuma alteração adicional de código foi feita nesta etapa; nenhum merge/rebase/force-push, deploy de produção, migration, alteração de dados, autenticação, RLS, permissões ou secrets.
## 25. Sincronização documental segura da PR #369 — 05/12/2026

- Compare `integration/mainline-ui-notes-20261203...main` mostrou que os 21 commits exclusivos da main alteravam somente `CONTINUIDADE-CHATGPT.md`; não havia arquivos de runtime, scripts ou configuração de build nessa diferença.
- O conteúdo de continuidade da branch era exatamente um prefixo do arquivo na main (72.149 caracteres). Copiei o arquivo completo da main para a branch #369, sem alterar código ou histórico por force push. Commit documental na branch: `4de42d896f3deaa73c71f504288727d04a500da6`; o blob ficou idêntico ao da main (`ae0f737048ac4e05072a406ca0a7bf2961cadd01`).
- A divergência de histórico ainda aparece no comparador porque os commits não foram mesclados; contudo, a diferença documental foi reconciliada e não há conflito de conteúdo no arquivo de continuidade. Não fiz merge de PR nem rebase da branch.
- A prévia de código permanece a do último build aprovado (run `47507529312`); a alteração documental não muda o artefato. Não foi confirmada nova execução de CI para o commit documental.
- Próxima etapa: revisão controlada da diferença de histórico restante e do escopo sobreposto com a PR #372; só então continuar alterações transversais de cartões e o redesign da Home. Não publicar em produção nem mesclar antes do aceite visual.
## 26. Evidência visual real do Painel em Android — 05/12/2026

- Usuário enviou captura real do Painel em Android e esclareceu que rolou a página intencionalmente para enquadrar e demonstrar o tamanho dos cartões. Portanto, a parte dos indicadores parcialmente atrás da barra inferior NÃO comprova falha de espaço/rolagem; não alterar `body padding-bottom` nem navegação com base nessa imagem.
- Evidência visual: cartão `Alertas` aparece com altura desproporcional para o estado vazio de uma única linha (“Sem alertas no momento”). É o primeiro candidato a compactação. Preservar altura dinâmica quando houver alertas múltiplos, sem cortar conteúdo.
- Cartão `Resumo de hoje` (0/71) também é alto, mas mantém gráfico circular, total, texto explicativo e CTA “Ver Rotinas”. Compactar com cautela, priorizando espaçamentos e composição sem reduzir legibilidade, gráfico ou alvo de toque.
- A captura enquadra o cabeçalho parcialmente cortado pela rolagem intencional; isso não deve ser tratado como bug de layout. O usuário está avaliando dimensões/proporções dos cartões.
- Inspeção do CSS confirmou padding global do widget via `--ui-card-padding:16px`, gap de 12px e regra de alertas vazios `.dashboard-alert-empty` com padding vertical de 12px; o cartão de alertas é `.dashboard-widget-alertas`. Antes de alterar, rastrear o markup real que o envolve e identificar a origem do espaço vertical excessivo; não aplicar seletor genérico nem altura fixa que prejudique alertas reais.
- Nenhum código foi alterado neste passo; nenhuma alteração no menu inferior. Próxima ação: rastrear o HTML gerado do widget Alertas e a cascata efetiva do cartão vazio; implementar redução localizada somente no estado vazio, mantendo o estado com alertas dinâmico. Depois revisar o cartão Resumo de hoje com a mesma evidência visual e comparar nova captura Android.
## 27. Diagnóstico aprofundado do cartão Alertas — 05/12/2026

- Revisado o CSS e o renderer real na branch `integration/mainline-ui-notes-20261203`. O estado vazio é produzido por `dashboardAlertEmpty()` com `.dashboard-alert-empty`; alertas reais usam `.dashboard-alert-item` e permanecem numa lista dinâmica.
- Dimensões identificadas: widget base usa padding `var(--ui-card-padding)` (16px), gap vertical 12px; título global da Home usa margem inferior 12px; estado vazio usa padding vertical 12px; ícone de status ocupa 30px. Esses espaçamentos somados justificam uma parte da altura, mas não explicam sozinhos toda a altura percebida na captura.
- A regra `.dashboard-home .dashboard-alert-empty` pode ser compactada de forma localizada, e o título pode receber margem menor somente quando o widget contém o estado vazio. Porém, não apliquei ainda: é necessário rastrear o wrapper exato gerado em runtime e a cascata completa que produz a altura final, para não mascarar a causa com outro override.
- A tentativa de ler a prévia pelo navegador conectado não foi possível nesta sessão (não havia contexto do navegador com extensão). Logo, não foi feita inspeção DOM ao vivo nem captura de prévia; não declarar validação visual.
- Decisão: não alterar o CSS nesta etapa, pois a redução calculada com as regras conhecidas é pequena diante da altura mostrada e falta comprovar a origem restante. Manter os alertas reais intactos e não mexer na barra inferior.
- Próxima ação técnica: mapear o HTML completo gerado por `WID.alertas`, o wrapper `.dashboard-widget` e estilos herdados de `.it`/`.c`; comparar altura natural de conteúdo e possíveis `min-height`, `align-self`, `justify-content` ou grid stretch. Depois aplicar a compactação no seletor original, sem camada de override, e rodar o workflow completo.
## 28. Primeira compactação localizada de Alertas — 05/12/2026

- Após rastrear o renderer `WID.alertas`, confirmei que o widget externo é renderizado como `.dashboard-widget dashboard-widget-alertas` (não recebe a classe genérica `.it`). O conteúdo interno é um `.c` com `dashboardAlertEmpty()` quando a lista está vazia, ou itens `.dashboard-alert-item` quando há ocorrências.
- Alteração aplicada na branch `integration/mainline-ui-notes-20261203`, commit `d4b04b5efdd9af0a0528d6e82589e4292c75ac86`: acrescentei ao seletor existente de Alertas uma condição `:has(.dashboard-alert-empty)` que alinha o cartão ao início, mantém o conteúdo no fluxo natural e reduz o espaçamento vertical para 8px e o padding para 14px 16px. O estado com alertas reais não recebe essa compactação; não há altura fixa nem corte de texto.
- A alteração tem escopo restrito ao estado vazio e preserva a regra base/gradiente do widget. Não alterei Resumo de hoje, navegação, indicadores, dados ou lógica de alertas.
- Verificação imediata: a alteração foi feita no seletor base existente, com uma única ocorrência e sem criar uma camada global de CSS. O commit ainda não tinha workflow de push associado na consulta inicial; portanto CI e prévia atualizada ainda não estão confirmados.
- Próximo passo: verificar o workflow disparado pelo push e validar a prévia em Android. Se a altura continuar desproporcional, recolher nova captura antes de mexer no Resumo de hoje. Não mesclar nem publicar em produção.

## 29. Revalidação do Alertas e auditoria da composição da Home — 05/12/2026

- A execução inicial do workflow para o commit `d4b04b5efdd9af0a0528d6e82589e4292c75ac86` (run `47508579214`) foi cancelada durante a etapa `Build protected Cloudflare distribution`; os 21 checks anteriores terminaram com sucesso. As etapas de configuração Cloudflare, auditoria de vulnerabilidades, validação da distribuição e prévia foram ignoradas. Portanto, o commit ainda não podia ser chamado de build/prévia aprovados.
- O workflow `.github/workflows/build-protected.yml` foi inspecionado na branch #369. O deploy oficial está protegido por condição explícita: só ocorre em `workflow_dispatch` na `main` com `confirm_production=yes`. O push da branch de integração só pode gerar a prévia isolada `super-tudo-pr369`; não há deploy de produção neste caminho.
- Reexecutei somente o job cancelado (`145638396799`) do run `47508579214`. Na última consulta, o run estava `in_progress`; checks 1–23 estavam concluídos ou em execução e etapas finais ainda pendentes. Não declarar sucesso até consultar a conclusão.
- Reaberta a estrutura CSS da Home: o estado vazio de Alertas é `.dashboard-alert-empty`, com ícone de 30px e texto de 13px; alertas reais usam `.dashboard-alert-item` e lista com gap de 8px. A compactação introduzida no seletor existente é condicional a `:has(.dashboard-alert-empty)`, com padding 14px 16px e gap 8px, sem altura fixa. A regra base `.dashboard-widget` tem padding global de 16px e gap 12px.
- A regra mobile atual coloca cada widget principal em largura total; os cartões de contagem e nota ficam em duas colunas. O cartão Progresso diário usa mínimo de 160px no widget e no conteúdo interno, preservando gráfico, texto e CTA.
- Não foi feita captura DOM real da prévia nesta sessão. O run cancelado não disponibilizou artefato atualizado; a prévia existente pode corresponder ao build anterior. Não afirmar validação visual do Alertas após a alteração até concluir o run e abrir a URL de teste.
- Nenhuma alteração de runtime adicional nesta etapa. Próxima etapa: aguardar o run reexecutado; se aprovado, comparar a prévia Android com a captura do usuário. Só então ajustar o cartão Resumo de hoje/Progresso diário e seguir a auditoria dos demais módulos. Não tocar no estado com alertas reais nem no menu inferior.
- Segurança: nenhuma mesclagem, rebase, force-push ou deploy oficial. A etapa de produção permanece condicionada ao dispatch explícito na `main` com confirmação `yes`.


## 30. Reexecução do build e prévia isolada concluídos — 05/12/2026

- A reexecução do job cancelado no run `47508579214` terminou com sucesso. O build protegido concluiu; `Deploy isolated test preview` terminou `success`; `Deploy protected distribution to Cloudflare Workers` ficou `skipped`, conforme a condição de segurança. Não houve publicação no Worker oficial.
- Os 21 checks de contrato/qualidade já tinham terminado com sucesso na tentativa inicial; na reexecução, a etapa de build e as etapas posteriores de verificação/publicação de prévia completaram sem falha. O estado consolidado do job é `success`.
- A prévia isolada atualizada da PR #369 pode ser conferida em `https://super-tudo-pr369.josealissondos.workers.dev`. Ainda depende de inspeção visual real no Android para validar a altura final do cartão Alertas; o CI não substitui o aceite visual.
- Documento atualizado nas branches `main` e `integration/mainline-ui-notes-20261203`. Próxima etapa: conferir visualmente Alertas na prévia; em seguida, analisar Resumo de hoje sem reduzir gráfico/CTA e continuar revisão dos cartões de Rotina, Desempenho/Atribuições, Gestão e Ajustes. Não mesclar PRs nem publicar em produção sem aprovação explícita.


## 31. Auditoria transversal de cartões — Rotina, Notas e Avaliações — 05/12/2026

- Revisados `routine.js`, `notes.js`, `avaliacao.html` e `docs/UI-DESIGN-SYSTEM.md` na branch `integration/mainline-ui-notes-20261203`.
- Rotina: cartões de modelos, avisos, vazios, atribuições, pessoas e progresso reutilizam tokens globais de superfície, borda, raio e sombra. Modelos/atribuições usam padding 14px; linhas de tarefa têm mínimo de 68px e padding 10px 12px; o botão visual de checkbox mede 28px, enquanto a área clicável da ação é maior. Cabeçalho de pessoa tem mínimo 54px. Essas dimensões atendem leitura e toque; sem captura específica mostrando excesso, não reduzi.
- Rotina: o painel de atribuições dentro de cartão pai já tem tratamento de cartão aninhado, com superfície neutra, divisor translúcido, raio interno e sem sombra duplicada. Não criar nova camada CSS.
- Notas: `notes.js` monta itens de mural `.nt-card.nt-row`; são linhas com conteúdo e ações, não cartões de dashboard. O CSS efetivo e a densidade visual dependem da prévia do módulo. Não aplicar redução global nem alterar alturas sem evidência renderizada.
- Avaliação pública: `avaliacao.html` usa cartões de pergunta com padding 19px 18px no desktop e 16px 14px no mobile; as opções de resposta têm alvos mínimos de 48px/46px. Os espaçamentos dão suporte à leitura e seleção por toque. Não reduzir agora; qualquer ajuste deve preservar os alvos e o critério da pergunta.
- Resultado: nenhuma alteração de runtime nesta etapa. A auditoria estática não apontou outlier comprovado nesses três módulos; não confundir dimensões funcionais com excesso visual. A validação final depende de comparar telas reais da prévia no Android.
- Próxima etapa: seguir para Desempenho, Atribuições/Equipe, Gestão, Ajustes e submenus. Priorizar apenas outliers comprovados por renderização ou captura, consolidar na regra de origem e rodar CI antes de considerar qualquer mudança concluída.
- Segurança: PR #369 continua isolada; sem merge, rebase, force-push ou deploy oficial. O build e a prévia do commit `d4b04b5` foram aprovados no run `47508579214`; o deploy oficial foi `skipped`.


## 32. Auditoria de Desempenho, Gestão, Ajustes e cartões de navegação — 05/12/2026

- Reinspecionada a folha `index.html` completa na branch #369 e rastreadas as regras efetivas de navegação, Ajustes, setores e cartões de resumo.
- Menus principais: a regra canônica posterior define `.reg-menu-tile` com mínimo 84px, padding 16px e tokens globais; em viewport estreita há regra responsiva de 76px e padding 13px. A regra histórica de 98px aparece antes e é substituída pela canônica. Não alterar a regra antiga isoladamente nem adicionar override.
- Ajustes: `.config-menu-card` usa mínimo 82px e padding 12px; em mobile até 1023px cai para 76px e padding 10px. É coerente com os atalhos principais e não há evidência estática de excesso.
- Gestão/setores: cartões de setor `.sh-sector-card` usam padding 10px 12px; subsetores usam padding 10px e margem superior 8px. A estrutura é compacta e hierárquica; não reduzir controles de ação que têm mínimos de 40–44px.
- Desempenho: os itens de gestão `.perf-management-person` usam composição em linha, com conteúdo textual flexível; a regra identificada não impõe altura fixa. Não há base para reduzir altura global sem screenshot da tela com dados reais.
- Avaliações internas: resumo de equipe usa cartão overview com padding 20px 22px e, em telas até 420px, 17px; esse espaço acomoda valor principal e contagem. Manter até haver evidência visual de que o resumo está desproporcional.
- Notas: a lista usa linhas compactas sem fundo individual, com `min-height:0`, padding 11px 4px, uma linha de prévia e metadados pequenos. A lista já segue densidade compacta; não aplicar compactação global.
- Resultado: nenhum novo outlier comprovado por análise estática e nenhuma alteração de runtime nesta etapa. A revisão identificou que vários módulos já foram refinados em commits anteriores; não repetir essas mudanças.
- Próxima etapa: validar a Home/Alertas visualmente na prévia com o usuário e recolher capturas de Desempenho/Gestão/Ajustes somente se algum cartão ainda parecer excessivo. Sem evidência visual, preservar as dimensões funcionais e seguir com auditoria de interações/consistência, não reduzir todos os cartões por igual.
- Documento atualizado nas branches `main` e `integration/mainline-ui-notes-20261203`; PR #369 permanece isolada, sem merge ou deploy oficial.


## 33. Consistência dos raios dos cartões da Home — 05/12/2026

- Identificada uma divergência objetiva entre o contrato global (`--ui-card-radius:16px`) e a regra mobile da Home: `.dashboard-home>.dashboard-widget` forçava `border-radius:18px` em telas até 680px.
- Corrigida a regra original no próprio bloco responsivo para `border-radius:var(--ui-card-radius)`. Nenhum override novo foi criado; não houve alteração de padding, altura, gráficos, conteúdo, cores, sombra, cartões internos ou outros módulos.
- Commit da correção em `integration/mainline-ui-notes-20261203`: `8f04c843ed2bc8316b5288cdfaed9e4232efd31b`.
- Consulta de workflows para o commit não retornou execução associada até o momento do registro. Portanto, correção ainda pendente de CI e de inspeção visual na prévia; não declarar validada.
- Auditoria estática anterior: tokens globais definem raio 16px, padding 16px, nested padding 12px e raio interno calculado; cartões `.c .c` usam a fórmula concêntrica. Mantidos estados e exceções responsivas que não contradizem o contrato.
- Próxima etapa: confirmar disparo/conclusão do CI e validar visualmente a Home em viewport mobile; depois revisar os mesmos tokens em superfícies de introdução, menus e cartões de módulos, sem padronizar elementos semanticamente diferentes como campos, chips e botões.
- Sem merge, rebase, force-push ou publicação oficial.


## 34. Centralização dos raios restantes da Home — 05/12/2026

- Na revisão dos seletores da Home, foram encontrados mais dois raios literais de `16px` em cartões: `.dashboard-home>.dashboard-widget` e `.dashboard-intro`.
- Ambos já tinham o mesmo valor do token global, portanto não havia diferença visual naquele momento; ainda assim, eram fontes paralelas que poderiam divergir em uma futura atualização.
- Substituídos os dois valores literais por `var(--ui-card-radius)`, mantendo o resultado visual atual e centralizando a geometria na fonte de verdade.
- Commit em `integration/mainline-ui-notes-20261203`: `c31a8a7c02c8831c73dcd254ca4296b3896f5dc0`.
- O commit anterior `8f04c84` teve o contrato de login/sessão aprovado (`Validate login and session restoration`), mas os workflows de distribuição e compatibilidade foram cancelados pelo fluxo de execução. Para `c31a8a7`, a consulta de workflows ainda não retornou execução. Não declarar CI completo nem validação visual.
- Auditoria da Home: cartões de conteúdo, cartão principal do progresso e cabeçalho editorial passam a derivar o raio do mesmo token. Cartões internos, campos, chips, botões, sheets e menus flutuantes mantêm raios próprios por diferença semântica/funcional.
- Sem mudança de versão, pois a atualização é CSS em branch de validação. Sem merge, rebase, force-push ou deploy oficial.
- Próxima etapa: conferir status dos workflows da PR #369, revisar a prévia visual em mobile/desktop e tema claro/escuro. Só depois avançar para eventuais limpezas de CSS histórico, preservando cascata e estados legados.


## 35. Correção do contrato da Home e limpeza segura de CSS legado — 05/12/2026

- A execução CI do commit `c31a8a7` falhou no teste `check:dashboard`, não por regressão visual/funcional, mas porque a asserção exigia o literal `border-radius:16px` no cabeçalho, enquanto a centralização correta passou a usar `var(--ui-card-radius)`.
- Corrigida a asserção em `scripts/check-dashboard.mjs` para validar o token global. O cabeçalho mobile também foi alinhado ao mesmo token (antes tinha `border-radius:20px`), mantendo padding e disposição mobile.
- Limpeza de CSS legado em `.reg-menu-tile`: removidas declarações de altura, padding, gap, borda, raio, superfície, cor e sombra que eram substituídas pelo contrato global posterior com `!important`; removidas regras de hover e ajustes de altura/padding responsivos que também não tinham efeito. Preservados display, alinhamento, largura, tipografia, foco, ícones, textos, estrutura de grade, colunas por breakpoint e comportamento de telas estreitas.
- Atualizado `docs/UI-DESIGN-SYSTEM.md` para registrar que o raio do cabeçalho e cartões externos da Home deriva de `--ui-card-radius`, que os cartões internos mantêm a fórmula concêntrica e que a estrutura dos atalhos é separada da aparência global.
- Commits na branch `integration/mainline-ui-notes-20261203`: `02d5ad4` (raio mobile), `afd118e` (teste), `088a223` (limpeza CSS), `07bf53b` (documentação).
- Novo workflow `Prepare deployment distribution` para o commit documental `07bf53b` foi iniciado (run `47510418290`); no momento do registro, job `build` ainda estava em andamento. Não declarar CI concluído. A execução anterior `47510392795` foi cancelada pelo fluxo de execução.
- Nenhuma mudança funcional em Rotina, permissões, autenticação, banco, dados ou versão do aplicativo. Sem merge, rebase, force-push ou deploy oficial.
- Próxima etapa: acompanhar o CI atual, corrigir qualquer falha real com teste correspondente e depois inspecionar a prévia em Android/desktop e nos temas claro/escuro. Continuar a limpeza apenas em regras comprovadamente inativas; não apagar camadas que preservam estados ou responsividade.

## 36. Cabeçalho compartilhado e identidade da conta em Ajustes — 05/12/2026

- Aplicada a reorganização no componente compartilhado `R0()` de `index.html`, portanto alcança Painel, Rotina, Avaliações, Desempenho, Equipe, Gestão e Ajustes sem criar cabeçalhos isolados.
- Removida do cabeçalho de cada módulo a caixa duplicada “Conta conectada” com nome/usuário. O cabeçalho comum passa a apresentar somente o título e a descrição do módulo, com o marcador discreto “ÁREA ATUAL”; a faixa superior da aplicação continua responsável pela marca, sincronização global e notificações.
- O cartão de perfil já existente em Ajustes foi completado: nome da pessoa, `@usuário` quando disponível, tipo/função da conta (Master, Administrador, Gerente etc.) e estado de sincronização. O nome e a função permanecem conceitos separados.
- CSS legado de `.account-indicator` removido, sem criar camada de override. Mantidos tokens, cores, identidade azul-violeta, cartões, navegação, permissões, autenticação, sincronização e lógica de negócio.
- Commits na branch `integration/mainline-ui-notes-20261203`: `b0c29f2` (componente compartilhado), `5311dc7` (contrato automatizado) e `ee09a1c` (Design System).
- O teste `scripts/check-ui-standards.mjs` agora exige cabeçalho compartilhado, presença de nome/usuário/função no perfil de Ajustes e ausência do indicador antigo.
- A alteração está salva na branch da PR #369. CI e prévia atualizada ainda precisam ser consultados após os commits; não declarar validação completa antes dos resultados.
- PR #369 permanece aberta e draft; nenhuma mesclagem para `main` nem publicação em produção foi executada. A aprovação visual em Android/Chrome e desktop continua necessária.
- Próximo passo: acompanhar os workflows, corrigir eventual falha de contrato e abrir a prévia isolada atualizada para conferir todos os módulos em celular e desktop, tema claro e escuro.


## 37. Regra permanente de pesquisa antes de implementar — 05/12/2026

- Diretriz solicitada pelo usuário: antes de qualquer implementação ou alteração no programa Super Tudo, pesquisar referências atuais na internet; priorizar documentação oficial da Apple (Human Interface Guidelines e documentação técnica pertinente), fontes reconhecidas de UI/UX e, em seguida, documentação oficial da tecnologia/serviço envolvido.
- A pesquisa deve ser específica à tarefa. Para UI, consultar Apple HIG e sistemas de design/UI/UX reconhecidos; para Supabase, GitHub, Cloudflare, navegador, armazenamento, segurança ou outras tecnologias, consultar também suas documentações oficiais. Não usar apenas uma pesquisa genérica para justificar qualquer alteração.
- Registrar neste arquivo, a cada etapa relevante: pergunta/escopo pesquisado, fontes e links, princípios/requisitos extraídos, decisão técnica, arquivos/commits alterados, testes executados e pendências. Se a pesquisa indicar risco ou custo, registrar antes de implementar.
- Não confundir pesquisa com validação: referências orientam a solução, mas não substituem testes automatizados, inspeção visual real, teste em Android/desktop ou aprovação do usuário quando exigida.
- Fontes consultadas ao registrar esta regra e para orientar o futuro recurso de avatar/foto de perfil:
  - Apple Human Interface Guidelines — Image views: https://developer.apple.com/design/human-interface-guidelines/image-views (usar imagens para conteúdo fotográfico, manter escala/tamanho consistente e evitar tratar uma imagem passiva como controle interativo).
  - Apple Human Interface Guidelines — Images: https://developer.apple.com/design/human-interface-guidelines/images (considerar fatores de escala/resolução, formato adequado e testar em dispositivos reais).
  - Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/ (princípios gerais de plataforma, acessibilidade, layout e componentes).
  - Supabase Storage Image Transformations: https://supabase.com/docs/guides/storage/serving/image-transformations (redimensionamento, qualidade, WebP; transformação hospedada requer Pro ou superior conforme documentação consultada em 05/12/2026).
  - Supabase Storage buckets: https://supabase.com/docs/guides/storage/buckets/fundamentals (diferença entre buckets públicos/privados e URLs assinadas).
  - Supabase Storage access control: https://supabase.com/docs/guides/storage/security/access-control (políticas RLS controlam operações de arquivo).
  - Supabase Storage optimization: https://supabase.com/docs/guides/storage/production/scaling (reduzir dimensões, limitar upload e usar cache-control para reduzir tráfego).
  - Material Design 3 — Lists guidelines (referência de composição, alinhamento consistente de avatares e imagens na borda inicial das linhas): https://m3.material.io/components/lists/guidelines . A pesquisa encontrou também uma cópia espelhada com conteúdo de listas/avatares; preferir a fonte oficial Material quando disponível.
- Decisões preliminares para avatar, ainda não implementadas: uma imagem otimizada por pessoa; recorte de rosto coerente; gerar miniatura no dispositivo para evitar depender de transformação paga; fallback com iniciais; exibir foto somente quando identificar pessoa acrescentar valor; alinhar avatar consistentemente à esquerda do nome; manter texto/nome como identificação acessível; cache e acesso privado com autorização por empresa/usuário. Dimensões/qualidade finais devem ser definidas após verificar o código, os perfis e as políticas existentes, não presumidas.
- Este registro não autoriza por si só alterações de banco, políticas, autenticação, produção ou migrações. Preservar a regra de não publicar em produção nem fazer merge sem aprovação explícita.


## 38. Auditoria técnica e pesquisa do recurso de foto de perfil — 05/12/2026

- Pesquisa específica realizada antes de implementar: Apple Human Interface Guidelines — Image views (https://developer.apple.com/design/human-interface-guidelines/image-views), Apple HIG — Images (https://developer.apple.com/design/human-interface-guidelines/images), Material Design 3 — Lists guidelines (https://m3.material.io/components/lists/guidelines), Supabase Storage buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), Storage access control (https://supabase.com/docs/guides/storage/security/access-control), Storage upload JS (https://supabase.com/docs/reference/javascript/storage-from-upload) e Storage image transformations (https://supabase.com/docs/guides/storage/serving/image-transformations).
- Diretrizes extraídas: imagem de pessoa deve funcionar como avatar circular e consistente, alinhada no início das linhas; texto continua sendo identificação acessível; imagem passiva não deve receber comportamento de botão sem controle próprio; pré-escalar imagens reduz trabalho de renderização. Supabase distingue buckets públicos e privados; privado aplica RLS também à leitura. Upsert exige INSERT, SELECT e UPDATE. Transformação hospedada retorna WebP, mas não é necessária se a miniatura for gerada no cliente.
- Projeto Supabase conectado identificado como `super-tudo-teste` (ref `xsvcjfsgkropzdfcehsh`), estado ACTIVE_HEALTHY. Auditoria somente leitura; nenhuma tabela, política, bucket ou dado foi alterado.
- Estrutura existente: `public.profiles` já é a identidade canônica ligada a `auth.users`, com `id`, `display_name`, `username`, `full_name`, `login_email` e `active`; não criar cadastro paralelo. Existem 4 perfis no ambiente de teste. `public.org_members` associa usuários às empresas. A política `profiles_select` usa `private.can_view_profile(id)`, que permite leitura de perfis de membros ativos da mesma empresa. O app já possui cartão de conta em Ajustes, função `configProfileHeader()`, com fallback de iniciais, nome, usuário e tipo de conta.
- Segurança atual: `profiles` tem política SELECT, mas não política UPDATE para usuários autenticados; privilégios autenticados observados são somente SELECT. Portanto o upload e a gravação do caminho da foto exigem uma alteração deliberada e restrita de permissão, não apenas adicionar um campo no front-end.
- Bucket atual `rotinas-evidencias`: privado, limite 5 MB, JPEG/PNG/WebP, com políticas e caminhos específicos para evidências da Rotina. Não reutilizar nem ampliar suas políticas para avatares; isso misturaria finalidades e aumentaria a superfície de acesso.
- Decisão arquitetural preliminar: acrescentar `avatar_path` à tabela `profiles` existente; criar bucket separado `profile-avatars`, privado, com limite pequeno e somente WebP; gerar recorte quadrado no navegador antes do upload (alvo inicial 128×128 px, com ajuste de qualidade para respeitar limite de arquivo); usar caminho estável derivado do UUID autenticado; permitir leitura apenas a usuários autorizados pela mesma regra de visibilidade de perfil e escrita/remoção somente pelo próprio usuário. URLs assinadas de curta duração e cache em memória devem evitar downloads repetidos sem tornar as fotos públicas.
- O caminho estável e a gravação de `avatar_path` ainda precisam ser formalizados na migração e validados com as políticas reais. O upload de substituição precisa considerar explicitamente os privilégios INSERT/SELECT/UPDATE exigidos por upsert; remoção deve ser restrita ao proprietário.
- Escopo funcional proposto: primeiro adicionar gerenciamento de foto no cartão de conta em Ajustes; depois criar um componente/helper único de avatar para reutilizar em listas e cartões que identifiquem pessoas (Rotina, Desempenho, Avaliações, Gestão, histórico), sem inserir fotos em elementos sem contexto pessoal. Fallback de iniciais permanece para quem não cadastrou foto ou quando a imagem falhar.
- Status: pesquisa e auditoria de banco/código concluídas; implementação ainda não iniciada. Motivo: não alterar o banco nem abrir permissões até preparar e revisar uma migração versionada e testes de isolamento multiempresa. Nenhuma Edge Function foi publicada; nenhum bucket/policy/coluna foi criado. Nenhum merge ou deploy oficial.
- Próxima etapa: criar migração versionada e testes de RLS/storage para leitura entre membros da mesma empresa, bloqueio entre empresas, upload próprio, tentativa de sobrescrever/remover foto alheia e perfil sem foto; em seguida integrar UI de Ajustes e componente compartilhado, otimizar e testar no Android/Chrome e Safari/iOS.


## 39. Primeira proposta visual da coleção de avatares — 05/12/2026

- Continuidade da pesquisa registrada nas seções 37–38. Referências aplicadas: Apple HIG — Image views (https://developer.apple.com/design/human-interface-guidelines/image-views), com imagens em tamanho/proporção consistentes e sem confundir imagem passiva com controle; Supabase Storage — buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals) e access control (https://supabase.com/docs/guides/storage/security/access-control), mantendo a separação entre assets estáticos e fotos pessoais protegidas.
- Criada uma primeira proposta visual de cinco personagens originais para a identidade Super Tudo, com enquadramento circular consistente, diversidade de aparência e paleta variada. Os nomes de trabalho são Clássico, Moderna, Inteligente, Animada e Determinado; são apenas rótulos provisórios, não categorias de perfil.
- Foram geradas miniaturas de prova em 128×128 WebP. Tamanhos medidos: Clássico 3.282 bytes; Moderna 3.538 bytes; Inteligente 3.614 bytes; Animada 3.720 bytes; Determinado 3.202 bytes. Esses tamanhos são da primeira exportação e ainda podem mudar após aprovação e revisão de qualidade.
- A prancha de prévia foi criada para avaliação visual. Os arquivos individuais permanecem artefatos temporários desta sessão; **não foram adicionados ao repositório nem integrados ao aplicativo**, pois a coleção precisa de aprovação visual do usuário antes de virar identidade oficial.
- Nenhuma alteração foi feita em `index.html`, componentes, banco, tabela `profiles`, RLS, buckets, autenticação, Edge Functions ou produção. Não houve upload de fotos, migração, commit de assets nem deploy.
- Próximo passo após aprovação: refinar a coleção, retirar ou ajustar detalhes que não combinem com a marca, finalizar os cinco WebP otimizados, adicionar os assets à branch de prévia e então implementar a seleção de avatar no cartão de perfil em Ajustes. A foto pessoal continuará sendo um recurso separado, com miniatura otimizada e permissões próprias; a seleção de avatar não deve exigir upload.
- Validação pendente: aparência em 32–48 px, nitidez em telas de alta densidade, contraste nos temas claro/escuro, tamanho final dos arquivos e consistência de recorte. Não considerar o recurso de avatar implementado ou concluído.


## 40. Aprovação da direção visual dos avatares — 05/12/2026

- O usuário aprovou explicitamente a primeira proposta visual dos cinco avatares 3D exclusivos do Super Tudo. A coleção deixa de ser apenas referência conceitual e passa a ser a direção visual aprovada para finalização.
- Manter os cinco personagens e o enquadramento/estilo 3D apresentados na prancha aprovada. Os nomes atuais (Clássico, Moderna, Inteligente, Animada e Determinado) são rótulos provisórios; a escolha deve ser apresentada como avatar, sem associar aparência a gênero, cargo, permissão ou nível hierárquico.
- Pesquisa técnica desta etapa: Apple HIG — Image views (https://developer.apple.com/design/human-interface-guidelines/image-views); Supabase Storage access control (https://supabase.com/docs/guides/storage/security/access-control), buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), ownership (https://supabase.com/docs/guides/storage/security/ownership) e JavaScript upload (https://supabase.com/docs/reference/javascript/file-buckets-upload). A documentação atual reforça consistência de tamanho e pré-escala das imagens, separação por finalidade de bucket, restrições no upload e políticas RLS explícitas; bucket público pode servir imagens de perfil, mas a decisão deve considerar a expectativa de privacidade e a visibilidade multiempresa.
- Revisão do projeto conectado: `public.profiles` permanece a identidade canônica, com 4 perfis no ambiente de teste e sem colunas `avatar_key`/`avatar_path`; a tabela tem RLS e a auditoria anterior identificou ausência de política UPDATE autenticada. O recurso não pode ser implementado como simples alteração visual sem definir gravação segura dos campos e autorização.
- A branch de prévia contém o registro visual anterior, mas os arquivos binários dos cinco WebP ainda não foram adicionados ao GitHub. A prancha e os arquivos de 128×128 px continuam artefatos de trabalho desta sessão, não assets servidos pelo app.
- Decisão funcional aprovada: em Ajustes/Perfil, a pessoa poderá escolher foto pessoal, um dos cinco avatares ou voltar às iniciais. Um único perfil global deve alimentar todos os módulos; a mesma imagem será reutilizada onde a interface identifica uma pessoa. O app deve evitar duplicar upload e evitar consultas/downloads repetidos.
- Segurança ainda em aberto: definir se a foto pessoal será pública (a documentação Supabase cita fotos de perfil como caso comum para bucket público) ou privada com autorização de leitura por membros da mesma organização. Como o app é multiempresa e a política de perfil já limita leitura por organização, não relaxar visibilidade nem tornar imagens públicas por conveniência. Avaliar também usuários com vínculo a mais de uma organização.
- Próximos passos técnicos: (1) preparar e revisar migração versionada para `avatar_key` e `avatar_path` na tabela existente; (2) definir política de atualização que permita alterar somente os campos de avatar do próprio perfil, sem abrir edição de nome/username/estado; (3) bucket separado para foto pessoal, com tipo WebP e limite pequeno, política de upload/substituição/remoção pelo próprio usuário e leitura coerente com a visibilidade do perfil; (4) finalizar e adicionar os cinco assets aprovados; (5) implementar seletor em Ajustes e helper de avatar compartilhado; (6) otimizar foto no dispositivo e testar compressão, cache, RLS entre usuários/organizações, troca/remoção, fallback e telas mobile/desktop.
- Limitação de execução desta etapa: não foi possível gerar uma migração corretamente pela rotina recomendada do Supabase CLI `supabase migration new` neste ambiente; não inventar timestamp/arquivo de migração nem aplicar DDL direto ao projeto. Também não conceder UPDATE amplo nem criar bucket/políticas improvisadas. Nenhuma alteração de banco, bucket, RLS, autenticação ou runtime foi executada.
- Sem merge, rebase, force-push ou deploy oficial. A aprovação do estilo não equivale à aprovação de política de privacidade nem autoriza publicar mudanças em produção.


## 41. Retomada e auditoria de divergência da PR #369 — 05/12/2026

- Retomada a partir do checkpoint 40 e conferidos novamente o arquivo de continuidade em `main` e na branch `integration/mainline-ui-notes-20261203`, o estado da PR #369, o commit atual da branch e a comparação entre as referências.
- Estado confirmado: PR #369 permanece aberta, em rascunho, com base `main` e head `integration/mainline-ui-notes-20261203`; último head consultado: `2b3b2425c943776001fe06197e595158ad812e59`. A PR registra 553 commits no head.
- A comparação GitHub entre `main` e a branch está **divergente**: branch 553 commits à frente e 37 commits atrás; merge-base `8e732ea0cd9073567a69e29875e881dbc0d57643`; `main` está em `32855a1befe713b90cef79a5efcf211023714232`. A lista de diferenças inclui arquivos centrais como `index.html`, `routine.js`, `notes.js`, scripts de validação, workflow e documentação.
- O status associado ao head `2b3b242` não apresenta checks/statuses registrados (total_count 0). Isso não equivale a pipeline aprovado nem a validação visual/manual.
- **Decisão de segurança:** não fazer merge, rebase, force-push, atualização da base ou cherry-pick em lote nesta retomada. A divergência é grande e envolve arquivos críticos; primeiro é necessário reconciliar os 37 commits posteriores da main com a branch, analisar conflitos por arquivo e validar a intenção de cada mudança, sem sobrescrever correções recentes da main.
- O recurso de avatar continua aprovado apenas em direção visual e especificação. Não há assets no repositório nem implementação no app; não houve alteração de banco, Storage, RLS, autenticação ou deploy nesta etapa.
- Próxima etapa segura: montar uma reconciliação arquivo a arquivo da PR #369 com a main atual, identificando quais mudanças da PR ainda são necessárias, quais já existem na main e quais exigem resolução manual. Depois disso, retomar a implementação dos avatares em branch limpa/atualizada, começando por uma solução de armazenamento e autorização documentada e testável.
- Nenhum código do aplicativo foi alterado nesta retomada; esta seção registra somente auditoria de GitHub e decisão de proteção da linha de integração.


## 42. Correção da auditoria da divergência e CI atual da PR #369 — 05/12/2026

- Correção importante da seção 41: a comparação correta entre o merge-base `8e732ea0cd9073567a69e29875e881dbc0d57643` e a `main` atual (`d09c7e90d78a37ab079feabae1f4b82362f611fd`) retorna **38 commits à frente na main e somente CONTINUIDADE-CHATGPT.md alterado**. Os commits posteriores da main são documentais; não representam 37 conjuntos de mudanças de código que precisem ser reaplicados.
- A branch da PR contém o commit de integração anterior e permanece divergente em contagem histórica por causa desses registros documentais. A comparação da PR contra a base de integração mostra alterações de código intencionais em 27 arquivos; não se deve confundir esse diff da PR com o conjunto de commits documentais que avançou a main.
- Estado atual consultado no GitHub: PR #369 aberta, draft, HEAD `43c1e6706fc7f8a1ce7fef9a9f3fd96231752d0e`, `mergeable=true`, `mergeable_state=clean`; 27 arquivos alterados, 4.681 adições e 435 remoções. Não há conflito bloqueando a PR segundo o estado atual do GitHub.
- CI do HEAD `43c1e67`: seis workflows concluídos com sucesso — teste de remediação de dependências, validação de login/restauração de sessão, auditoria de dependências, compatibilidade Node.js, validação Windows e preparação da distribuição.
- Build principal run `47512512474` concluiu **success**. Todos os contratos e verificações do job passaram, incluindo sync, hierarquia de setores, Progresso, Home/dashboard, navegação, sons, notificações, Rotina, Service Worker, pickers, receitas, Notas, CSV, versão, build protegido, configuração Cloudflare e bloqueio de vulnerabilidades altas/críticas.
- Etapa `Deploy isolated test preview` passou; `Deploy protected distribution to Cloudflare Workers` ficou **skipped**. A prévia isolada disponível para inspeção é https://super-tudo-pr369.josealissondos.workers.dev. CI verde não substitui inspeção visual real no Android/Chrome, desktop e temas claro/escuro.
- Próximo passo prático: validação visual do usuário na prévia, especialmente os cartões da Home (incluindo Alertas e Progresso), cabeçalho compartilhado, Ajustes, Rotina, Notas e Avaliações. Registrar defeitos concretos antes de novas alterações. A PR continua draft e não foi mesclada; produção não foi publicada.
- O recurso de avatares permanece na fila após a validação da identidade visual da PR: assets ainda não estão no repositório e nenhuma mudança de banco, Storage, RLS ou autenticação foi feita.
- Nenhum código do aplicativo foi alterado nesta etapa; somente a documentação de continuidade foi corrigida/atualizada.


## 43. Retomada dos avatares: validação dos assets e decisão de privacidade — 05/12/2026

- Retomada após a aprovação visual da seção 40. Os cinco arquivos originais de avatar estão disponíveis no ambiente de trabalho e foram inspecionados individualmente: `classico.webp` (3.282 bytes), `moderna.webp` (3.538 bytes), `inteligente.webp` (3.614 bytes), `animada.webp` (3.720 bytes) e `determinado.webp` (3.202 bytes). Todos são WebP 128×128 px. A prancha de referência confirma os cinco personagens aprovados. **Ainda não foram adicionados ao repositório nem integrados ao runtime**.
- Pesquisa atual antes de qualquer implementação: Apple HIG — Image views (https://developer.apple.com/design/human-interface-guidelines/image-views), que recomenda tratar imagens como conteúdo passivo, manter proporções/tamanhos consistentes e pré-escalar quando possível; Supabase Storage — Buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), Access control (https://supabase.com/docs/guides/storage/security/access-control) e Ownership (https://supabase.com/docs/guides/storage/security/ownership), atualizados em dezembro de 2026; MDN — Canvas toBlob (https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob), para compressão WebP no dispositivo. A documentação Supabase confirma que bucket privado exige RLS também para download; bucket público permite que qualquer pessoa com a URL baixe a imagem; e upsert exige SELECT e UPDATE além de INSERT.
- Decisão técnica mantida: os cinco avatares predefinidos devem ser assets estáticos do próprio app e gravar somente uma chave no perfil; não precisam de upload para Storage. Fotos pessoais serão tratadas separadamente. Não reutilizar o bucket privado de evidências da Rotina.
- Privacidade ainda não fechada: antes de criar bucket ou políticas, precisamos escolher entre foto pública por URL e bucket privado com leitura autorizada a membros da mesma organização. Como o Super Tudo é multiempresa e os perfis já têm visibilidade limitada por organização, não adotar bucket público automaticamente. Se privado, desenhar leitura, URLs temporárias/cache e acesso a perfis com mais de uma organização; escrita e remoção devem ser exclusivas do próprio usuário.
- Revalidação do GitHub nesta retomada: PR #369 continua aberta, draft e com `mergeable=true`; o head avançou para `696fb5d0da12535d45fe24f4f85d098b31799797` (commit documental). O registro de CI verde da seção 42 corresponde ao commit de código `43c1e6706fc7f8a1ce7fef9a9f3fd96231752d0e`; não declarar que os checks foram executados novamente no head documental sem consultar os runs específicos. A prévia continua sendo https://super-tudo-pr369.josealissondos.workers.dev. Nenhum merge ou deploy oficial.
- Próxima etapa segura: revisar os contratos atuais de carregamento de perfil e de sessão no código-fonte legível, além da política de acesso entre organizações, e então preparar uma migração versionada revisável — sem aplicar DDL diretamente. Em paralelo, empacotar os cinco WebP aprovados na branch de prévia. Só depois implementar o seletor em Ajustes e o componente compartilhado de avatar. Testar upload, substituição, remoção, compressão no aparelho, fallback, cache e isolamento entre empresas antes de habilitar para usuários.
- Nesta etapa não houve alteração de código, banco, Storage, RLS, autenticação, Edge Functions ou produção. O trabalho foi inspeção de assets, pesquisa de documentação atual e atualização deste checkpoint.


## 44. Auditoria de autorização para fotos pessoais — 05/12/2026

- Seguindo a etapa 43, foi feita consulta somente leitura ao projeto de teste Supabase `xsvcjfsgkropzdfcehsh`. A política `profiles_select` continua limitada a `private.can_view_profile(id)`; não há política UPDATE para `public.profiles`. As políticas atuais de Storage listadas são exclusivas do bucket `rotinas-evidencias`; nenhuma política de avatar existe. Não foi feita escrita no banco.
- A função existente `private.can_view_profile(p_target_user_id uuid)` é SQL, STABLE, SECURITY DEFINER, usa `search_path = ''` e permite leitura quando o alvo e o usuário autenticado têm vínculo ativo em pelo menos uma mesma organização. A função já concede EXECUTE a `authenticated`. Isso oferece uma base real para autorizar leitura de fotos pessoais sem expor URLs publicamente, inclusive para perfis com múltiplas organizações.
- Direção recomendada para a arquitetura, ainda como proposta e não aplicada: bucket separado `profile-avatars` **privado**; caminho de objeto baseado no UUID do perfil; política SELECT de Storage delegando à regra já existente `private.can_view_profile(uuid)`; INSERT/UPDATE/DELETE restritos ao próprio `auth.uid()`. Para substituição via upsert, criar explicitamente as permissões SELECT e UPDATE necessárias, com USING e WITH CHECK limitados ao caminho próprio. Não reaproveitar nem ampliar políticas de evidências da Rotina.
- Para a tabela `profiles`, a opção mais restrita é conceder privilégio UPDATE somente às colunas novas de avatar (por exemplo, `avatar_key` e `avatar_path`), acompanhado de política de linha UPDATE do próprio perfil com USING e WITH CHECK. Não conceder UPDATE geral à tabela. Validar também o caso de perfil inativo/sem vínculo ativo antes de fechar a política, pois a regra atual de leitura depende de membership ativo.
- Fotos pessoais devem ser pré-processadas no navegador para WebP quadrado 128×128 e limite de tamanho validado no cliente e no bucket. Avatares predefinidos permanecem assets estáticos sem Storage. Para exibição compartilhada, avaliar criação em lote de URLs assinadas e cache em memória com renovação; não criar uma chamada por avatar em cada componente/linha.
- Changelog Supabase consultado: https://supabase.com/changelog.md. Não foi encontrado breaking change recente que altere a semântica necessária de Storage/RLS para este escopo; o changelog alerta, porém, que Supabase CLI v3 mudou comandos e defaults e exige confirmação para mudanças hospedadas. Seguir a CLI instalada e sua ajuda oficial, sem presumir sintaxe antiga.
- Fontes adicionais desta auditoria: Supabase Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control), Buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), Ownership (https://supabase.com/docs/guides/storage/security/ownership), tutorial oficial de gestão de usuário e foto (https://supabase.com/docs/guides/getting-started/tutorials/with-angular) e MDN Canvas toBlob (https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob).
- Nenhuma migração, coluna, grant, policy, bucket, upload, Edge Function ou alteração no aplicativo foi aplicada. Próximo passo: preparar a migração versionada e testes RLS isolados, incluindo usuário da mesma empresa, empresa diferente, usuário em duas empresas, usuário inativo, tentativa de alterar perfil alheio e substituição/remoção de foto. Executar primeiro em branch/ambiente de teste e validar advisors antes de habilitar a UI.


## 45. Decisão de migração e isolamento da funcionalidade de avatar — 05/12/2026

- Revalidação do esquema real: `public.profiles` tem atualmente as colunas `id`, `display_name`, `active`, `created_at`, `username`, `login_email` e `full_name`. O papel `authenticated` tem SELECT em todas elas e não tem UPDATE em nenhuma. A única policy da tabela é `profiles_select`, baseada em `private.can_view_profile(id)`.
- Pesquisa oficial Supabase consultada nesta etapa: Column Level Security (https://supabase.com/docs/guides/database/postgres/column-level-security), RLS (https://supabase.com/docs/guides/database/postgres/row-level-security) e Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control). A documentação alerta que privilégio por coluna é avançado e que queries com `select *` falham quando há colunas sem SELECT. Como SELECT atual é concedido à tabela inteira, manter esse privilégio intacto evita quebrar consultas existentes; conceder UPDATE apenas às colunas novas de avatar evita UPDATE geral. Essa combinação precisa ser testada com os padrões reais do app antes de aplicar.
- Direção da migração proposta: adicionar `avatar_key` e `avatar_path` a `public.profiles`; manter SELECT de tabela; conceder UPDATE somente nessas colunas ao papel `authenticated`; criar policy UPDATE restrita a `id = auth.uid()` tanto em USING quanto em WITH CHECK. Não criar uma tabela paralela de pessoas/perfis. A política de leitura existente continua controlando quem pode ver os campos do perfil.
- Storage proposto: bucket separado `profile-avatars`, privado, apenas `image/webp`, limite inicial de 100 KB; objeto em caminho determinístico `<auth.uid()>/avatar.webp`. INSERT/UPDATE/DELETE limitados ao próprio UUID; SELECT autorizado por `private.can_view_profile(uuid)`, com validação segura da forma do caminho antes de converter UUID. Upsert deve ser coberto por INSERT, SELECT e UPDATE, sempre com a restrição de dono. Não alterar o bucket de evidências da Rotina.
- A auditoria da branch confirma que PR #369 foi explicitamente criada para integrar UI/Notas/Rotina sem alterar autenticação, banco ou migrations. Portanto, o trabalho de avatar não deve ser misturado à PR #369. Próxima implementação deve começar em branch própria baseada na `main`, com PR separada e prévia isolada, preservando o escopo e a revisão da PR #369.
- Nenhuma migração foi criada ou aplicada nesta etapa; nenhum grant, policy, bucket, função ou dado foi alterado. Não foi feita alteração de código. Próximo passo: abrir branch dedicada a avatares a partir de `main`, adicionar a migração versionada após revisão final do SQL, validar em ambiente de teste e implementar em etapas.


## 46. Primeira migração de avatares preparada em branch isolada — 05/12/2026

- Criada a branch `feature/profile-avatars` a partir da `main` (base inicial `dc7e737c6de45435f8695bd79750def9523312dd`), mantendo a PR #369 sem alterações de banco/migrations e sem misturar os escopos.
- Adicionado em modo versionado, ainda não aplicado, o arquivo `supabase/migrations/20261205111637_add_private_profile_avatars.sql` (commit inicial da branch `0bfab9481383cd079466941fab6ef43e12d6bb2c`). Ele adiciona `avatar_key` e `avatar_path` à tabela canônica `profiles`, valida as cinco chaves de avatar e o formato de caminho da foto, concede UPDATE apenas nessas duas colunas, cria policy de UPDATE apenas do próprio perfil, cria bucket privado `profile-avatars` (WebP, 100 KB) e políticas de Storage para leitura entre membros ativos da mesma empresa e escrita/substituição/remoção apenas pelo próprio usuário.
- A migração mantém o SELECT existente na tabela inteira, evitando restringir colunas e quebrar consultas que usem `select *`; não concede UPDATE geral. A leitura dos objetos usa `private.can_view_profile(uuid)` já existente e valida o formato do caminho antes do cast UUID. O bucket existente `rotinas-evidencias` permanece intocado.
- Verificações feitas: arquivo relido do GitHub após criação; transação BEGIN/COMMIT presente; 5 policies esperadas; bucket `profile-avatars` não existia no projeto de teste; a lista de migrations aplicadas ainda termina em `20261203101120`, portanto esta migração **não foi aplicada**. A PR #369 continua aberta e draft, sem mudança no seu escopo.
- Limitação da validação atual: ainda não houve execução SQL, teste automatizado de migration/RLS, upload ou validação em navegador. Antes de aplicar, revisar o SQL em ambiente isolado e testar: leitura do próprio avatar, leitura por membro da mesma empresa, bloqueio de outra empresa, usuário com múltiplas empresas, perfil inativo, tentativa de gravar/remover objeto alheio, substituição via upsert e remoção sincronizada do campo `avatar_path`.
- Próximo passo: revisar a migração com teste transacional/ambiente de branch Supabase e adicionar testes automatizados de contrato para o formato das policies. Só então implementar o processamento WebP no cliente e o seletor em Ajustes. Não aplicar migração no projeto compartilhado nem publicar produção sem validação explícita.


## 47. Revisão de RLS dos avatares: acesso próprio sem vínculo ativo — 05/12/2026

- Revisão estática da migração 20261205111637_add_private_profile_avatars.sql encontrou uma condição de borda: a policy existente profiles_select usa private.can_view_profile(id), que exige vínculo ativo do usuário visualizador e do perfil-alvo na mesma organização. Sem vínculo ativo, o titular poderia ficar sem conseguir ler a própria linha de profiles; isso também impediria o fluxo normal de UPDATE protegido por RLS.
- Correção versionada na branch feature/profile-avatars: adicionadas policies permissivas específicas profiles_select_own_avatar e profile_avatars_select_own, ambas limitadas a auth.uid(). Assim, o titular pode consultar o próprio perfil/foto mesmo sem membership ativo; qualquer outro perfil/objeto continua sujeito à policy de mesma organização baseada em private.can_view_profile(uuid). As policies de INSERT/UPDATE/DELETE de Storage continuam restritas ao caminho determinístico do próprio UUID.
- Auditoria somente leitura confirmou: storage.objects concede ao papel authenticated os privilégios de tabela SELECT/INSERT/UPDATE/DELETE necessários para as operações previstas, enquanto o RLS existente limita operações por bucket; os helpers storage.foldername(text) e storage.filename(text) existem e são funções imutáveis. A tabela profiles mantém apenas a policy de leitura por organização antes da migração; a nova policy de leitura própria será acrescentada pela migração.
- Documentação oficial consultada nesta revisão: Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control), atualizada em 03/12/2026, confirma que policies de storage.objects controlam downloads e uploads e que upsert requer SELECT e UPDATE além de INSERT. A KB oficial (https://supabase.com/kb/troubleshooting/storage-error-403-forbidden-new-row-violates-row-level-security-policy-on-upload-a94384), atualizada em 04/11/2026, explica que upsert precisa conseguir ler a linha retornada; por isso a policy SELECT própria cobre o objeto recém-criado. Changelog oficial (https://supabase.com/changelog?tags=storage) registra Storage Object Versioning em Public Alpha em 01/12/2026; não habilitar versionamento para este bucket sem decisão explícita sobre retenção de versões e remoção definitiva de fotos antigas.
- Advisors de segurança do projeto de teste foram consultados como baseline antes da migração. Os avisos retornados referem-se a objetos já existentes (incluindo funções public.sync_pull/public.sync_push SECURITY DEFINER e proteção de senha vazada desativada); não há como atribuí-los à migração, que ainda não foi aplicada. Nenhum advisor novo de avatar pode ser inferido sem aplicar e testar em ambiente isolado.
- Estado de validação: a correção foi gravada no arquivo versionado (commit 7a26f62d88c2ea6d322e91d19d43e3a30792928c); foram conferidos o texto da migração, as policies existentes, os grants de Storage, a função private.can_view_profile e a documentação oficial. Ainda não houve execução da migração, teste de SQL/RLS com JWTs de perfis diferentes, upload/upsert/delete real ou teste de interface. A branch de desenvolvimento Supabase não foi criada porque o fluxo de criação exige confirmar possível custo horário; não criar sem transparência e confirmação do custo.
- Nenhuma alteração foi aplicada ao banco compartilhado, ao Storage, à autenticação, à UI ou à produção. PR #369 permanece independente e sem mudança de escopo. Próximo passo: obter um ambiente de teste isolado sem custo não aprovado ou preparar um teste local real de Postgres/Supabase; validar os sete cenários de autorização antes de abrir PR da funcionalidade de avatar.

## 48. Estratégia sem cobrança para desenvolvimento e testes (2026-12-05)
- O usuário definiu como requisito que o desenvolvimento do Super Tudo seja conduzido sem assumir custos novos; não criar projetos, branches, serviços, planos pagos ou recursos com cobrança sem autorização explícita.
- Pesquisa atual consultada antes da decisão:
  - Supabase Local Development & CLI: https://supabase.com/docs/guides/local-development — a stack local executa Postgres, Auth e Storage na máquina do desenvolvedor e não consome a franquia do projeto hospedado.
  - Supabase Local Development: https://supabase.com/docs/guides/local-development?package-manager=yarn&queryGroups=package-manager — confirma que o desenvolvimento local é gratuito e não consome quota do projeto remoto.
  - Supabase Deployment: https://supabase.com/docs/guides/deployment — desenvolvimento local + migrations versionadas + implantação por GitHub/CLI funcionam em todos os planos; Preview Branches são recurso Pro.
  - Supabase Billing: https://supabase.com/docs/guides/platform/billing-on-supabase e https://supabase.com/pricing — Free inclui até dois projetos por organização, mas não inclui branching; limites de armazenamento, banco, egress e pausa por inatividade se aplicam.
  - Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/ — plano Free possui limites de requisições/CPU e outros recursos; acompanhar consumo e não habilitar recursos pagos.
- Decisão: não criar a branch Supabase paga solicitada anteriormente. O custo cotado foi US$ 0,01344/hora; o usuário não autorizou e pediu alternativa sem cobrança. Nenhuma cobrança foi iniciada.
- Caminho escolhido: (1) testar migrations, Postgres, Auth, Storage e RLS em stack Supabase local com CLI + runtime compatível com Docker, quando houver computador/ambiente disponível; (2) manter migrations e testes versionados no GitHub; (3) usar verificações estáticas/CI dentro das franquias gratuitas disponíveis, sem presumir que minutos ilimitados; (4) só aplicar migrations ao projeto remoto existente após revisão e testes, com autorização do usuário; (5) manter hospedagem atual dentro dos limites gratuitos e monitorar quotas.
- Limitação importante: a stack local exige computador, espaço em disco e runtime de containers; o software CLI é gratuito, mas isso não significa custo operacional absolutamente zero. O plano Free do Supabase também tem limites e pode pausar projetos inativos. Não prometer operação ilimitada ou sem custos em qualquer escala.
- A migração de avatar continua apenas preparada na branch GitHub feature/profile-avatars; não foi aplicada ao Supabase remoto, nem validada em banco local ainda. A branch paga do Supabase não foi criada. Nenhum bucket, política ou coluna foi criado no banco compartilhado.
- Próximas ações: auditar se o repositório já contém configuração/fixtures para Supabase local e testes de RLS; preparar o ambiente local reproduzível sem ligar a branch paga; validar os casos de acesso próprio, mesmo-organização, outra organização, membro inativo e upload/replace/delete; registrar os resultados antes de abrir PR da funcionalidade.

## 49. Auditoria do repositório para viabilizar testes gratuitos (2026-12-05)
- Conferido diretamente no GitHub: o repositório já possui `supabase/config.toml` (não é necessário criar um do zero). Ele declara as configurações JWT de `login-usuario`, `login-empresa` e `bug-reports`.
- O workflow `.github/workflows/check-supabase-functions.yml` já executa validações de configuração e `deno check` para Edge Functions; não executa uma stack Postgres/Auth/Storage local nem valida políticas RLS.
- `package.json` contém uma suíte de verificações Node para UI, sincronização, setores, Rotina, Service Worker, pickers, receitas, notas, notificações, navegação, importações, performance e versão. Não há script dedicado de teste de migrations/RLS identificado nessa inspeção.
- Caminho incremental sem custo: aproveitar `supabase/config.toml`, adicionar configuração/testes locais compatíveis com o CLI sem tocar no projeto remoto; primeiro validar se as migrations existentes conseguem reconstruir o esquema local; depois acrescentar testes RLS específicos da migração de avatar. Não adicionar serviço pago nem executar deploy como parte dos testes.
- Observação: GitHub Actions pode consumir franquia/minutos conforme o tipo de conta e repositório; usar os workflows já existentes e evitar jobs pesados/repetidos. O ambiente local é a opção principal para testes de banco/Storage/RLS.
- Fontes e princípios de execução sem custo estão registrados na seção 48. Nenhuma migration foi aplicada; nenhuma alteração funcional foi feita nesta etapa.

## 50. Teste isolado gratuito para a migração de avatares (2026-12-05)
- Confirmado pela API do GitHub que `AFSKY001/super-tudo` é repositório público (`private=false`). Segundo a documentação oficial do GitHub, runners padrão hospedados em repositórios públicos são gratuitos e não consomem a franquia de minutos; o workflow usa exclusivamente `ubuntu-latest`, sem runners maiores, artefatos ou armazenamento de longa duração. Fontes: https://docs.github.com/en/actions/concepts/billing-and-usage e https://docs.github.com/en/billing/concepts/product-billing/github-actions.
- Para evitar depender da reconstrução incompleta de todo o banco, foi criado um projeto Supabase temporário dentro do runner do GitHub Actions. O workflow não recebe token Supabase, senha do banco, project ref nem qualquer segredo; não executa comandos `--remote` e não se conecta ao projeto hospedado. A stack é descartada ao final.
- Arquivos criados somente na branch `feature/profile-avatars`:
  - `.github/workflows/profile-avatar-validation.yml`: CLI Supabase fixada em 3.5.0; prepara ambiente descartável, inicia stack local, aplica somente fixture + migration de avatar, executa pgTAP e encerra a stack.
  - `supabase/avatar-validation/20261205000000_test_profile_prerequisites.sql`: fixture isolada com estrutura mínima de `profiles`/`org_members`, RLS base e definição de `private.can_view_profile` copiada da definição consultada no projeto real.
  - `supabase/avatar-validation/profile_avatar_rls_test.sql`: 26 assertions pgTAP para colunas/grants, bucket privado WebP/100 KiB, leitura própria, leitura entre membros ativos da mesma organização, bloqueio entre organizações, acesso próprio após vínculo inativo, validação de avatar preset/foto, e upload/substituição/exclusão apenas do próprio objeto.
- A fixture usa o serviço Storage real do Supabase local; apenas as tabelas auxiliares de perfil/organização são simuladas com a forma e a função de autorização observadas no projeto remoto. Isso testa a migration e as políticas com roles/RLS reais no Postgres local, mas não substitui a validação final por cliente Supabase JS nem a verificação no schema completo de produção.
- A documentação Supabase consultada orienta testar RLS por role e claim JWT, conferir operações permitidas e negadas, e usar pgTAP local: https://supabase.com/docs/guides/database/postgres/testing-row-level-security, https://supabase.com/docs/guides/local-development/testing-and-linting e https://supabase.com/docs/guides/local-development/cli/getting-started. O CLI v3.5.0 removeu suporte a Postgres 14; o projeto de teste usa a configuração padrão gerada pelo CLI atual, sem pin de Postgres 14: https://github.com/supabase/cli/releases/tag/v3.5.0.
- Execução automática criada no commit `f2b67f012a640b40d496b29d1443f7e79a2bf518`, run ID `47515460735`, link https://github.com/AFSKY001/super-tudo/actions/runs/47515460735. No momento deste registro, o run foi aceito e ainda estava pendente; não declarar sucesso até obter o resultado final e revisar os logs.
- Bloqueio conhecido mantido: a árvore atual contém duas migrations não presentes no histórico aplicado do Supabase (`20261126000100` e `20261126123000`), além de não conter um snapshot completo do schema inicial. Por isso, não executar `supabase db reset` sobre o diretório principal do repositório nem afirmar que a pilha inteira pode ser reconstruída ainda. O teste isolado evita esse risco sem mascarar essa pendência.
- Nenhum PR foi aberto, nenhuma alteração foi mesclada, nenhuma migration foi aplicada ao projeto remoto e nenhum bucket/policy/coluna foi criado em produção. A migração continua apenas na branch GitHub `feature/profile-avatars`.

## 51. Revisão estática da suíte de avatar e estado da execução CI (2026-12-05)
- Revisada a contagem da suíte: 26 assertions declaradas em `plan(26)`, distribuídas em 2 verificações de coluna, 5 verificações de grants/configuração, 10 consultas/atualizações que retornam linhas, 6 bloqueios por RLS sem linhas e 3 operações que devem lançar erro. Ajustado o teste de limite do bucket para comparar explicitamente `bigint`.
- Último commit de teste: `bd8b118e68182f889a5e7866b10b8778c3769998` na branch `feature/profile-avatars`.
- A execução CI observada até agora é o run `47515460735` (commit anterior `f2b67f0`), ainda em estado `pending`, sem jobs reportados pelo endpoint de Jobs. Não há resultado de execução disponível; não declarar a suíte aprovada. A alteração posterior do cast foi salva no GitHub, mas ainda não há confirmação de novo run para esse commit.
- Próximo passo obrigatório: obter uma execução concluída e examinar os logs; corrigir apenas erros demonstrados pelo teste. Não abrir PR de integração nem aplicar a migration remota antes de ter resultado válido.
- Nenhuma cobrança, conexão remota, deploy ou alteração de banco foi feita.

## 52. Atualização do primeiro ciclo de CI isolado (2026-12-05)
- Correção do estado anterior: o run `47515460735` foi cancelado automaticamente quando um commit de ajuste chegou enquanto ele estava pendente; não foi falha de SQL nem teste executado.
- O run atual é `47515522748`, commit `bd8b118e68182f889a5e7866b10b8778c3769998`: https://github.com/AFSKY001/super-tudo/actions/runs/47515522748.
- Etapas concluídas com sucesso: checkout, instalação do Supabase CLI 3.5.0 e preparação do projeto temporário. A etapa `supabase start` está em execução; o banco ainda não foi resetado e pgTAP ainda não rodou. Portanto, nenhum resultado de permissão foi aprovado até aqui.
- O ambiente é descartável e sem vínculo remoto/segredos. O run usa runner padrão de repositório público; não há cobrança de minutos de Actions por esse uso. A stack temporária só existe durante o job.

## 53. Correções após o primeiro teste real de RLS/Storage (2026-12-05)
- O primeiro ciclo do workflow confirmou que a stack local inicia, aplica as duas migrations isoladas e reconstrói o banco sem erros. O pgTAP falhou por dois defeitos na suíte, não por falha de aplicação da migration:
  1. A fixture local não reproduzia as permissões reais da tabela `profiles`: os privilégios padrão do projeto local deixavam `UPDATE` disponível em colunas não-avatar. A consulta somente leitura ao Supabase remoto confirmou que `authenticated` possui `SELECT` na tabela, sem grant de `UPDATE` na tabela/colunas. A fixture agora revoga os grants padrão e concede apenas `SELECT`, depois a migration concede UPDATE apenas em `avatar_key` e `avatar_path`. O teste volta a verificar que `display_name` não pode ser alterado.
  2. O Storage bloqueia corretamente exclusão direta via SQL por meio de `storage.protect_delete()`; a documentação oficial diz que objetos devem ser removidos pela Storage API, não por SQL. Removidas as duas assertions de DELETE SQL e criado teste de integração HTTP que faz upload com JWTs locais, remove o próprio avatar e tenta remover o avatar de outro usuário da mesma organização, conferindo via list API que o objeto do outro usuário permanece.
- Arquivos alterados/criados na branch `feature/profile-avatars`:
  - `supabase/avatar-validation/20261205000000_test_profile_prerequisites.sql`: revoga grants padrão em `profiles` e concede apenas SELECT para refletir a permissão real observada.
  - `supabase/avatar-validation/profile_avatar_rls_test.sql`: 24 assertions pgTAP; mantém upload e replace em RLS e retira DELETE direto em SQL.
  - `supabase/avatar-validation/storage_api_delete_test.cjs`: teste HTTP de exclusão pelo Storage API, usando apenas JWT/keys locais efêmeros.
  - `.github/workflows/profile-avatar-validation.yml`: acrescenta etapa de teste da exclusão por Storage API.
- A documentação oficial foi consultada antes das alterações: Supabase Database Functions (controle explícito de EXECUTE, `SECURITY DEFINER` com `search_path = ''` e verificação de identidade): https://supabase.com/docs/guides/database/functions; Supabase Storage Delete Objects (remoção pela API, nunca SQL): https://supabase.com/docs/guides/storage/management/delete-objects; Supabase CLI status env (exporta API_URL/JWT_SECRET/ANON_KEY locais): https://supabase.com/docs/reference/cli/supabase-config; PostgreSQL column privileges e herança de grant de tabela: https://www.postgresql.org/docs/current/infoschema-column-privileges.html e https://www.postgresql.org/docs/current/sql-grant.html.
- Decisão de segurança: não foi necessário migrar a atualização do avatar para RPC `SECURITY DEFINER`; a consulta ao banco real demonstrou que o papel `authenticated` não possui UPDATE de tabela, e o grant de UPDATE é limitado às duas colunas novas. A política de UPDATE continua limitada ao próprio `auth.uid()`. Se os grants do projeto mudarem, essa premissa deve ser auditada novamente antes de aplicar a migration.
- Nova execução CI: run `47515851845`, link https://github.com/AFSKY001/super-tudo/actions/runs/47515851845. No momento do registro, o run ainda está em andamento na inicialização do Supabase local; não há resultado novo do pgTAP ou do teste HTTP. O run anterior `47515522748` falhou por fixture/gravação SQL descritos acima e foi encerrado com a stack temporária parada.
- Nenhuma cobrança, branch paga, deploy, PR, migration remota ou mudança no banco compartilhado foi realizada.

## 54. Ajuste da conferência Storage API e auditoria do contrato de login (2026-12-05)
- Run `47515851845`: a etapa de banco passou integralmente (`supabase db reset` OK; pgTAP `Files=1, Tests=24, Result: PASS`). A etapa HTTP fez upload dos dois avatares e conseguiu excluir o próprio objeto; a falha foi apenas na assertion que listava o bucket pela raiz e esperava encontrar objetos aninhados. A resposta da raiz foi vazia, então o teste não provou que o arquivo de outro usuário havia sumido; a assertion estava consultando o nível errado.
- Pesquisa oficial antes da correção: Supabase JavaScript Storage list files (a listagem aceita um caminho/pasta e retorna os objetos dentro dela): https://supabase.com/docs/reference/javascript/file-buckets-list; Supabase Storage delete objects (usar API `remove`, nunca SQL): https://supabase.com/docs/guides/storage/management/delete-objects; Supabase JavaScript remove: https://supabase.com/docs/reference/javascript/file-buckets-remove.
- Correção em `supabase/avatar-validation/storage_api_delete_test.cjs`: agora a função de listagem recebe o UUID da pasta como prefixo; após excluir a própria foto, verifica que a pasta própria está vazia e que a foto do colega da mesma organização continua visível; após tentar excluir a foto do colega, verifica novamente dentro da pasta dele que o arquivo permanece. O endpoint de remoção segue sendo o Storage API oficial.
- Commit da correção: `b01f62abd145817d90bcbb4f909952f18c7815b3`. Novo run `47516042424`: https://github.com/AFSKY001/super-tudo/actions/runs/47516042424. Preparação, checkout, instalação CLI e geração de projeto temporário passaram; no momento do registro, a stack local ainda estava iniciando, sem resultado novo de pgTAP/HTTP.
- Auditoria read-only adicional do contrato atual: `supabase/functions/login-empresa/index.ts` consulta e retorna perfil com `id, username, display_name, full_name`, mas não inclui ainda `avatar_key` nem `avatar_path`; login-usuario usa seleção semelhante. O app ainda não tem UI/integração de avatar implementada nesta branch. Antes dessa etapa, mapear o cliente Supabase e o estado de sessão real dentro do `index.html` e decidir se a tela carrega os campos por SELECT autenticado ou se as funções de login devem incluí-los (sem expor campos desnecessários). Não alterar autenticação/sessão como atalho.
- Nenhuma migration remota aplicada, nenhuma Storage policy remota criada, sem deploy, PR ou serviço pago. A stack temporária da execução anterior foi encerrada automaticamente pelo workflow.

## 55. Correção do teste de listagem Storage API (2026-12-05)
- Run `47516042424`: pgTAP novamente passou com 24/24. O Storage API retornou o nome `avatar.webp` na pasta do colega da mesma organização, confirmando que a leitura entre colegas autorizados funcionou. A assertion falhou porque a função auxiliar mapeia os resultados para uma lista de strings (`item.name`) e o teste tentava ler `.name` novamente em cada string. Portanto a falha era do teste, não da política RLS.
- Correção: comparações agora usam `includes('avatar.webp')` na lista de nomes. O teste continua verificando que o avatar próprio desaparece após remoção e que o avatar do colega permanece após tentativa de remoção por outro usuário.
- Commit: `0fa960789a0e0e7d301efa4092abc2c3d874d90f`. Run #9 `47516235190`: https://github.com/AFSKY001/super-tudo/actions/runs/47516235190, aguardando execução. Nenhum resultado novo de API ainda.
- Nenhuma alteração no SQL da migration, nenhuma mudança remota, deploy, PR ou custo adicional.

## 56. Suíte isolada de avatares aprovada (2026-12-05)
- Run #9 `47516235190` concluído com sucesso: https://github.com/AFSKY001/super-tudo/actions/runs/47516235190.
- Todas as etapas passaram: instalação CLI 3.5.0, stack Supabase local, reset do banco temporário, pgTAP e teste HTTP de Storage API; a etapa de encerramento também passou.
- Resultado de banco: `Files=1, Tests=24, Result: PASS` (24/24 assertions).
- Resultado Storage API: upload de dois usuários; usuário A remove o próprio objeto; o objeto do usuário B, colega da mesma organização, permanece visível depois da exclusão própria e também depois da tentativa de exclusão cruzada. A assertion compara corretamente os nomes retornados pela API de listagem.
- Workflow roda em runner padrão gratuito do repositório público, sem secrets e sem referência ao projeto remoto. Stack temporária foi encerrada. Nenhuma cobrança, migration remota, bucket, policy, coluna, deploy ou PR foi criada/aplicada.
- Referências de implementação para a próxima etapa foram pesquisadas: Apple HIG Privacy recomenda pedir acesso apenas quando necessário, explicar o uso e processar dados no dispositivo quando possível: https://developer.apple.com/design/human-interface-guidelines/privacy/; Apple PhotosUI descreve o seletor de fotos com acesso somente aos itens escolhidos: https://developer.apple.com/documentation/photosui; Supabase Storage upload e update: https://supabase.com/docs/reference/javascript/file-buckets-upload e https://supabase.com/docs/reference/javascript/storage-from-update; MDN Canvas toBlob para conversão local WebP: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob; MDN WebP: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types.
- Próximo passo: integrar o cartão de perfil em Ajustes primeiro, sem alterar o fluxo de autenticação. O cliente Supabase existente está no `index.html` (instância `supa`), e o cartão `configProfileHeader()` hoje mostra apenas a inicial/nome/função. As funções `login-empresa` e `login-usuario` retornam perfil com id, username, display_name e full_name; os campos avatar ainda não são retornados. Antes de editar, mapear como `V.me` e `V.cloudIdentity` são atualizados após login/sync, e como o projeto sincroniza perfis. Fazer leitura autenticada seletiva de `avatar_key, avatar_path` com cache em memória, sem incluir fotos em cada tela via queries repetidas.

## 57. Ampliação da cobertura e mapeamento para UI de avatar (2026-12-05)
- Após a suíte completa passar em `47516235190`, acrescentei duas proteções adicionais antes de integrar a interface:
  1. pgTAP agora verifica que um usuário não consegue gravar no próprio perfil o caminho determinístico de avatar pertencente a outro UUID (constraint check). Plano passou de 24 para 25 assertions.
  2. Teste HTTP tenta enviar um arquivo de 102.401 bytes e exige rejeição pelo limite de 102.400 bytes do bucket.
- Arquivos alterados na branch `feature/profile-avatars`: `supabase/avatar-validation/profile_avatar_rls_test.sql` e `supabase/avatar-validation/storage_api_delete_test.cjs`. Commits `675c2258f901109ce9276d13f0b243938b3e62fc` e `e401913aceb9dec2814d443124cc33402f62d55f`.
- O run intermediário `47516592047` foi cancelado automaticamente quando o segundo commit chegou; isso é esperado pela configuração `cancel-in-progress`. A execução mais recente é `47516595239`: https://github.com/AFSKY001/super-tudo/actions/runs/47516595239. Instalação da CLI e checkout passaram; projeto temporário ainda está sendo preparado. Resultado das novas assertions ainda pendente.
- Auditoria somente leitura do schema remoto (sem ler dados pessoais): `profiles` não contém ainda os campos de avatar (migration não aplicada); `org_members` tem SELECT para authenticated sob policy `private.is_active_org_member(org_id)`, com colunas `user_id`, `team_member_id`, `org_id` e `active`. Isso permite uma carga em lote por empresa: buscar apenas membros ativos do `org_id` atual, recolher UUIDs `user_id`, consultar `profiles(id,avatar_key,avatar_path)` com RLS, e gerar URLs assinadas em lote com `createSignedUrls(paths, expiresIn)`. Não fazer SELECT irrestrito de todos os perfis, nem um signed URL por card/tela.
- Mapeamento de UI: cliente Supabase já existente é `supa` no `index.html`; o cartão atual é `configProfileHeader()`, com iniciais, nome e função. O login atual já estabelece sessão autenticada antes de `enterApp()`; evitar alterar as Edge Functions de login e autenticação. A equipe sincronizada contém referência de vínculo `sb_uid`/UUID, e `org_members.team_member_id` fornece a ligação canônica para cadastro interno. Próxima implementação deve criar cache por identidade/empresa, refresh dos signed URLs antes de expirar, helper único de avatar e controles em Ajustes para foto pessoal, um dos cinco avatares oficiais ou iniciais; foto processada no dispositivo em 128×128 WebP, tamanho final validado antes do upload. Atualizar DOM dos avatares sem disparar render global ou alterar sincronização.
- Referências oficiais aplicadas: Apple HIG Privacy (permissão sob demanda, transparência, processamento local): https://developer.apple.com/design/human-interface-guidelines/privacy/; Apple PhotosUI (seletor de fotos sem acesso amplo à biblioteca): https://developer.apple.com/documentation/photosui; Supabase createSignedUrls (batch): https://supabase.com/docs/reference/javascript/file-buckets-createsignedurls; Supabase upload/update: https://supabase.com/docs/reference/javascript/file-buckets-upload e https://supabase.com/docs/reference/javascript/storage-from-update; MDN Canvas toBlob e WebP: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob e https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types.
- Nenhuma UI de avatar foi integrada ainda, nenhuma migration aplicada ao Supabase remoto, sem deploy/PR/merge, sem branch ou recurso pago.

## 58. Correção da nova assertion de caminho e novo CI (2026-12-05)
- Run `47516595239` falhou no parser pgTAP antes de executar a nova assertion: o bloco SQL inserido chegou ao arquivo como `$update ... '$` em vez de um dollar quote válido, causando `syntax error at or near "$"`. A migration e o banco temporário aplicaram sem erro; as primeiras 20 assertions anteriores ao ponto de sintaxe não apresentaram falhas, mas o runner reportou suite incompleta (20 de 25), então não contar como aprovação.
- Corrigi a delimitação SQL para usar o identificador inequívoco `$avatar_test$ ... $avatar_test$` no teste que tenta apontar o perfil de A para o caminho do avatar de B. Não alterei a migration nem as policies.
- Commit de correção: `dc8e1a308b3847e3f4580da0f2182e62625b6788`. Nova execução #12 `47516796771`: https://github.com/AFSKY001/super-tudo/actions/runs/47516796771, em andamento. A validação estática confirma plano 25 e 25 chamadas pgTAP.
- Teste de upload acima de 100 KiB permanece no script HTTP, ainda não executado por causa da falha anterior. A stack temporária foi encerrada com sucesso.
- Nenhuma alteração remota, deploy, PR, merge ou custo adicional. Assets de avatar ainda não foram adicionados ao repositório nem conectados à UI.

## 58. Correção de assertion pgTAP e nova validação em andamento (2026-12-05)
- O run `47516595239` falhou no pgTAP antes de executar o teste HTTP. A falha foi sintática na chamada `throws_ok`: o delimitador SQL customizado foi interpretado incorretamente pelo parser do teste. A migration aplicou normalmente no stack local; a falha não indica problema na constraint ou no Storage.
- Corrigi a assertion usando string SQL com aspas escapadas, commit `1c8d4e1b38b4a3a6d3699dad454a7649e02f6344` na branch `feature/profile-avatars`.
- Nova execução `47516796771`: https://github.com/AFSKY001/super-tudo/actions/runs/47516796771. Checkout, CLI e preparação passaram; stack local está sendo iniciada. Ainda não declarar 25/25 nem limite de upload aprovado até concluir os passos pgTAP e Storage HTTP.
- A execução anterior já mostrou que o stack é iniciado e encerrado corretamente; os testes originais 24/24 passaram no run `47516235190`. A extensão agora inclui a verificação de caminho pertencente a outro usuário e rejeição de upload acima de 100 KiB.
- Nenhuma alteração foi feita no banco remoto, em produção, nas funções de login ou na interface; sem deploy, merge, recurso pago ou alteração de visibilidade do repositório.


## 59. Validação completa da migration de avatar em stack isolado (2026-12-05)
- GitHub Actions run `47516890851`: https://github.com/AFSKY001/super-tudo/actions/runs/47516890851. Resultado final validado nos logs: migration aplicada no banco temporário, reset local concluído, pgTAP `Files=1, Tests=25`, `All tests successful`, `Result: PASS`.
- Teste HTTP do Storage passou: upload acima de 100 KiB foi corretamente rejeitado; o usuário conseguiu excluir seu próprio objeto; o avatar do colega da mesma organização foi preservado. Mensagem do teste: `Storage API delete checks passed: own object deleted; same-organization peer object preserved.`
- Stack local temporária encerrada com sucesso. Nenhum acesso ao projeto remoto foi usado; não houve alteração em produção, deploy, merge ou custo de recurso Supabase.
- Esta validação cobre fixture isolada de perfis/organizações e o Storage real do Supabase local. Não substitui validação de integração contra o schema completo de produção. Migration ainda não foi aplicada remotamente.
- Próximo passo: auditoria da integração no cliente (sessão Supabase, leitura de perfil, cabeçalho de Ajustes e demais componentes que identificam pessoas), com pesquisa atualizada antes de qualquer edição. A UI ainda não está integrada e os assets finais ainda precisam ser verificados/adicionados. Não alterar autenticação existente como atalho.


## 60. Auditoria de integração cliente/perfil após CI aprovado (2026-12-05)
- Execução `47516890851` confirmada como `completed / success`; todas as etapas, inclusive encerramento da stack, concluíram com sucesso. Evidências nos logs: `Tests=25`, `Result: PASS`; Storage rejeitou arquivo acima de 100 KiB e confirmou exclusão própria preservando objeto de colega da mesma organização.
- Releitura da fonte `index.html` na branch `feature/profile-avatars` (SHA `895fb91473d9040dba2140c2854df30f26f225bf`): o cliente já cria `supa`, mantém sessão com `supa.auth.setSession`, valida identidade contra `profile.id`, e monitora `onAuthStateChange`. Não é necessário criar outro cliente Supabase nem mexer no mecanismo de login/sincronização.
- `doLogin()` usa `login-empresa`; as funções `login-empresa` e `login-usuario` retornam dados básicos de perfil, mas não incluem `avatar_key/avatar_path`. O cabeçalho `configProfileHeader()` usa atualmente iniciais e dados de `S.team`.
- Ponto arquitetural a resolver antes da UI global: o identificador de funcionário em `S.team`/Rotina é `team_member_id`, enquanto o objeto Storage é endereçado por UUID de `auth.users/profiles`. A relação existe em `org_members(user_id, team_member_id, org_id)`; não assumir que o ID do funcionário seja o UUID de autenticação. A exibição de fotos de colegas precisa de um mapeamento seguro e limitado à organização, sem ampliar acesso a `org_members` ou confiar em metadados editáveis pelo usuário.
- Direção inicial: buscar o perfil próprio por SELECT autenticado usando `auth.uid()`; para colegas, projetar uma consulta/RPC mínima que retorne apenas `team_member_id`, UUID do perfil e campos de avatar de membros que o usuário já pode visualizar. Confirmar grants/RLS atuais e contrato de sincronização antes de escolher entre RPC ou extensão segura da leitura já existente. Não incluir URL assinada no banco; gerar URLs em lote e tratar expiração/cache.
- Pesquisa oficial consultada nesta etapa: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views) e Images (https://developer.apple.com/design/human-interface-guidelines/images); Supabase User Management/RLS (https://supabase.com/docs/guides/auth/managing-user-data), Storage upload/update (https://supabase.com/docs/reference/javascript/storage-from-upload e https://supabase.com/docs/reference/javascript/storage-from-update), Auth getSession (https://supabase.com/docs/reference/javascript/auth-getsession). Princípios: imagem de perfil como elemento visual consistente, interação via controle próprio, leitura de perfil sob RLS, upload com MIME/caminho explícitos e sessão existente.
- Nenhum código do app, Edge Function, migration ou banco remoto foi alterado nesta auditoria. Nenhuma UI integrada, deploy, merge, PR ou recurso pago.
- Próxima etapa segura: auditar RLS/grants e o payload de `sync_pull`/equipe para fechar o mapeamento `team_member_id → user_id`; então propor uma alteração mínima e testável na branch própria. Manter a PR #369 separada.


## 61. Confirmação read-only das permissões para mapear avatares (2026-12-05)
- Auditoria SQL read-only no projeto de teste confirmou `org_members` com SELECT para `authenticated` e policy `org_members_select` limitada por `private.is_active_org_member(org_id)`. Os campos necessários já existem: `org_id`, `user_id`, `active`, `team_member_id`.
- `profiles` tem SELECT para `authenticated` e policy `profiles_select` que chama `private.can_view_profile(id)`; a função valida membro ativo e perfil ativo do usuário alvo e do usuário solicitante na mesma organização. Portanto a leitura de fotos pode continuar subordinada à regra já existente.
- `sync_pull` é SECURITY DEFINER e retorna apenas registros de `app_records` filtrados por `can_read_kind`; não é o local correto para acrescentar dados de identidade/perfil nem para misturar avatares no payload de sincronização.
- Caminho de menor privilégio identificado, sem nova RPC: após sessão autenticada, consultar `org_members` apenas com `user_id, team_member_id`, filtrando pela organização ativa e `active=true`; em seguida consultar `profiles` por esses UUIDs selecionando apenas `id, avatar_key, avatar_path`. RLS de `profiles` continua decidindo quais perfis podem ser lidos. Para a própria conta, a policy de leitura própria da migration cobre inclusive sessão sem vínculo ativo.
- Esta abordagem precisa ser coberta por testes de integração com usuários de duas organizações e perfil inativo antes de publicar. Não ampliar grants/policies, não usar `user_metadata` para identidade/autorização e não adicionar perfis ao `sync_pull`.
- Auditoria feita somente com SELECT de metadados/definições; nenhum dado de funcionário foi consultado, nenhuma alteração foi executada no Supabase remoto.


## 62. Pesquisa e decisão técnica para a integração visual de avatares (2026-12-05)
- Referências atuais consultadas antes da implementação: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views); Supabase Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control), Storage Buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), Storage download/serving (https://supabase.com/docs/guides/storage/serving/downloads), JS upload (https://supabase.com/docs/reference/javascript/file-buckets-upload), JS update (https://supabase.com/docs/reference/javascript/storage-from-update), Auth getUser (https://supabase.com/docs/reference/javascript/auth-getuser) e getSession (https://supabase.com/docs/reference/javascript/auth-getsession).
- Decisão de privacidade: manter bucket privado. A documentação confirma que downloads de bucket privado são avaliados por RLS quando usam JWT; não converter para bucket público só por conveniência. Para imagens pequenas e compartilhadas dentro da organização, preferir `storage.from('profile-avatars').download(path)` autenticado, manter Blob/Object URL em cache em memória por usuário/caminho e revogar URLs ao trocar de organização, encerrar sessão ou substituir foto. Isso evita URL assinada persistente e não expõe imagem em URL pública.
- Decisão de consulta: ler `org_members` filtrando `org_id` da sessão e `active=true`, selecionar somente `user_id, team_member_id`; buscar em lote `profiles` por UUID com seleção estrita `id, avatar_key, avatar_path`. Deixar RLS `profiles_select`/função `private.can_view_profile` filtrar a visibilidade final. Não carregar nomes, emails ou outros dados pessoais nessa consulta.
- Decisão de upload: redimensionar no cliente para 128×128, converter via Canvas `toBlob('image/webp', quality)`, conferir tamanho real antes do envio (limite de bucket 102400 bytes), MIME explícito `image/webp`, e atualizar `profiles.avatar_path` somente após upload bem-sucedido. Em falha ao salvar metadados, remover o objeto recém-enviado para evitar órfão. Para substituir o mesmo caminho, usar operação/condições cobertas pela policy UPDATE; a documentação informa que `upsert` requer SELECT e UPDATE adicionais.
- A troca para avatar predefinido deve atualizar `avatar_key` e limpar `avatar_path`; a remoção deve apagar o objeto próprio antes/depois da atualização do perfil com tratamento de falha, sem deixar o perfil apontando para objeto inexistente. Iniciais permanecem fallback quando não há foto nem preset.
- Estado da implementação: pesquisa e decisões documentadas; ainda não houve alteração de código nesta etapa. A integração visual requer os cinco assets finais já aprovados (não presumir que os arquivos gerados anteriormente estejam no repositório ou no ambiente atual). O cabeçalho de Ajustes é um primeiro ponto de integração; demais componentes que identificam funcionários devem reutilizar um helper comum, sem refazer a lógica de autenticação.
- Teste obrigatório antes de considerar pronto: usuário próprio, colega da mesma organização, pessoa de outra organização, membro/perfil inativo, ausência de imagem, falha de rede, upload >100 KiB, troca de foto/preset, logout e troca de organização; verificar cache revogado e ausência de flashes/consultas repetidas.
- Nenhum código, migration remota, função de login, policy, recurso pago, deploy ou merge foi alterado nesta etapa.


## 63. Recuperação e inclusão dos cinco avatares aprovados (2026-12-05)
- Os arquivos de imagem já existentes foram recuperados da Biblioteca do ChatGPT; não foi necessário gerar novas imagens. A folha final de referência foi `Avatares do Super Tudo.webp` (1536×1024), com os cinco modelos e nomes aprovados: Clássico, Moderna, Inteligente, Animada e Determinado.
- Foram recortados os cinco retratos individuais, normalizados para 128×128 WebP e otimizados. Os arquivos foram adicionados somente à branch `feature/profile-avatars`, em `assets/avatars/`: `classico.webp`, `moderna.webp`, `inteligente.webp`, `animada.webp`, `determinado.webp`. Pesos finais: 3.604 B, 2.844 B, 4.004 B, 4.070 B e 3.548 B, respectivamente (aprox. 18,1 KB no total).
- A prévia local foi conferida: os cinco recortes preservam os fundos circulares coloridos, as feições e os pequenos símbolos de carrinho nos uniformes. A UI deverá aplicar máscara circular e manter fallback por iniciais; não associar modelo a gênero, cargo ou permissão.
- Pesquisa atual antes desta etapa: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views) recomenda imagens dimensionadas de forma consistente e pré-escaladas; Supabase Storage download (https://supabase.com/docs/reference/javascript/file-buckets-download), Serving assets (https://supabase.com/docs/guides/storage/serving/downloads), Buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals) e Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control). Ponto importante: KB Supabase atualizada em 04/11/2026 documenta que respostas de Storage privado podem permanecer no cache CDN após logout/revogação até expiração do JWT; portanto, não tratar apenas revogar Object URL em memória como garantia de revogação imediata. A estratégia de entrega privada precisa usar expiração curta e política de cache compatível, ou proxy que revalide a sessão.
- Commit dos assets na branch `feature/profile-avatars`: `4ab43be3c670a3c2d06de99e565274df8007309b`. Nenhum código de interface foi alterado, nenhum recurso remoto foi criado, nenhuma migration foi aplicada, nenhum merge/deploy foi feito.
- Próximo passo: implementar o serviço compartilhado de perfil e o seletor em Ajustes sem alterar o fluxo de login; validar carregamento/cache e atualização em todos os componentes que identificam pessoas antes de expandir para os demais menus.


## 64. Primeiro passo da interface de avatares — perfil em Ajustes (2026-12-05)
- Pesquisa antes da implementação: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views); Supabase Changelog de breaking changes (https://supabase.com/changelog?types=breaking-change); Supabase Storage Buckets (https://supabase.com/docs/guides/storage/buckets/fundamentals), JavaScript download (https://supabase.com/docs/reference/javascript/storage-from-download), Serving assets (https://supabase.com/docs/guides/storage/serving/downloads) e Smart CDN (https://supabase.com/docs/guides/storage/cdn/smart-cdn). Changelog verificado até 05/12/2026: CLI v3 local-first (04/11), novos requisitos de permissão para merge de branches (16/11), Storage versioning em alpha (01/12); nada altera diretamente o uso do supabase-js browser download implementado aqui.
- Implementado em `index.html` da branch `feature/profile-avatars`: cabeçalho do perfil em Ajustes agora abre um seletor com os cinco avatares, envio/tirada de foto e opção de iniciais; avatar atual é exibido no cabeçalho. A escolha de preset salva `avatar_key` e limpa `avatar_path`; a foto é centralizada/cortada em quadrado, redimensionada para 128×128 e convertida para WebP com limite efetivo de 102400 bytes antes do upload.
- Download de foto própria usa o bucket privado `profile-avatars` com sessão autenticada; URL local de objeto fica apenas em memória e é revogada ao atualizar ou sair. Upload usa o caminho determinístico do próprio UUID e atualiza metadados somente após sucesso. Se a gravação de metadados falhar, tenta remover o objeto recém-enviado; se os metadados forem salvos e a atualização posterior de preview falhar, não apaga o arquivo referenciado.
- Limitação consciente desta etapa: apenas o perfil atual em Ajustes está integrado. Ainda não foram alterados cards/listas de outros funcionários nem demais menus. A consulta depende das colunas e policies da migration de avatares, que continua não aplicada no Supabase remoto; em ambiente sem migration o cabeçalho mantém iniciais e a edição reporta erro, sem alterar o fluxo de login.
- Nenhum dado remoto foi consultado ou modificado; nenhuma migration aplicada, nenhum recurso pago, merge ou deploy. A PR visual #369 permanece separada.
- Verificações pendentes antes de liberar: executar workflow local de RLS/Storage com a migration; validar sintaxe e comportamento no preview, Android e desktop; verificar o estado sem migration; testar upload real após aprovação/aplicação explícita da migration; em seguida mapear UUID de `org_members` para `S.team` e reutilizar o mesmo renderer nos componentes de funcionários.


## 65. Revisão de segurança do fluxo de substituição de foto (2026-12-05)
- Revisão pós-implementação encontrou uma condição de corrida lógica: como o bucket usa caminho determinístico `UUID/avatar.webp`, uma substituição por upsert pode sobrescrever a foto anterior antes da atualização dos metadados. Se a atualização dos metadados falhar, remover o objeto quebraria a referência antiga. Corrigido: o fluxo só tenta remover o objeto recém-enviado em falha de metadados quando o usuário ainda não tinha foto nesse mesmo caminho; se já havia foto, preserva o objeto válido.
- Isso não torna o upload transacional: na substituição, a nova imagem pode substituir a anterior mesmo se a gravação de metadados falhar. O perfil continua apontando para um caminho válido, evitando imagem quebrada; será avaliada uma estratégia versionada/temporária antes de ampliar o recurso.
- Nenhum dado remoto foi alterado. A migration continua pendente de aplicação autorizada. Os testes de RLS/Storage locais anteriores validam a migration, não exercitam a interface do navegador.



## 66. Auditoria dos pontos de identidade de funcionários para avatares (2026-12-05)
- Revisão somente de leitura do `index.html` da branch `feature/profile-avatars` (1.059.443 caracteres; blob SHA `4d42b21e8305b51fd6d23cda9529a5bf191feaa8`) e de `routine.js` (104.817 caracteres). Nenhum código do app foi alterado nesta etapa.
- Pontos confirmados que exibem pessoas e precisam compartilhar o mesmo avatar: lista de funcionários em Gestão/Cadastro (`rEq()`), detalhe do cadastro (`rPes()`), resumo da liderança (`leadersCards()`), cartões de subordinados/progresso (`teamCards()` e `rPaiEmp()`), além das listas históricas de Rotina no módulo `routine.js` (ex.: `.rt-history-person`). A busca também identificou seletores de pessoa em Avaliações e relatórios de desempenho; estes devem ser tratados como usos secundários, não como novos lugares para consultar dados.
- Hoje esses componentes montam nomes/iniciais diretamente de `S.team`; não há renderer compartilhado de identidade para funcionários. O cabeçalho de Ajustes usa `profileAvatarImageMarkup()`, mas é específico do perfil atual e não resolve avatar de colegas.
- Existe uma função `refreshCloudAccessLinks()` que consulta `org_members` e preenche `V.cloudAccessByMember`/ `S.team[].sb_uid`, mas só executa para `master` e `admin`. Não pode ser reutilizada como dependência global: usuários de outros papéis também precisam ver avatares, e não devemos persistir UUID de autenticação dentro do cadastro sincronizado de equipe.
- Contrato seguro para a próxima implementação: manter um mapa efêmero em memória por organização, construído com uma consulta de `org_members` limitada à organização ativa e membros ativos (`user_id, team_member_id`); cruzar com `S.team[].id` por `team_member_id`; consultar somente `profiles(id, avatar_key, avatar_path)` para os UUIDs mapeados e deixar RLS de `profiles` filtrar visibilidade. Não usar nome/login como chave de identidade, não inserir dados no `sync_pull`, não gravar `sb_uid` no estado persistido e não fazer uma chamada Storage por cada render.
- Estratégia visual proposta: helper único de marcação de avatar que retorna iniciais imediatamente e atualiza o elemento quando a imagem chega; cache em memória por `org_id + user_id + avatar_path`, deduplicação de downloads em andamento, carregamento preguiçoso apenas para pessoas visíveis, tamanho visual consistente e revogação de Object URLs na troca de sessão/organização. Presets permanecem assets locais; foto pessoal continua no bucket privado. A consulta de metadados só pode ser ativada após a migration de avatar estar presente; até lá, fallback silencioso para iniciais/preset local.
- Pesquisa atual consultada antes de avançar: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views) orienta imagem como elemento não interativo por padrão e tamanhos consistentes/pré-escalados; Supabase Storage download (https://supabase.com/docs/reference/javascript/file-buckets-download) confirma download autenticado de bucket privado e opções de cache; Storage Access Control (https://supabase.com/docs/guides/storage/security/access-control) confirma que downloads privados passam por RLS; Smart CDN/KB (https://supabase.com/docs/guides/storage/cdn/smart-cdn e https://supabase.com/kb/troubleshooting/storage-private-bucket-files-still-accessible-after-remove-access-or-logout) alerta que cache de browser/CDN pode manter respostas até expiração do JWT/cache. Portanto, revogar Object URL local não deve ser descrito como revogação imediata no servidor.
- Decisão de escopo: integrar primeiro os pontos centrais de Gestão e Rotina com o mesmo helper; em seguida ampliar a Avaliações/Desempenho após inspeção específica. Não alterar login, sincronização, permissões, schema remoto, policies ou bucket nesta etapa.
- Nenhuma migration foi aplicada, nenhum dado remoto consultado/modificado, nenhum PR/merge/deploy criado, nenhum recurso pago utilizado. PR visual #369 permanece separada.


## 67. Primeiro componente compartilhado de avatar integrado (2026-12-05)
- Implementado em `index.html` na branch `feature/profile-avatars` um renderer compartilhado `profileAvatarMarkup()`, com iniciais imediatas e dimensões fixas de 36×36 px; também exposto como `window.stProfileAvatarMarkup` para módulos externos.
- Carregamento da equipe é sob demanda: só começa quando um avatar da lista entra na área próxima da tela (IntersectionObserver com margem de 120 px). Uma consulta busca vínculos ativos `org_members(user_id, team_member_id)`; os perfis são buscados em lotes de até 100 UUIDs e relacionados exclusivamente por `team_member_id`. Não há correspondência por nome/login, não se grava UUID no cadastro `S.team`, e nada é incluído em `sync_pull`.
- Presets são servidos pelos assets WebP locais. Fotos pessoais são baixadas do bucket privado por `storage.download()` autenticado, somente para o item visível; downloads simultâneos do mesmo objeto são deduplicados e URLs Blob ficam em cache de memória por organização/usuário/caminho. Cache e Object URLs são limpos na saída/troca de identidade; mudança de organização também invalida o cache anterior.
- Integrados os avatares em: diretório de funcionários (`rEq()`), resumo da liderança (`leadersCards()`), cartões de subordinados/progresso (`teamCards()`) e histórico de pessoas da Rotina (`routine.js`). A inserção no diretório foi concluída em uma segunda tentativa mais restrita, adicionando o helper antes do nome e preservando as tags existentes; os scripts foram recompilados após a alteração.
- Validação estática após correção: todos os 13 scripts inline não vazios de `index.html` compilaram via V8 `new Function()`; `routine.js` também compilou. Uma primeira tentativa de alteração de `teamCards` produziu erro de sintaxe, detectado na checagem e corrigido antes de prosseguir. Nenhum teste visual em navegador/dispositivo foi executado ainda.
- Compatibilidade sem migration: se `profiles.avatar_key/avatar_path` ou acesso de leitura estiver ausente, o carregamento da equipe falha uma vez por organização, registra aviso no console e mantém iniciais, sem quebrar a tela. A migration `20261205111637_add_private_profile_avatars.sql` continua não aplicada remotamente; upload/edição de fotos segue indisponível até autorização e aplicação.
- Referências de implementação: Apple HIG Image Views (https://developer.apple.com/design/human-interface-guidelines/image-views) para imagens de tamanho consistente e não interativas; Supabase JS Storage download (https://supabase.com/docs/reference/javascript/file-buckets-download) e Storage bucket fundamentals (https://supabase.com/docs/guides/storage/buckets/fundamentals) para downloads autenticados em bucket privado; MDN lazy loading (https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading) para adiar imagens fora da tela.
- Nenhuma alteração em login, permissões, sincronização, schema remoto ou bucket; nenhuma migration aplicada; nenhum PR, merge ou deploy; nenhum custo novo.

## 81. Nova linha limpa para reconciliação dos avatares (2026-12-05)
- A comparação read-only confirmou que `feature/profile-avatars` está divergente da `main` (84 commits à frente e 24 atrás na consulta atual). O histórico acumulado não deve ser mesclado, rebaseado ou copiado integralmente.
- Criada a branch `integration/profile-avatars-mainline-20261205` diretamente sobre a `main` atual, commit-base `f7a81b206130bcb12b7d7c23c8ac1f62d2beacbc`.
- Portados apenas os cinco assets WebP aprovados, usando objetos Git binários e preservando a árvore completa da `main`: `assets/avatars/classico.webp`, `moderna.webp`, `inteligente.webp`, `animada.webp` e `determinado.webp`. Commit: `28f98f5c7c158942576e748ac1e37fed8666cf5b`. Verificação da árvore: 207 entradas, `index.html` preservado e cinco assets presentes.
- Nenhum código de runtime, CSS, workflow, migration, banco, Storage, autenticação, sincronização ou permissão foi portado nesta etapa. Nenhum deploy ou preview foi publicado; a URL anterior de avatares continua desatualizada e não deve ser apresentada como versão atual.
- PRs #369 e #372 permanecem draft e sem merge. A `main` permanece intacta.
- Próximo passo: portar seletivamente o renderer e os pontos de exibição de avatar para esta linha limpa, comparando cada função com a versão atual da `main`; não substituir o `index.html` inteiro pela cópia da branch divergente. Depois revisar o workflow isolado, rodar build/guardas e publicar nova prévia somente após CI aprovado. A migration de Storage permanece sem aplicação remota autorizada.

## 82. Integração inicial dos avatares na linha atual e auditoria do Supabase (2026-12-05)
- Na branch `integration/profile-avatars-mainline-20261205`, baseada na `main` atual, foram portados seletivamente os cinco assets WebP e o renderer compartilhado `profileAvatarMarkup()`, mantendo o código atual de `main` como base.
- Integração atual: editor/seleção de avatar no perfil com bloqueio explícito até a migration estar disponível; compressão local para WebP 128×128 com limite de 100 KiB; metadados da equipe carregados por organização, com lazy loading e cache em memória; fallback por iniciais. Incluídos CSS compartilhado, prévia adjacente ao select nativo de funcionário em links externos de Avaliação, diretório e detalhes de funcionários, liderança, cartões de subordinados, resumo pessoal de Rotina e histórico da Rotina.
- O login tenta carregar o avatar próprio e atualiza o menu após a resposta; logout revoga Object URLs e limpa caches. O fluxo de edição não permite gravação enquanto `profileAvatarSchemaAvailable` for falso.
- Pesquisa consultada: Apple HIG Image views (tamanho consistente e imagem não interativa por padrão); MDN createImageBitmap/toBlob (processamento e WebP); Supabase Storage access control e bucket fundamentals (bucket privado, downloads autenticados e políticas RLS). Princípios e URLs registrados em `docs/UI-DESIGN-SYSTEM.md`.
- **Estado real do Supabase conectado `super-tudo-teste` (somente leitura):** migration `20261205111637_add_private_profile_avatars` ainda não aplicada; colunas `avatar_key/avatar_path` ausentes; bucket `profile-avatars` ausente; policies de avatar ausentes. A função `private.can_view_profile(uuid)` existe, está acessível a `authenticated` e sua definição atual verifica membros ativos da mesma organização. A tabela `profiles` concede SELECT a `authenticated`, mas não UPDATE em nível de tabela; portanto, a concessão por coluna da migration de avatar não amplia a edição de outros campos.
- A migration e os testes de segurança devem permanecer no repositório/CI isolado; não aplicar ao Supabase conectado sem autorização explícita. O código detecta a ausência do schema e mantém iniciais; o editor informa que está em preparação.
- **Alerta de segurança independente encontrado pelo inventário do Supabase:** `private.routine_manager_permission_backup` está com RLS desabilitado e sem políticas, classificado como crítico pelo Supabase. Não foi alterado automaticamente. A recomendação de remediação indicada é habilitar RLS, mas isso bloquearia o acesso atual até definir políticas adequadas; investigar finalidade, grants e consumidores antes de qualquer correção.
- Não houve alteração em `main`, merge, deploy, execução de migration, gravação de dados ou mudança de permissões no Supabase.

- Correção após a primeira execução de CI: o transplante do renderer preservou por engano o corpo antigo de `configProfileHeader()` logo após a nova função, gerando JavaScript inválido e repetindo o ID estático `config-profile-sync`. O bloco órfão foi removido em commit separado; não houve alteração da tela antiga além de eliminar a duplicação. Revalidar toda a suíte antes de abrir/mesclar.

- A correção do cabeçalho foi salva em `60b3760`; a duplicação órfã de 2.206 caracteres foi removida. O checker agora também exige uma única declaração de `configProfileHeader()` e ausência do corpo antigo órfão, além da verificação geral de IDs únicos.
- A primeira execução do CI foi feita no commit anterior à correção e, portanto, continua registrada como falha histórica. A validação Supabase isolada passou integralmente. Um novo ciclo do CI de aplicação precisa confirmar o commit corrigido antes de qualquer merge.

- O workflow de compatibilidade Node foi ajustado para também executar em push na branch de integração de avatares. Isso permite validar o SHA mais recente sem depender apenas do evento de sincronização do PR; a suíte continua apenas de build/teste e não faz deploy.

- Ajuste no próprio checker: o teste de unicidade da declaração de `configProfileHeader()` foi reescrito com contagem por `split()`, evitando escape duplo em expressão regular. O CI anterior identificou esse erro de sintaxe no checker; ele será reexecutado no commit mais recente.

- Segunda correção do cabeçalho: a remoção anterior do bloco órfão também retirou o corpo da função nova, pois ambos começavam com a mesma declaração local. O cabeçalho completo foi restaurado a partir do código validado da branch de referência, mantendo a indicação de preparação do avatar. O CI de aplicação deve confirmar sintaxe e IDs antes de considerar a integração concluída.

- O teste de unicidade do cabeçalho foi simplificado: a verificação anterior procurava uma sequência de variáveis que faz parte legítima do próprio corpo da função e gerava falso positivo. Agora verifica uma única declaração e a chamada do renderer compartilhado; a regra global continua detectando IDs duplicados.


## 83. Revalidação completa da integração de avatares e decisão sobre prévia (2026-12-05)

- Revisão feita no estado atual da branch `integration/profile-avatars-mainline-20261205`, commit `9ef8cdac9fca292fef7e92b7e40dd3cb43d2c7c6`; PR #373 continua aberta e em draft, baseada na `main` atual. A branch está 25 commits à frente e não há merge autorizado.
- No SHA atual, os quatro workflows de PR concluíram com sucesso: `Prepare deployment distribution` (run 47528103601), `Test Node.js compatibility` (47528103478), `Validate login and session restoration` (47528103717) e `Validate private profile avatars` (47528103543). Os runs de commits anteriores com falha/cancelamento são históricos de correções intermediárias; não devem ser confundidos com o resultado do SHA atual.
- O workflow `profile-avatar-validation.yml` inicia Supabase local temporário, aplica a migration apenas nesse banco descartável, executa pgTAP e o teste HTTP de permissões de Storage; ele não acessa o projeto remoto. A aprovação desse workflow confirma a validação isolada, não o comportamento visual no navegador nem a aplicação da migration no projeto conectado.
- Revisados `package.json`, `.github/workflows/build-protected.yml`, `.github/workflows/profile-avatar-validation.yml`, `index.html` (1.066.543 caracteres) e `routine.js` (105.078 caracteres). Wrangler está fixado em 4.169.1. O workflow principal faz build protegido e `wrangler deploy --dry-run`; o deploy de produção continua condicionado a execução manual em `main` com confirmação explícita. Não existe etapa de publicação de preview para a branch de avatares.
- **Prévia ainda não publicada.** A URL da PR #372 não corresponde a esta branch. A documentação oficial atual do Cloudflare Workers Previews recomenda `wrangler preview` para previews por branch, alerta que URLs de preview são públicas por padrão e exige configuração separada de variáveis/secrets/bindings. A aplicação Super Tudo incorpora a configuração do Supabase no cliente e a prévia de Worker, por si só, não isola o backend: poderia apontar para o mesmo projeto Supabase conectado. Por segurança, não publicar um endereço público de teste antes de estabelecer uma proteção de escrita ou backend descartável; não assumir que preview Cloudflare significa dados isolados.
- Fontes oficiais consultadas para esta decisão: Cloudflare Workers Previews — Get started (https://developers.cloudflare.com/workers/previews/get-started/), Examples (https://developers.cloudflare.com/workers/previews/examples/), Compare workflows (https://developers.cloudflare.com/workers/previews/compare-workflows/), Wrangler commands (https://developers.cloudflare.com/workers/wrangler/commands/) e Workers Builds configuration (https://developers.cloudflare.com/workers/ci-cd/builds/configuration/). Princípios: separar preview de produção, tratar URL pública como exposição pública, e isolar variáveis/serviços conectados antes de permitir interação.
- Próxima etapa segura: realizar revisão visual estática/por navegador em ambiente que não grave no Supabase conectado; antes de disponibilizar preview remoto, adicionar uma barreira verificável contra mutações ou configurar backend de teste isolado sem custo adicional. Em paralelo, verificar cobertura visual real dos locais integrados e possíveis regressões em claro/escuro/mobile; os quatro workflows verdes não substituem esse teste.
- Nenhuma alteração de código foi feita nesta etapa; apenas este registro de continuidade foi acrescentado. Nenhum deploy, preview, migration remota, alteração de dados, permissão ou mudança em `main` foi executado.


## 84. Correção preventiva de cache de avatares em logout/troca de organização (2026-12-05)

- Pesquisa antes da alteração: Supabase JS `onAuthStateChange` (https://supabase.com/docs/reference/javascript/auth-onauthstatechange) confirma o evento `SIGNED_OUT` para encerrar sessão; Supabase Sessions (https://supabase.com/docs/guides/auth/sessions) confirma que sessão também termina por expiração/revogação e login em outro dispositivo; Apple HIG Privacy (https://developer.apple.com/design/human-interface-guidelines/privacy) orienta não presumir quem está autenticado em dispositivos com troca rápida de usuários. Supabase Storage download (https://supabase.com/docs/reference/javascript/file-buckets-download) confirma que o terceiro argumento aceita opções Fetch, inclusive `cache: 'no-store'`; a chamada existente está compatível com a API documentada.
- Auditoria read-only identificou duas condições de corrida no cache de metadados da equipe: a promessa de carregamento anterior era reutilizada antes de verificar troca de organização; e o `finally` de uma consulta antiga podia zerar a referência da consulta nova. Corrigido em `index.html`: a organização é comparada/invalida antes de reutilizar promessa, cada finalização só limpa a própria promessa e respostas antigas não preenchem o mapa da organização nova.
- O listener central `watchCloudAuth()` agora chama `profileAvatarClearCache()` no evento `SIGNED_OUT`, além do logout manual já existente. Isso revoga Object URLs em memória e limpa metadados/downloads pendentes ao terminar a sessão, inclusive quando o evento vem de expiração ou revogação externa.
- Adicionada guarda estática em `scripts/check-ui-standards.mjs` para impedir regressão do isolamento por organização e limpeza no `SIGNED_OUT`. Documentado o contrato em `docs/UI-DESIGN-SYSTEM.md`.
- Commits: `da5643be621420bc8cc8f3be0d05bad7610e15e5` (runtime); `a6cc3322aba65d9e2131f72d9646bcdbdfbcf535` (checker); `eb1b6adf7c29a920e2a9a1ad13067c6797640199` (documentação). A execução do CI foi iniciada para os novos commits; no momento deste registro, workflows de PR/build/Node/Supabase estavam em andamento. Não declarar aprovação até conclusão no SHA mais recente.
- Testes/referências: a validação Supabase anterior no SHA `c8ba489de25b87df6dd6ba1e8eec860a5988917c` permaneceu verde (runs 47531059575, 47531059566, 47531059563 e 47531059639). Os novos runs iniciados são 47531392569, 47531392535, 47531392551, 47531392574 e 47531397648; verificar conclusão antes de qualquer preview.
- Nenhuma migration remota, alteração de dados, mudança de permissões, preview/deploy ou alteração na `main`. PR #373 segue draft.


## 85. Ajuste do checker e revalidação em andamento (2026-12-05)

- A primeira execução do novo checker falhou por um falso negativo na própria asserção: a string de teste continha escape duplicado para a quebra de linha do listener `SIGNED_OUT`. Não era falha de runtime. Corrigido em `scripts/check-ui-standards.mjs`, commit `c2c763212791c1a462dced2bbbaf0fc2eeb72be4`.
- No run `47531452247` (commit anterior `2d81b1f`, que já contém a correção de runtime e o checker), a etapa **Verify global UI standards** concluiu com sucesso. A etapa de build protegido ainda estava em andamento no momento da consulta. No run Node `47531446850`, Node 24 concluiu com sucesso e Node 22 seguia executando. O contrato de login no SHA atual `c2c7632` passou no run `47531452264`.
- A suíte Supabase local do SHA atual estava aguardando runner no run `47531452273`; não declarar a nova rodada de RLS/Storage concluída até aparecer resultado final. Os runs cancelados/falhos em SHAs intermediários foram substituídos por novas execuções após cada push.
- O `npm audit --audit-level=high` não encontrou vulnerabilidade high/critical; reportou uma vulnerabilidade **low** em `minimatch` (11.0.6–11.0.9), fora do limiar bloqueante atual. Não atualizar dependências como parte desta correção de sessão/cache, para evitar mudança de escopo.
- Próximo passo: aguardar os quatro fluxos no SHA final, conferir se todos concluíram, então registrar os resultados definitivos. Sem preview visual até estabelecer bloqueio de mutações no backend conectado. Sem migration remota, deploy, alteração da `main` ou merge.


## 86. Auditoria cruzada de conversas anteriores e pendências ainda não consolidadas (2026-12-05)

Esta revisão foi solicitada pelo usuário para procurar pedidos antigos que poderiam ter ficado fora do documento. Foram cruzados: o histórico recuperável de conversas do projeto, o conteúdo integral deste arquivo (1110 linhas no início da revisão), as issues abertas e as PRs abertas do repositório. O documento anterior foi preservado integralmente; esta seção acrescenta os itens encontrados e esclarece o que é pendência, o que está em andamento e o que foi apenas protótipo.

### 86.1 Estado atual do GitHub confirmado nesta revisão

**Issues abertas confirmadas na consulta:**
- #371 — Redesign da composição da tela inicial e experiência dos módulos.
- #370 — Atribuições e atividades individuais da Rotina, persistência e sincronização.
- #350 — Identidade visual global (paleta, tipografia e ícones).
- #358 — Redesign do mural/editor do Bloco de Notas.
- #351 — Testes reais de persistência local sob quota cheia e falhas do navegador.
- #184 — Validação prática do Bloco de Notas e recuperação offline em Android/Chrome.
- #349 — Checkbox tri-state e seleção em cascata de setores/subsetores.
- #364 — White Label/identidade por empresa: permanece explicitamente ADIADA.
- #359 — Token de relatórios e proteção contra senhas vazadas: ações operacionais de segurança aguardando autorização.

**Pull requests abertas confirmadas:**
- #373 — avatares de perfil, draft; branch `integration/profile-avatars-mainline-20261205`. Não mesclada.
- #369 — identidade visual, Avaliações, Notas e parte da Rotina, draft; ainda precisa validação visual/prática e reconciliação com o trabalho mais recente.
- #372 — degradê global dos cartões, draft; preview próprio publicado em Worker separado, mas ligado à configuração Supabase do app. Inspeção visual apenas; não gravar dados.
- #212 — protótipo de snapshot durável IndexedDB, draft e ainda não conectado ao fluxo real. Não integrar automaticamente.
- PRs antigas #341/#342/#344/#345 e #307/#189/#190/#191 foram citadas em conversas anteriores como linhas de trabalho/pendências. Não presumir que continuam abertas ou que seu código deve ser reaplicado: verificar estado e relação com a main antes de qualquer ação. Em especial, o histórico de #190/#191 menciona migrações de segurança de Notas e acesso multiempresa aplicadas ao projeto de teste, mas PRs não integradas naquele momento; confirmar o estado atual antes de retomar.

### 86.2 Itens recuperados de conversas que precisam ficar explícitos

**Rotina — hierarquia, atribuições e visão por nível**
- Conferir a hierarquia completa de pessoas e vínculos, não apenas a contagem de atividades: Junior deve visualizar Hermes conforme vínculo definido; Hermes deve visualizar Junior; Master deve visualizar a hierarquia completa. Não duplicar funcionários nem somar a mesma atividade duas vezes em níveis superiores.
- Validar todos os níveis e papéis, incluindo Master, Admin, gerentes/supervisores, encarregados/líderes e repositores. A permissão de marcar atividade de subordinado deve respeitar a hierarquia; não presumir que todos podem marcar tudo.
- No cadastro, modelos atribuídos devem aparecer como chips/linhas removíveis; no menu Rotina, o colaborador vê atividades individuais atribuídas, não o modelo inteiro.
- O painel Master/Admin deve ser compacto por pessoa, mostrar nome e progresso (concluídas/total), permitir expandir uma pessoa por vez e abrir detalhes em folha inferior confortável.
- Confirmar divergência histórica de funcionário que via 22 atividades quando deveria ver 16, sendo as 22 de outro colaborador. A correção só conta como concluída após teste com identidades separadas.
- Confirmar que remoções de atribuições persistem após atualizar e entrar novamente; atividades marcadas por encarregado não podem voltar a pendentes depois do refresh.
- Investigar filas antigas que ainda contenham alterações bloqueadas por permissões, inclusive referências históricas a `routineModels`, `legacy-assigned-checklist`, `forbidden`, `ck|pad` e erros de permissão 15/16/48. Não limpar fila ou apagar dados como atalho; identificar proprietário, versão e origem antes de qualquer descarte.
- Testar o cenário de Master e funcionário usando o mesmo aparelho, com troca de sessão/usuário, garantindo que estado e fila locais de um não sejam aplicados ao outro.
- Progresso precisa atualizar em tempo real entre usuários/dispositivos, sem refresh completo nem flash periódico. O feedback de marcação/desmarcação deve ser discreto, com possibilidade de desfazer e confirmação de sincronização real.

**Rotina — atividades, editor e calendário**
- Editor de checklist em acordeão na mesma folha inferior: um item aberto por vez; após salvar, avançar para o próximo editor.
- Preservar posição de rolagem ao copiar/selecionar atividades de modelos.
- Seletor de horário com botão visível “Salvar”; revisar o valor inicial 08:00 que apareceu indevidamente.
- Calendário em folha inferior com semana compacta domingo–sábado, indicadores de status vermelho/azul/verde, ação “Hoje” e “Nova atividade”; manter eventos após atualização e corrigir expansão/arrasto, com parada de expansão próxima de 92%.
- Detalhe de atividade deve manter instruções, foto obrigatória quando configurada e horário/prazo limite.
- Não recriar módulo Cronograma: o conceito e navegação atuais são Rotina. Remover referências residuais de Cronograma somente após localizar usos reais e preservar compatibilidade.

**Setores e avaliações**
- Qualquer funcionário pode ter vários setores principais e subsetores; exemplo já discutido: Perecíveis (Açougue, Hortifruti, Padaria atendimento, Padaria produção), Mercearia (Bazar, Bebidas), Frente de loja. Um encarregado pode responder por Mercearia e Frente de loja simultaneamente.
- Subtotais de subsetores sobem ao setor principal sem duplicidade; estado indeterminado do checkbox pai é derivado dos filhos e não deve ser salvo como dado independente. A issue #349 mantém esse trabalho na fila, sem reimplementar o modelo de dados que já existe.
- Validar relatórios, avaliações e indicadores quando a pessoa possui múltiplos setores/subsetores e quando a hierarquia tem mais de um nível. Conferir filtros e visibilidade de dados conforme permissões.

**Identidade visual e navegação global**
- O usuário pediu revisão de todos os menus e submenus, não apenas da Home. A direção visual precisa ser consistente em Painel, Rotina, Avaliações, Desempenho, Gestão, Estoque, Ajustes, Notas, formulários, folhas inferiores, modais, filtros, listas e estados vazios.
- A identidade ainda não deve ser marcada como concluída: o usuário relatou que uma atualização anterior praticamente não alterou o visual além de acrescentar vermelho. A cor da marca deve ser aplicada com moderação e sem transformar estados destrutivos/erro em cor decorativa.
- Referência de cores já discutida: superfícies escuras próximas de #111827/#1B2637, azul #8AB4F8, violeta #A99BFF e transição azul→violeta; conciliar com a cor real da logo e os tokens da issue #350, sem impor uma paleta que conflite com a marca.
- O usuário aprovou o conceito de cartões mais compactos após comparar tamanhos; revisar cartões do aplicativo inteiro, especialmente os primeiros cartões e os cartões de Painel/Alertas/Progresso. Não reduzir indiscriminadamente: conferir densidade, hierarquia, leitura e alvos de toque.
- A proposta de degradê sutil nos cartões está na PR #372 e seu preview não é o mesmo da PR #369 nem da #373. Não confundir URLs/artefatos.
- Repetir toque no item da barra inferior deve limpar a pilha interna e voltar à raiz daquele módulo; revisar rótulos/ícones (Avaliação → Avaliações; Desempenho com rótulo compacto), sem alterar a arquitetura de navegação aprovada.
- Gestão precisa manter acesso claro ao Estoque e ao histórico de itens; histórico de vencidos/avariados permanece em Gestão. Remover Configuração duplicada em Ajustes.
- O rodapé não deve exibir crédito público ao autor, conforme pedido; preservar avisos legais realmente necessários.
- Evitar flash total da aplicação em ciclos de sincronização; a correção já tem commit histórico e precisa ser confirmada no dispositivo, sem reimplementar sem reprodução.

**Perfil, avatares e fotos**
- O usuário aprovou cinco avatares 3D: Clássico, Moderna, Inteligente, Animada e Determinado.
- Foto de perfil deve ser pequena e fortemente comprimida para reduzir tráfego/armazenamento; a implementação da PR #373 usa WebP 128×128 e limite de upload de 100 KiB. Manter a compressão e fallback por iniciais.
- Onde uma pessoa aparecer no aplicativo, usar a mesma identidade visual/avatar quando tecnicamente apropriado: perfil, cadastro/diretório, detalhe do funcionário, liderança, subordinados, progresso, histórico da Rotina e, após inspeção específica, Avaliações/Desempenho/relatórios.
- A PR #373 já integra diversos pontos, mas falta validação visual em todos os contextos e teste de foto real após autorização/migration. O upload continua bloqueado até migration e schema estarem disponíveis; não aplicar migration no Supabase conectado sem autorização.
- Verificar que troca de usuário/organização e logout limpam cache/URLs locais; a correção preventiva foi feita nos commits da seção 84, mas ainda precisa teste visual/prático de sessão.

**Offline, notas e persistência**
- O usuário espera testar a versão integrada publicada em ambiente de teste, porque não consegue validar de verdade apenas por CI. Para qualquer preview interativo, isolar escrita no Supabase conectado ou usar backend descartável; não usar dados reais para validar.
- A PR #212 é somente um protótipo de snapshot durável IndexedDB, ainda não conectado ao app. Antes de integrar, testar navegador real/Android, quota cheia, falha de leitura/gravação, duas abas, versionchange, encerramento forçado e troca de usuário/empresa; definir estratégia arquitetural para não criar dois mecanismos concorrentes de persistência.
- A issue #351 ainda exige cenários reais de quota cheia, fila preservada, rollback visual/dados, restauração do armazenamento, duas abas e troca de sessão em Android/Chrome. Os testes automatizados existentes não substituem essa validação.
- A issue #184 ainda exige abrir/editar/salvar/reabrir Notas, fallback de primeira carga, uso offline, fechar/reabrir, reconectar e sincronizar entre usuários/dispositivos.
- A issue #358 precisa validar mural compacto, título/editor, teclado, safe-area, FAB, filtros, ações e acessibilidade em telas estreitas. Parte do código está na #369; não repetir alterações já feitas sem comparar o diff atual.
- Manter histórico de Notas, busca, filtros, ordenação, fixar, arquivar, lixeira, compartilhamento, salvamento e permissões; o redesign visual não pode remover comportamento.
- Preservar drafts offline e recuperação; não confundir suporte IndexedDB de Notas com o protótipo global da PR #212.

**Segurança e operação**
- Issue #359 contém duas tarefas que não foram autorizadas para execução automática: revisar/renovar o secret `GITHUB_TOKEN` da Edge Function `bug-reports` (403; permissões Issues read/write e Metadata read) e habilitar proteção contra senhas vazadas no Auth do projeto de teste. Exigem acesso ao painel/secrets e confirmação do usuário.
- Não revogar permissões de `sync_pull`/`sync_push` nem mudar SECURITY DEFINER sem auditoria própria: essas funções fazem parte do fluxo de sync e já possuem verificações internas.
- Histórico de #190/#191 menciona segurança de Notas e acesso multiempresa; conferir migrações e código atual antes de reabrir. Não criar novo projeto Supabase: o usuário pediu para manter o projeto existente e não renomear o app agora.
- White Label (#364) continua adiado; não renomear “Super Tudo”, não implementar marca dinâmica por empresa nem identidade SaaS até pedido expresso.

### 86.3 Pendências que não podem ser declaradas concluídas por CI/commits

1. Aprovação visual humana da identidade global e da composição da Home, incluindo comparação real antes/depois em Android/Chrome e desktop, tema claro/escuro.
2. Validação funcional de todos os menus/submenus e tamanhos de cartões, sem assumir que preview de uma PR contém código de outra.
3. Testes reais da Rotina com usuários distintos e todos os níveis hierárquicos, persistência após refresh/login, exclusões, filas antigas, offline/online e atualização multiusuário.
4. Validação real do Bloco de Notas e da fila local em Android/Chrome (#184/#351).
5. Tri-state do cadastro e validação de indicadores multi-setor (#349).
6. Cobertura final dos avatares em todos os componentes de pessoa, sessão/troca de organização e fluxo de upload após autorização.
7. Ações operacionais de segurança da #359, somente após autorização.
8. Decisão arquitetural e testes de navegador para eventual integração do snapshot IndexedDB (#212), sem ativar protótipo automaticamente.
9. Reconciliar PR #369, #372 e #373 com a main atual antes de qualquer integração; todas permanecem draft e nenhuma deve ser mesclada sem autorização.
10. Verificar o estado atual das PRs/issues antigas (#189/#190/#191/#307/#341/#342/#344/#345) antes de reabrir trabalho; são referências históricas, não autorização para reaplicar código.

### 86.4 Ordem de execução consolidada

- **Agora:** concluir a validação da PR #373 e registrar o estado final dos workflows no SHA mais recente; não publicar preview enquanto o cliente puder gravar no Supabase conectado.
- **Depois:** reconciliar visualmente #369 e #372 com a main e preparar uma prévia integrada segura que reúna o visual atual, sem perder os trabalhos já feitos.
- **Em seguida:** executar roteiro prático de UI em Android/Chrome e desktop, começando por Home, cartões, Rotina, Avaliações, Gestão/Estoque, Ajustes e Notas.
- **Depois da validação visual:** atacar os cenários funcionais da #370 (Rotina) e testes reais #351/#184, agrupando correções relacionadas e mantendo CI.
- **Na sequência:** completar tri-state #349 e ampliar cobertura dos avatares aos demais componentes de pessoa.
- **Separado e mediante autorização:** tarefas operacionais de segurança #359; qualquer migration remota; merge/publicação em produção.
- **Adiado:** White Label #364. PR #212 permanece protótipo até decisão técnica e testes reais.

### 86.5 Limites desta auditoria

- Foram recuperados os contextos de conversas e itens de projeto disponíveis para esta sessão e conferidos contra o arquivo e o estado atual de issues/PRs. Isso não significa acesso literal a cada mensagem de todos os chats antigos nem comprova que itens históricos ainda reproduzem bugs.
- Nenhum código do aplicativo foi alterado nesta auditoria. Nenhuma issue foi fechada/reaberta, nenhuma PR foi mesclada, nenhum deploy/preview novo foi publicado, nenhuma migration remota foi aplicada e nenhum dado/permissão/secrets foi modificado.
- O conteúdo anterior do documento foi preservado; esta atualização foi anexada ao final para evitar perda de histórico.


## 87. Estratégia de execução em blocos grandes e coesos (2026-12-05)

O usuário autorizou organizar as próximas modificações em blocos maiores para acelerar o processo, reduzindo ciclos pequenos de implementação/CI, sem sacrificar segurança, revisão ou prévia visual.

### 87.1 Regra de trabalho para todos os blocos

- Antes de codificar: atualizar a branch de trabalho em relação à main, ler issues/PRs relacionadas, revisar o diff já existente e pesquisar referências atuais oficiais (Apple HIG, documentação da tecnologia e fontes de UI/UX reconhecidas). Registrar links e decisões neste arquivo.
- Agrupar mudanças que compartilham componentes, estado, contratos ou fluxo de dados. Não juntar tarefas independentes apenas para aumentar o tamanho do commit.
- Fazer auditoria do comportamento atual antes de modificar; preservar funcionalidades existentes, remover duplicação e evitar CSS/JS paralelo ou correções pontuais contraditórias.
- Implementar o bloco em branch de integração própria, com commits coerentes e descrição completa. Executar validações estáticas, testes unitários/integração, build e verificações de segurança aplicáveis uma vez ao final do conjunto, repetindo apenas quando uma falha exigir correção.
- Atualizar este documento ao fim de cada bloco, com arquivos, commits, testes, resultado, pendências e link da PR/preview.
- Manter PRs em draft até revisão e testes; nunca alterar `main`, mesclar ou publicar produção sem autorização explícita.
- Para mudanças visuais, produzir uma prévia integrada e comparável à versão atual. Não confundir preview de PRs diferentes. Antes de disponibilizar interação, impedir gravações no Supabase conectado ou usar backend descartável. Não usar dados reais como massa de teste.
- Se uma mudança exigir migration remota, secret, permissões, dados reais, cobrança ou ação irreversível, separar essa etapa e pedir autorização. Não deixar o bloco grande ultrapassar esses limites.

### 87.2 Preparação obrigatória antes dos novos blocos

**Fechar o ciclo já iniciado da PR #373:** confirmar CI no SHA mais recente, revisar diff final e registrar o que está pronto versus o que ainda depende de migration, validação visual ou autorização. Não abrir uma nova frente de implementação em paralelo antes de conhecer esse resultado. A PR permanece draft até validação.

**Reconciliar as PRs de UI #369 e #372:** comparar os dois diffs com a main e entre si, identificar sobreposição, commits exclusivos e possíveis regressões. A meta é uma única linha visual integrada, não três previews divergentes. Não mesclar automaticamente nem descartar commits.

### 87.3 Blocos de implementação propostos

**Bloco A — Sistema visual e experiência global**
- Consolidar identidade/tokens (cores, tipografia, espaçamentos, raios, sombras, ícones, estados e acessibilidade).
- Revisar Home e cartões de todos os módulos, incluindo densidade/tamanho, hierarquia, responsividade e alvos de toque.
- Unificar cabeçalhos, navegação inferior, folhas inferiores, diálogos, formulários, filtros, listas, estados vazios e feedback de sincronização.
- Corrigir comportamentos globais já pedidos: re-toque na aba retorna à raiz do módulo, rótulos/ícones, remoção de Configuração duplicada, acesso Estoque em Gestão, rodapé sem crédito público e ausência de flash total periódico.
- Integrar o que for aproveitável das PRs #369 e #372 sem perder as decisões visuais já aprovadas. Validar todos os menus e submenus em viewport móvel e desktop, tema claro/escuro.

**Bloco B — Rotina ponta a ponta**
- Consolidar atribuição de modelos e apresentação de atividades individuais; múltiplos vínculos/setores e hierarquia de visualização.
- Resolver permissões de marcação por papel, visão de subordinados, painel compacto Master/Admin e prevenção de duplicidade de contagem.
- Corrigir persistência de atribuições e marcações, exclusões que ressurgem, filas antigas e isolamento de sessão/usuário no mesmo aparelho.
- Integrar atualização em tempo real sem refresh/flash, feedback de marcação e tratamento de falhas/offline.
- Finalizar editor acordeão, avanço após salvar, preservação de scroll, seletor de horário e calendário em folha inferior.
- Testar cenários com contas distintas e todos os níveis de acesso; não limpar fila antiga sem identificar origem e proprietário.

**Bloco C — Cadastro, setores, avaliações e desempenho**
- Suportar múltiplos setores principais e subsetores por pessoa, com seleção em cascata e checkbox tri-state derivado.
- Consolidar regras de agregação de totais sem duplicidade e validar filtros/visibilidade por hierarquia.
- Revisar integração entre cadastro, Avaliações, Desempenho, indicadores e relatórios para usuários com vários setores.
- Preservar dados e contratos existentes; revisar issue #349 antes de decidir qualquer alteração de schema.

**Bloco D — Perfil, avatares e identidade de pessoas**
- Concluir a PR #373: CI, contrato de sessão/organização, limpeza de cache, fallback, compressão e interface do perfil.
- Expandir o componente compartilhado para todas as superfícies pertinentes (cadastro, diretório, detalhes, líderes/subordinados, Rotina, Avaliações e Desempenho).
- Testar upload, substituição, remoção, limites de tamanho, cache e privacidade em ambiente isolado. Migration remota e ativação no Supabase conectado continuam dependentes de autorização.
- Evitar armazenar fotos grandes; manter WebP 128×128 e limite definido no trabalho atual salvo evidência técnica que justifique revisão.

**Bloco E — Notas, offline e resiliência**
- Consolidar mural/editor compacto, título, filtros, ações, teclado, safe-area, acessibilidade e preservação de todos os comportamentos de Notas.
- Validar primeira carga, abrir/editar/salvar/reabrir, offline, reconexão, sincronização e múltiplos dispositivos.
- Testar quota cheia, falhas de leitura/gravação, recuperação, duas abas, encerramento forçado e troca de usuário/empresa em Android/Chrome.
- Avaliar PR #212 (snapshot IndexedDB) como protótipo separado: integrar somente após decisão arquitetural e testes, sem criar mecanismos concorrentes de persistência.

### 87.4 Ordem de execução

1. Fechar e documentar CI/revisão da PR #373, sem merge.
2. Reconciliar #369 e #372 e preparar o Bloco A como uma única experiência visual integrada e segura para preview.
3. Executar Bloco B (Rotina), com testes de papéis e persistência.
4. Executar Bloco C (cadastro/setores/avaliações/desempenho).
5. Completar Bloco D (cobertura de avatares), podendo antecipar apenas os pontos de perfil que dependam diretamente da PR #373 e sem duplicar trabalho.
6. Executar Bloco E (Notas/offline/resiliência).
7. Ao final, fazer regressão transversal de navegação, permissões, sincronização, responsividade e acessibilidade.

A ordem pode ser ajustada se a análise de dependências mostrar que um bloco precisa ser dividido para manter isolamento ou se uma correção bloqueante aparecer. O objetivo é entregar conjuntos completos, não obedecer a uma sequência rígida.

### 87.5 Estado desta decisão

- Estratégia de blocos grandes aprovada pelo usuário em conversa de 2026-12-05.
- PRs abertas confirmadas nesta revisão: #373, #369, #372 e #212; todas draft.
- Issues ainda abertas relacionadas: #371, #370, #350, #358, #351, #184, #349, #364 e #359.
- Esta seção registra o plano; não representa implementação dos blocos nem aprovação de preview/merge/deploy.


## 88. Regra permanente de pesquisa, rastreabilidade e registro de progresso (2026-12-05)

O usuário reforçou expressamente que **todo o progresso deve ser registrado continuamente** e que **toda modificação deve ser precedida por pesquisa atualizada na internet**, com prioridade para documentação oficial da Apple e do Google.

### 88.1 Pesquisa obrigatória antes de cada modificação
- Antes de alterar interface, comportamento, arquitetura, segurança, armazenamento, sincronização, acessibilidade ou integração, pesquisar referências atuais e diretamente relacionadas ao problema.
- Prioridade para fontes primárias:
  1. **Apple** — Human Interface Guidelines (HIG), documentação de frameworks e recomendações oficiais pertinentes.
  2. **Google** — Android Developers, Material Design 3, documentação oficial de acessibilidade, arquitetura e plataforma.
  3. **Documentação oficial da tecnologia usada no trecho** (por exemplo, Supabase, JavaScript/HTML/CSS, Cloudflare e GitHub).
  4. Fontes reconhecidas de UI/UX e engenharia somente para complementar; não substituir documentação oficial quando ela existir.
- Não pesquisar apenas por formalidade: selecionar orientações aplicáveis ao caso, comparar com o código e com a experiência atual do Super Tudo e explicar quais princípios serão usados ou por que uma recomendação não se aplica.
- Registrar no documento os links exatos consultados, data da consulta, achados relevantes e decisões resultantes. Se uma mudança for puramente documental ou mecânica e não tiver impacto técnico/visual, registrar a justificativa para não exigir pesquisa especializada.
- Se as orientações da Apple e do Google divergirem por convenções de plataforma, não copiar cegamente uma plataforma: adaptar ao Super Tudo, que é uma aplicação web usada principalmente em Android, mantendo consistência e acessibilidade.

### 88.2 Registro obrigatório de cada etapa
Ao concluir cada etapa relevante — análise, correção, bloco de implementação, teste, revisão ou preview — atualizar este arquivo na mesma branch de trabalho, sem esperar o fim de todo o projeto. Cada registro deve indicar:
- data, seção/bloco e objetivo;
- situação anterior e problema observado;
- arquivos/componentes/fluxos analisados e alterados;
- o que foi efetivamente modificado e o que foi apenas proposto;
- referências consultadas e princípios aplicados;
- commits/SHA e branch/PR correspondentes;
- testes executados, ambiente, resultados e limitações;
- o que ficou pendente, bloqueado ou depende de validação humana/autorização;
- link verificável para PR, commit e preview, quando existirem.

### 88.3 Controle de verdade e preservação do histórico
- Manter listas separadas de **feito**, **em andamento**, **pendente**, **bloqueado por autorização** e **aguardando validação do usuário**.
- Nunca marcar como feito algo apenas planejado, codificado sem teste ou aprovado somente pelo CI.
- Não apagar itens antigos do histórico; corrigir status com data e explicação, preservando o registro anterior.
- Antes de começar um bloco, conferir o documento, issues, PRs, commits e diffs para não repetir trabalho nem perder alterações já feitas.
- Após cada alteração no próprio documento, confirmar SHA/commit e link da branch. Não afirmar que foi salvo sem confirmação do GitHub.
- Se não houver acesso ao repositório ou a uma fonte, declarar a limitação e não inventar atualização, teste, referência ou resultado.

### 88.4 Referências oficiais consultadas nesta atualização
Consulta realizada em 2026-12-05:
- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/
- Apple Design Principles: https://developer.apple.com/design/human-interface-guidelines/design-principles
- Apple Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- Apple Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Apple UI Design Dos and Don'ts: https://developer.apple.com/design/tips/
- Google Android Design & Plan: https://developer.android.com/design
- Google Android Mobile Design: https://developer.android.com/design/ui/mobile
- Google Android Adaptive Layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout
- Google Android Accessibility: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility
- Google Adaptive Apps guidance: https://developer.android.com/develop/adaptive-apps/guides/get-started-with-adaptive-apps

Princípios extraídos para orientar as próximas mudanças:
- Apple: clareza, consistência, hierarquia visual, simplicidade, feedback compreensível, preservação de contexto, recuperação de erros, acessibilidade e respeito à privacidade.
- Google: layouts adaptáveis ao tamanho real da janela, conteúdo com largura controlada, navegação coerente, alvos de toque adequados, contraste e tipografia legíveis, descrições para leitores de tela e alternativas a gestos exclusivos.
- Aplicação ao Super Tudo: pesquisar também a documentação específica da tecnologia de cada bloco; validar em Android/Chrome e desktop; não reduzir cards ou controles sem avaliar legibilidade, densidade e área de toque.

### 88.5 Estado desta atualização
- Atualizada a regra de trabalho e documentação; nenhuma alteração no código do aplicativo foi feita nesta etapa.
- Nenhum PR foi mesclado, nenhum deploy foi realizado e nenhuma migration remota foi aplicada.
- Esta regra passa a valer para todos os blocos A–E e para correções futuras, inclusive quando o usuário disser apenas “Continue”.


## 89. Revalidação da PR #373 e reconciliação inicial das linhas visuais #369/#372 (2026-12-05)

### 89.1 PR #373 — avatares: validação automatizada concluída
- Conferido o HEAD atual da PR #373: branch `integration/profile-avatars-mainline-20261205`, SHA `b6b0eaa28de68c4dced4d4aa5c5d794b18ca0010`; base `main` em `f7a81b206130bcb12b7d7c23c8ac1f62d2beacbc`.
- PR #373 permanece aberta, draft, mergeable e sem merge. O número de arquivos alterados é 16.
- Os quatro workflows associados ao SHA atual terminaram com sucesso:
  - `Prepare deployment distribution`: run 47533916915 — sucesso; build protegido, verificações de contratos, UI, Rotina, Notas, dependências, dry-run do Wrangler e artefato.
  - `Test Node.js compatibility`: run 47533917085 — sucesso.
  - `Validate login and session restoration`: run 47533916995 — sucesso.
  - `Validate private profile avatars`: run 47533916938 — sucesso; job local completou criação de stack temporária, reset somente do banco descartável, pgTAP, teste HTTP Storage e parada da stack.
- O resultado verde confirma o CI automatizado no SHA atual; não substitui teste humano de telas, teste Android/Chrome/desktop ou autorização para aplicar migration remota.

### 89.2 Preview da PR #373 — implantado, mas não seguro para testes com gravação
- O comentário do Cloudflare na PR indica deployment do commit `b6b0eaa` e URL única `https://dd375021-super-tudo.josealissondos.workers.dev`. Isso é uma implantação de preview, não uma publicação de produção.
- A inspeção de `wrangler.jsonc` mostra apenas `"previews": {}`; não há configuração explícita de recursos de backend de teste nesse arquivo.
- A inspeção do HTML entregue pela branch confirmou que o cliente Supabase do navegador continua usando uma URL de projeto Supabase fixa no próprio frontend. Portanto, separar o Worker não isola automaticamente o banco: a aplicação no preview continua apontando para o projeto Supabase configurado no código.
- Decisão: não orientar login para teste funcional, cadastro, edição, marcação, upload ou exclusão nessa URL enquanto não houver bloqueio comprovado de mutações ou backend descartável. A URL pode ser usada, no máximo, para inspeção visual sem autenticar e sem interagir com controles; mesmo assim, não é a prévia interativa segura solicitada para testes completos.
- A documentação atual do Cloudflare distingue Version URLs, que usam os recursos de produção da versão, de Previews, que podem ter variáveis, secrets, bindings e URL próprios; também informa que URLs de preview são públicas por padrão. Isso não altera a conclusão acima, porque a URL Supabase está embutida no cliente web e não depende apenas dos bindings do Worker.
- Referências oficiais consultadas nesta etapa:
  - Apple HIG — Image views: https://developer.apple.com/design/human-interface-guidelines/image-views (imagens de perfil com tamanho consistente e sem comportamento interativo acidental).
  - Apple HIG — Privacy: https://developer.apple.com/design/human-interface-guidelines/privacy (proteção e transparência sobre dados pessoais).
  - Supabase JS — onAuthStateChange: https://supabase.com/docs/reference/javascript/auth-onauthstatechange (evento SIGNED_OUT e ciclo de sessão).
  - Supabase JS — signOut: https://supabase.com/docs/reference/javascript/auth-signout (efeitos do encerramento de sessão).
  - Cloudflare — Version URLs: https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/ (diferença entre URL de versão e preview isolado).
  - Cloudflare — Workers Previews: https://developers.cloudflare.com/workers/previews/get-started/ (preview público por padrão e configuração própria).
  - Google Android — Accessibility: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility (contraste, descrição de ícones/imagens, TalkBack e alvos de toque de 48dp).
  - Google Android — Adapt layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout (reflow, limites de largura e layouts adaptáveis).
- Nenhuma configuração de Cloudflare/Supabase foi alterada; nenhum teste de escrita foi executado no projeto conectado.

### 89.3 PR #369 — conteúdo visual e Notas: linha histórica divergente
- Estado conferido: PR #369 aberta e draft, branch `integration/mainline-ui-notes-20261203`, HEAD `b422836b22d5bbf2a2590c12e7986d60edf722e9`; base informada na PR `8e732ea0cd9073567a69e29875e881dbc0d57643).
- Comparação da branch com a `main` atual (`f7a81b206130bcb12b7d7c23c8ac1f62d2beacbc)): histórico divergente, 582 commits à frente e 66 atrás; merge-base antigo `8e732ea0cd9073567a69e29875e881dbc0d57643`.
- Diff funcional reporta 27 arquivos, 4.945 adições e 435 remoções. Inclui alterações de identidade/tokens, Home/dashboard, menus e cartões, Notas, Avaliação, Rotina/atribuições individuais, CSS compartilhado, Service Worker e vários testes/checadores.
- A comparação mostra que o conteúdo útil não deve ser descartado, mas o histórico da PR não deve ser mesclado integralmente na main atual. A integração deve ser seletiva, em branch nova baseada na main atual, após revisar cada fluxo e resolver os contratos com o código que já evoluiu.
- O diff de `index.html` é muito grande e o patch por arquivo não foi retornado pelo endpoint de patch; o diff completo foi consultado e os hunks relevantes foram inspecionados. A revisão de detalhes por componente ainda não está concluída.

### 89.4 PR #372 — degradê global: alteração pequena e complementar, também com base antiga
- Estado conferido: PR #372 aberta e draft, branch `integration/global-card-surface-mainline-20261204`, HEAD `f5aaef1b372594f50e2d78af69bf468d74f8c68c`; comparação com a main atual mostra 8 commits à frente e 59 atrás, merge-base `0f6f944c9815a7bb31c8e69253b6e75ae1f42026`.
- Diff efetivo contém quatro arquivos: workflow, design system, `index.html` e checker de UI; 141 adições e 2 remoções.
- A alteração funcional central é substituir o valor neutro de `--ui-card-background` por um degradê sutil baseado em `--cor-primaria` e `--cd`; o checker exige o token e mantém cartões aninhados neutros.
- Há sobreposição direta de `index.html`, `docs/UI-DESIGN-SYSTEM.md` e `scripts/check-ui-standards.mjs` entre #369 e #372. O código de #369 já usa `--ui-card-surface` com fallback para `--ui-card-background`, então o token de #372 é potencialmente complementar, mas a documentação e as asserções precisam ser unificadas para não criar dois nomes concorrentes para a mesma superfície.
- A branch #372 não deve ser mesclada diretamente por também estar 59 commits atrás. Portar apenas a mudança de token, sua documentação e teste para a nova branch de integração visual, após verificar o contrato final do #369.

### 89.5 Decisão de integração e próximo passo
- Não mesclar #369 nem #372 como estão. Não descartar suas alterações.
- Próximo passo técnico: abrir uma branch limpa a partir da main atual para a integração visual; reconciliar primeiro o contrato de tokens e a camada global de cartões; depois portar por partes as alterações de Home, navegação, menus, Notas, Avaliação e Rotina que passarem na comparação com o código atual.
- A prévia visual integrada deverá ter uma barreira de escrita comprovável ou backend descartável antes de ser usada para testes funcionais. Não reutilizar a URL da PR #373 para gravação.
- Nesta etapa não houve mudança no código do app, não foi criada branch nova, não houve merge, migration remota, gravação no Supabase, alteração de secrets/permissões ou deploy de produção. Este registro documenta a validação e a decisão de integração.


## 90. Preparação da integração visual limpa — Bloco A (2026-12-05)

### 90.1 Nova branch de trabalho
- Criada a branch `integration/ui-global-mainline-20261205` diretamente da `main` atual, sem alterar `main` e sem mesclar PRs antigas.
- Base confirmada: `f7a81b206130bcb12b7d7c23c8ac1f62d2beacbc`.
- O histórico completo e atualizado deste documento foi transportado da branch de continuidade de avatares para a nova branch, preservando as seções anteriores. Commit do transporte: `4596b170be5da92587fb0a4907c4646f708baf23`.
- A branch nova ainda não contém alterações de código do Bloco A; até aqui, somente o documento de continuidade foi copiado.

### 90.2 Auditoria do baseline visual da main
- Inspecionados `index.html`, `docs/UI-DESIGN-SYSTEM.md`, `scripts/check-ui-standards.mjs`, `routine.js`, `notes.js`, `wrangler.jsonc` e a auditoria visual anexada à PR #369.
- O contrato global atual já possui `--ui-card-padding:16px`, `--ui-card-radius:16px`, `--ui-card-margin:9px`, `--ui-card-shadow` e `--ui-card-background:var(--cd)`; o checker da main ainda valida a superfície sólida.
- A Home atual usa grade de 12 colunas no desktop e uma coluna no celular; o contrato de cartões globais aplica padding de 16px, raio 16px e margem 9px. A avaliação de densidade deve considerar os cartões iniciais que o usuário achou grandes, mas sem reduzir alvos de toque ou prejudicar leitura.
- Os atalhos de menus de Registro têm altura mínima de 98px no CSS base e 76px no submenu; em desktop 104px. A PR #369 remove essas alturas e estilos locais para deixar o contrato global controlar o componente. Essa mudança pode compactar a grade, mas precisa ser verificada por breakpoint e não deve ser aplicada cegamente a todos os cartões.
- O design system da main documenta o padrão antigo de cartões sólidos e reconhece camadas históricas de CSS. A implementação precisa consolidar o contrato efetivo, não acrescentar mais um bloco de overrides paralelo.
- O token global `--ui-card-background` é declarado uma vez na main; a PR #372 propõe substituir seu valor por degradê sutil baseado em `--cor-primaria` e `--cd`. A PR #369 já referencia `--ui-card-surface` com fallback para `--ui-card-background`, portanto os dois trabalhos podem ser unificados com um único nome/fonte de verdade e uma única regra de cartão aninhado neutro.

### 90.3 Direção de identidade visual — sem decisão final presumida
- A auditoria visual incluída na PR #369 registra que a logo é vermelha, mas também registra que a proposta anterior de simplesmente trocar a interface para vermelho foi parcial e não foi aprovada pelo usuário.
- O usuário já disse que a alteração que viu parecia a interface antiga com vermelho. Portanto, não repetir a troca isolada de cor nem declarar uma paleta vermelha como identidade final.
- A preferência já registrada de azul e violeta deve permanecer como referência candidata: superfícies escuras `#111827` / `#1B2637`, azul `#8AB4F8`, violeta `#A99BFF` e degradê azul→violeta discreto. Vermelho funcional permanece reservado a erro/ações destrutivas até a comparação visual completa com a logo.
- A PR #369 propõe tokens claros `#315FCB` e violeta `#6B5CE7`, e tokens escuros `#8AB4F8` / `#A99BFF`; são candidatos técnicos a comparar, não decisão final automática.
- A nova proposta precisa mostrar uma mudança real de composição e hierarquia em Home, menus e cartões; não basta alterar uma cor ou aplicar gradiente a tudo.

### 90.4 Pesquisa oficial consultada antes de iniciar a implementação
Consulta em 2026-12-05:
- Apple HIG — Image views: https://developer.apple.com/design/human-interface-guidelines/image-views — usar imagens em tamanho consistente, não tornar imagem decorativa acidentalmente interativa.
- Apple HIG — Privacy: https://developer.apple.com/design/human-interface-guidelines/privacy — transparência e proteção de dados pessoais.
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — agrupamento, hierarquia e adaptação do conteúdo ao espaço.
- Apple HIG — Design principles: https://developer.apple.com/design/human-interface-guidelines/design-principles — clareza, consistência e feedback.
- Google Android — Accessibility: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility — contraste de texto de pelo menos 4,5:1, descrição de ícones/imagens, suporte a TalkBack e alvos de toque de 48dp.
- Google Android — Adapt layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout — reflow, breakpoints adaptáveis e largura máxima de conteúdo para evitar esticar cartões e controles.
- Cloudflare — Workers Previews: https://developers.cloudflare.com/workers/previews/get-started/ — previews públicos por padrão e configuração própria de variáveis/bindings; o cliente web do Super Tudo ainda precisa de backend isolado.
- Cloudflare — Version URLs: https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/ — Version URLs usam os recursos de produção da versão e não equivalem a preview isolado.
- Supabase JS — onAuthStateChange: https://supabase.com/docs/reference/javascript/auth-onauthstatechange — usar evento SIGNED_OUT para limpeza de dados de sessão.
- Supabase JS — signOut: https://supabase.com/docs/reference/javascript/auth-signout — comportamento do logout local/global e eventos.
- A aplicação ao Super Tudo será: hierarquia visual e densidade revisadas sem encolher indiscriminadamente os alvos; cartões e controles responsivos; imagens de avatar consistentes; preservar acessibilidade e privacidade.

### 90.5 Estado e próximo passo
- Feito: branch limpa criada a partir da main atual; histórico de continuidade preservado; baseline de cartões, Home, menus e identidade auditado; PRs #369/#372 comparadas e conflitos de contrato identificados.
- Em andamento: revisão detalhada das alterações visuais da PR #369 para separar Home/identidade global das alterações de Rotina e Notas, que pertencem aos blocos B e E.
- Pendente: definir o conjunto exato de alterações do Bloco A a portar; unificar `--ui-card-background` e `--ui-card-surface`; ajustar densidade dos cartões com comparação real; revisar todos os menus/submenus e estados.
- Bloqueado: preview funcional interativo seguro até existir bloqueio verificável de escrita ou backend descartável. A URL da PR #373 continua apontando para o Supabase configurado no frontend e não deve ser usada para gravações.
- Nenhuma alteração no código do app, migration remota, dados, permissões, secrets, merge ou deploy de produção foi feita nesta preparação.


## 91. Aceleração do projeto — execução em blocos integrados (2026-12-05)

### 91.1 Meta e estratégia
- O usuário pediu priorizar a conclusão no menor prazo possível.
- Meta operacional revisada: trabalhar para concluir os blocos principais em aproximadamente 10–15 dias de execução, sujeita aos resultados reais dos testes e à resolução de bloqueios externos. Não tratar a estimativa como garantia.
- Acelerar por integração de tarefas relacionadas, reaproveitamento seletivo de PRs e automação de testes; não acelerar removendo verificações de segurança, ignorando regressões ou usando dados reais como ambiente de teste.
- Evitar ciclos de aprovação para pequenas mudanças cosméticas: preparar prévias consolidadas por bloco e solicitar validação do usuário nos marcos visuais/funcionais que realmente dependem dela.
- Manter o trabalho em branch e PR draft; não alterar main, mesclar, publicar em produção, aplicar migration remota ou mudar secrets/permissões sem autorização explícita.

### 91.2 Referências oficiais consultadas nesta etapa
Consulta em 2026-12-05:
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — hierarquia visual, agrupamento, divulgação progressiva, adaptação a tamanhos/janelas e áreas seguras.
- Apple HIG — Design principles: https://developer.apple.com/design/human-interface-guidelines/design-principles — consistência, simplicidade, feedback claro, segurança e privacidade.
- Google Android — Accessibility: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility — manter acessibilidade, contraste, alvos de toque e suporte assistivo ao compactar interfaces.
- MDN — prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion — respeitar a preferência do sistema ao aplicar movimento.
- Decisão de aplicação: reduzir excesso visual e retrabalho com componentes compartilhados e hierarquia progressiva; não reduzir alvos de toque nem remover informação necessária; testar layouts estreitos e largos, temas e movimento reduzido.

### 91.3 Próxima execução
- Prioridade imediata: concluir a reconciliação do Bloco A na branch `integration/ui-global-mainline-20261205`, portando em lote coeso o sistema visual global e a Home sem importar as alterações funcionais de Rotina/Notas fora de seus blocos.
- Em seguida: Bloco B Rotina; Bloco C Cadastro/setores; Bloco D avatares (aproveitar PR #373 sem mesclar automaticamente); Bloco E Notas/offline; regressão transversal.
- Criar uma prévia de leitura/visual isolada antes de solicitar teste funcional. A URL Cloudflare já registrada na seção 89.2 não está autorizada para gravações, pois o cliente aponta para o Supabase configurado.
- Atualizar esta seção com commits, workflows, resultados e pendências em cada marco. Esta atualização registra apenas a estratégia; não afirma que o código foi alterado ou que qualquer etapa funcional foi concluída.

### 91.4 Auditoria adicional do CSS atual — evitar retrabalho
- A leitura integral do trecho central de estilos de `index.html` confirmou que a `main` já contém uma camada intitulada “SUPER TUDO — SISTEMA VISUAL GLOBAL v5”, com tokens de movimento, raios, sombras, foco e regras compartilhadas para cartões, botões, campos, sheets, listas, estados, calendário e notificações.
- Essa camada v5 aparece depois do contrato global anterior de cartões. O arquivo, portanto, já possui duas camadas que definem dimensões/superfícies de cartões e controles, com valores potencialmente divergentes: contrato anterior (`--ui-card-radius:16px`, padding 16px, margem 9px) e v5 (`--ui-radius-card:19px`, sombras próprias e regras adicionais).
- A classe `.reg-menu-tile` já tem alturas mínimas locais (98px no menu principal e 76px no submenu), enquanto o v5 também estiliza cartões de menu. Não remover essas alturas sem conferir os breakpoints e o diff específico da PR #369.
- Decisão para acelerar com segurança: não importar outra camada visual completa de #369/#372 nem adicionar novo bloco de overrides. Consolidar os contratos existentes em uma única fonte de verdade, corrigindo o design system e o checker no mesmo bloco; só então portar as mudanças de composição da Home que forem realmente novas e compatíveis.
- O HTML tem aproximadamente 1.049.828 caracteres e mistura CSS, markup e JavaScript; qualquer alteração deve ser pontual, baseada em âncoras verificadas e coberta por checker. SHA do blob inspecionado: `895fb91473d9040dba2140c2854df30f26f225bf`.
- Pesquisa oficial adicional consultada: Apple HIG — Layout (https://developer.apple.com/design/human-interface-guidelines/layout) e Design principles (https://developer.apple.com/design/human-interface-guidelines/design-principles); MDN — prefers-reduced-motion (https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion). Os princípios aplicados são hierarquia e divulgação progressiva, adaptação de layout e respeito à preferência de movimento reduzido.
- Nenhum código do aplicativo foi alterado nesta auditoria; a atualização do documento de continuidade é o único artefato gravado nesta etapa.


## 92. Bloco A — primeira consolidação do contrato de cartões (2026-12-05)

### Alterações realizadas na branch `integration/ui-global-mainline-20261205`
- `index.html`: o token global `--ui-card-background` agora usa degradê azul-violeta discreto derivado dos tokens semânticos do tema (8% no início e 2% no trecho intermediário), sem HEX fixo.
- `index.html`: cartões aninhados em `.c .c` agora usam superfície neutra `--sf` e não recebem sombra própria; permanecem com padding, raio concêntrico e borda translúcida já definidos.
- `scripts/check-ui-standards.mjs`: adicionada verificação automatizada para garantir o token gradiente compartilhado e a neutralidade/ausência de sombra dos cartões internos; atualizada a expectativa do token global.
- `docs/UI-DESIGN-SYSTEM.md`: documentada a regra e a necessidade de validação visual antes de considerar a identidade aprovada.
- Não foram alterados dados, estrutura funcional, JavaScript, permissões, autenticação, sincronização, Supabase remoto, nem a branch main.

### Pesquisa oficial consultada antes da alteração (2026-12-05)
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — hierarquia, agrupamento, adaptação e espaço para informação prioritária.
- Apple HIG — Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility — contraste, indicadores além da cor e tamanhos confortáveis de interação.
- Android Developers — Accessibility: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility — contraste mínimo, semântica de ícones e alvos de toque 48dp.
- Android Developers — Material 3 theming: https://developer.android.com/codelabs/m3-design-theming — cor primária reservada a ações/destaques prioritários, sem colorir todos os elementos.
- Decisão: adotar o gradiente como variação de superfície muito sutil, manter os cartões internos neutros e preservar cores semânticas de sucesso/alerta/erro.

### Commits confirmados
- `index.html`: `bbb98241772422366257fbf4089b469796bbd000`.
- `scripts/check-ui-standards.mjs`: `63f11161812517b4e73b4d4438398283808a15c1`.
- `docs/UI-DESIGN-SYSTEM.md`: `6aa4e13a5d8ac1af034a7fd7e18400573b6f83a9`.

### Validação e pendências
- As alterações foram gravadas na branch de integração; ainda não há confirmação de execução do CI nesta branch nesta etapa.
- A validação visual real em Android/Chrome e desktop, claro/escuro, permanece pendente.
- Não usar o preview Cloudflare conectado ao Supabase para login ou operações de gravação. Criar/confirmar isolamento antes de qualquer teste funcional.
- Próximo passo: executar a suíte automatizada da branch, corrigir eventuais falhas e continuar o mesmo bloco A consolidando navegação/Home e demais componentes globais, sem importar as alterações funcionais de Rotina e Notas de PR antiga.


## 93. Incorporação da revisão visual/técnica publicada na main em 05/12/2026

### Fonte incorporada
- Documento: [docs/UI-REVIEW-2026-12-05.md](https://github.com/AFSKY001/super-tudo/blob/main/docs/UI-REVIEW-2026-12-05.md).
- A revisão contém 17 achados em navegação, espaçamento de conteúdo, sobreposição de FAB, formatação de datas, versão em Gestão, placeholders, Supabase Auth, ACL/RLS, sincronização incremental, PWA, ícones, SRI e escalabilidade tipográfica.
- O documento afirma que os achados foram registrados sem alteração de código/configuração nessa revisão; tratar os itens como investigação/recomendação, não como correções já aplicadas.

### Priorização integrada ao plano acelerado
**Correções visuais de baixo risco para agrupar no Bloco A, após confirmar seletores e comportamento:**
- Item 2: conteúdo de Avaliações parcialmente escondido atrás da navegação inferior; verificar altura real do nav e safe-area antes de ajustar o padding.
- Item 3: FAB do Bloco de Notas sobrepondo ação “Mais”; confirmar seletores reais em `notes.js` antes de alterar.
- Item 4: datas em ISO cru e capitalização “Dezembro De”; revisar fonte dos dados e formatação pt-BR antes de ajustar.
- Item 5: versão solta em Gestão; mover somente após confirmar tela de diagnóstico em Ajustes e preservar acesso à informação.
- Item 6: placeholder “—” ambíguo em select; substituir apenas quando confirmado o contexto e o estado sem seleção.

**Decisão aguardando o usuário:**
- Item 1: opção A da revisão sugere remover Avaliações da barra física e criar atalho em Gestão, mantendo a rota. Isso reduz de seis para cinco abas, mas altera navegação conhecida. Não aplicar até o usuário aprovar.
- Item 7: card órfão na grade de Gestão pode ser resolvido em conjunto com o item 1; manter como dependente da decisão.

**Investigação técnica, sem mudanças remotas:**
- Item 8: proteção contra senhas vazadas desativada; confirmar plano/entitlement e avaliar com o usuário antes de alterar Auth remoto.
- Item 9: conferir ACL das cinco tabelas adicionais listadas na revisão; RLS habilitado sem policy não prova, sozinho, exposição ou segurança. Verificar grants efetivos para anon/authenticated.
- Item 10: documentar por comentário SQL a intenção de `sync_pull`/`sync_push` somente após confirmar definição e checagens internas; não revogar EXECUTE.
- Item 11: sincronização incremental exige cursor monotônico de servidor e projeto próprio; não trocar `p_since:null` por timestamp local.
- Item 12: índices não usados ficam fora da rodada rápida; não remover sem telemetria real.
- Item 14: `capture_links` deve ser testado em Chromium/PWA e no navegador in-app do WhatsApp antes de concluir que resolve o comportamento.
- Item 16: SRI para Supabase CDN só depois de confirmar hash exato e testar carregamento em prévia isolada.
- Itens 13 e 17: não refatorar o `index.html` ofuscado em massa nem migrar tipografia inteira para rem nesta rodada; registrar como débito de manutenção/acessibilidade de longo prazo.

**PWA e ícones:**
- Item 15: verificar se já existe arte de 512×512 ou se precisa criar; validar manifest, purpose e MIME real antes de referenciar arquivo novo.

### Ordem atualizada para reduzir prazo sem perder segurança
1. Fechar Bloco A: superfícies globais + correções visuais seguras dos itens 2–6, com testes.
2. Preparar comparação visual consolidada e pedir decisão do item 1 (navegação) no momento certo.
3. Bloco B: Rotina, atribuições, sincronização e permissões.
4. Bloco C: cadastro/setores e hierarquia.
5. Bloco D: concluir revisão/integração dos avatares da PR #373.
6. Bloco E: Notas/offline e sobreposição FAB.
7. Segurança/PWA: executar investigações que não dependem de mudança remota; pedir autorização explícita antes de mudar Supabase/Auth/ACL.
8. Regressão geral, validação Android/Chrome e desktop.

### Estado da PR #374
- PR draft criada: https://github.com/AFSKY001/super-tudo/pull/374.
- Branch: `integration/ui-global-mainline-20261205`.
- Head registrado na abertura: `11bb7173c78bea00b5f7660da37bb6f79612ae9e`.
- Na comparação consultada, a main avançou quatro commits (apenas o novo documento de revisão), portanto a branch está 4 commits atrás e o estado inicial de mergeability foi reportado como `false`. Não mesclar. Reavaliar conflitos/atualização da branch antes de qualquer integração.
- CI para o head ainda não havia retornado runs no momento da consulta.


### 93.1 Correção da expectativa do checker
- Na revisão do próprio checker após abrir a PR #374, identifiquei que a nova asserção já verificava o gradiente, mas a lista `requiredPatterns` ainda continha a regex antiga que exigia `var(--cd)`.
- Corrigida a regex para exigir o token `linear-gradient(135deg,...)`, evitando que o teste contradiga a alteração de estilo.
- Commit confirmado: `da74835ed91b7a796f580f0b62ddd07d417cdd2a`.
- CI ainda pendente; não declarar a etapa aprovada até a execução real.


## 94. Rebase lógico do Bloco A sobre a main atual — 2026-12-05

- A main recebeu quatro commits de documentação após a criação da branch anterior, incluindo `docs/UI-REVIEW-2026-12-05.md`. A comparação mostrou a branch antiga divergida e 4 commits atrás; a PR #374 foi reportada inicialmente com `mergeable=false`.
- Para evitar importar histórico divergente e preservar a revisão nova, criada a branch limpa `integration/ui-global-mainline-20261205-clean` diretamente da main atual.
- Portados para a branch limpa somente os quatro arquivos do Bloco A: `index.html`, `scripts/check-ui-standards.mjs`, `docs/UI-DESIGN-SYSTEM.md` e `CONTINUIDADE-CHATGPT.md`. O novo documento `docs/UI-REVIEW-2026-12-05.md` da main foi preservado por estar na base.
- Não houve merge, deploy ou alteração na main. A branch anterior/PR #374 será tratada como substituída pela nova PR draft, após confirmar a criação.
- Próximas verificações: abrir PR draft sobre main, conferir mergeability e aguardar CI. Se o checker falhar, corrigir antes de prosseguir com outros ajustes visuais.


## 95. PR draft limpa do Bloco A — 2026-12-05

- Criada PR #375: https://github.com/AFSKY001/super-tudo/pull/375, branch `integration/ui-global-mainline-20261205-clean` → `main`.
- A comparação confirma branch limpa: `ahead_by=5`, `behind_by=0`, merge-base igual à main atual (`e44be6c75fdcd43e557e72260cc6a028a6e516d9`). Não há histórico divergente.
- PR #374 foi fechada sem merge por ter sido substituída pela PR limpa #375. Nenhum código foi integrado à main.
- O head da PR #375 no momento da criação foi `d86bfcc86b2c8620457500a4bf64283c1ca3dd87`.
- A consulta de workflows ainda não retornou execuções para o evento pull_request; CI permanece pendente. Não declarar o bloco aprovado.
- Próxima etapa: confirmar se o CI inicia; se não iniciar, inspecionar configuração/eventos de Actions sem alterar permissões. Depois, auditar os itens visuais 2–6 da revisão e aplicar apenas correções com seletores e efeitos confirmados.


## 96. Correção do CI da PR #375 — expressão regular do checker (2026-12-05)

- Workflows executados no head anterior `275e91d0cfa303df5bc0736e100b782a484409ad` falharam na etapa `check:ui`.
- Logs confirmaram erro de sintaxe JavaScript na regex da linha 199 de `scripts/check-ui-standards.mjs`: as barras invertidas foram duplicadas dentro de um literal regex, gerando `\\s` e grupo inválido em `linear-gradient\(135deg`.
- Os contratos executados antes da etapa de UI passaram, incluindo hierarquia de setores, navegação, estado de sincronização e testes de persistência; as etapas seguintes foram interrompidas por dependência do build.
- Corrigido o literal para `/--ui-card-background\s*:\s*linear-gradient\(135deg,/i`.
- Commit: `8293b160b0e3dbf7674f0551af44c23759a83acb`.
- Verificação local do texto recuperado: regex compilou e retornou `true` para o token esperado. Ainda aguardando nova execução CI para validar o checker completo e o build.
- Referências consultadas para orientar o bloco visual: Apple HIG Layout https://developer.apple.com/design/human-interface-guidelines/layout e Tab bars https://developer.apple.com/design/human-interface-guidelines/tab-bars; MDN env() https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env. Princípios: respeitar safe areas, manter conteúdo sem obstrução e adaptar a navegação sem remover acesso sem decisão de produto.


## 97. CI verde após correção do checker — PR #375 (2026-12-05)

### Resultado dos workflows no head `dd43e987017e7956c5a69fd2252129f185d8bf14`
- `Prepare deployment distribution`: sucesso — run 47539215574.
  - Checker global de UI: sucesso.
  - Contratos de navegação, Rotina, setores, sync, Notas, Service Worker, pickers, receitas, importação CSV e versão: sucesso.
  - Build protegido e validação da configuração Cloudflare sem publicação: sucesso.
- `Validate login and session restoration`: sucesso — run 47539215582.
- `Test Node.js compatibility`: sucesso — run 47539215575, matrizes Node.js 22 e 24 aprovadas.
- Links:
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539215574
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539215582
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539215575

### Revisão dos achados visuais 2–6 antes de alterações adicionais
- Item 2 (conteúdo atrás da navegação): a base já tem `body{padding-bottom:112px}`, safe-area no nav e contrato `conteúdo reserva espaço inferior para barra e safe-area`, aprovado pelo checker de navegação. Não adicionar padding global duplicado sem reproduzir a tela de Avaliações; manter como validação visual pendente.
- Item 3 (FAB/ações no Bloco de Notas): a implementação real usa `.nt-page`, `.nt-grid` e `.nt-fab`, não os seletores genéricos `.notes-list`/`.notes-fab` do relatório. `.nt-page` já tem padding inferior de 88px e o FAB fica 94px acima da base mais safe-area. A captura original precisa ser reproduzida para decidir se o espaço deve ser ampliado; não criar regra duplicada no escuro.
- Item 4 (datas): `routine.js` já usa `toLocaleDateString('pt-BR')` e a função `calendarDateLabel` também usa locale pt-BR. O cabeçalho recebe texto nativo `dezembro de 2026`; capitalização “Dezembro De” pode vir de `text-transform:capitalize` aplicado por CSS. Investigar o seletor exato antes de mexer; a exibição ISO precisa localizar o componente específico que imprime a data crua.
- Itens 5 e 6 (versão em Gestão e placeholder “—”): funções de navegação/menu em `index.html` são parcialmente ofuscadas; localizar os pontos exatos e cobrir com checker antes de alteração. Não fazer substituição textual em massa.
- Nesta etapa, nenhum código de UI adicional foi modificado. Decisão deliberada para evitar duplicar padding ou corrigir seletor inexistente com base apenas em sugestão do relatório.


## 98. Rotina — corrigir capitalização do cabeçalho do calendário (2026-12-05)

### Alterações
- `routine.js`: removido `text-transform:capitalize` de `.rt-calendar-month`, pois essa regra capitalizava cada palavra e transformava “dezembro de 2026” em “Dezembro De 2026”.
- `routine.js`: o texto de `Intl.DateTimeFormat`/locale pt-BR agora capitaliza somente a primeira letra, resultando em “Dezembro de 2026” e preservando a preposição minúscula.
- `scripts/check-routine.mjs`: adicionadas duas asserções para impedir regressão da regra CSS e da capitalização somente inicial.
- Teste pontual da API de internacionalização em runtime: saída locale “dezembro de 2026”; apresentação final “Dezembro de 2026”.
- Commits: `0e8934607171dacffe7107d43635c405b91d0613` (routine.js), `5e208e42c03ae8def9dcf511f727947f4d6ef3d6` (checker).

### Pesquisa consultada antes da alteração
- MDN — Intl.DateTimeFormat.prototype.format: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format — o formato pt-BR gera o mês em minúscula e mantém “de” como parte literal do locale; a camada visual deve evitar capitalizar todas as palavras.
- MDN — Intl.DateTimeFormat: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat — formatar com locale explícito em vez de montar datas por concatenação.
- Material Design — Writing / Capitalization: https://m1.material.io/style/writing.html — títulos, cabeçalhos e rótulos devem usar capitalização de frase, sem Title Case em todas as palavras.
- Decisão: preservar o formato pt-BR nativo e aplicar maiúscula apenas na primeira letra do cabeçalho. O restante do item 4 (datas ISO em outra área da Rotina) permanece em investigação porque ainda não foi identificado o componente exato.

### Validação
- A validação pontual do formatter passou; checker automatizado e CI da PR aguardam nova execução para estes commits.


### 98.1 Correção da data ISO no cabeçalho “Rotina de hoje”
- A busca pelo texto exato no template identificou a origem: `todayScreen()` imprimia diretamente `day()` no subtítulo, expondo `YYYY-MM-DD`.
- Alterado para reutilizar `calendarDateLabel(day(),{day:'numeric',month:'long'})`, exibindo, por exemplo, “5 de dezembro”.
- Adicionada asserção no checker para impedir retorno do formato ISO cru nesse cabeçalho.
- Commits: `b70e33eb799787acd052da0e7f8dfb78ebc1127d` (routine.js) e `0558770f4829d6848e3e4addc561517213d03c81` (checker).
- Referência adicional: MDN Intl.DateTimeFormat — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat — uso do locale pt-BR para apresentação de datas. O helper existente foi reutilizado para manter consistência, sem criar novo formatador.
- A capitalização do cabeçalho e a data do dia agora usam o mesmo helper pt-BR; checker e CI da última revisão aguardam execução.


### 98.2 Ajuste de alcance do checker da data
- A execução CI confirmou que a correção de UI estava no código, mas a nova asserção tinha janela de 500 caracteres curta demais para alcançar o subtítulo dentro da função `todayScreen()`.
- Ampliado o contexto da regex de 500 para 1000 caracteres; nenhuma lógica de produto foi alterada neste ajuste.
- Commit do checker: `2ab2eff1aa70fe3a6f994fa7c0ffbc5aec66a766`.
- Aguardar nova execução de `check:routine` para confirmar o resultado.


## 99. CI aprovado após correções de data da Rotina — 2026-12-05

### Head validado
- Commit/head da PR #375: `17277a58f14c19616fbade469fb3848f374e50f2`.
- `Prepare deployment distribution`: sucesso — run 47539456581.
  - `check:ui`: passou.
  - `check:routine`: passou após ampliar a janela da asserção de 500 para 1000 caracteres.
  - Demais contratos (sync, hierarquia, performance, navegação, notificações, notas, service worker, pickers, receitas, imports e versão): passaram.
  - Build protegido, verificação de distribuição e validação de configuração Cloudflare sem publicar: passaram.
- `Validate login and session restoration`: sucesso — run 47539456553.
- `Test Node.js compatibility`: sucesso — run 47539456582, Node 22 e 24.
- Links:
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539456581
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539456553
  - https://github.com/AFSKY001/super-tudo/actions/runs/47539456582

### Situação da PR e próximos itens
- PR #375 continua aberta em draft: https://github.com/AFSKY001/super-tudo/pull/375.
- Comparação com main confirma branch limpa e sem commits atrás (15 commits à frente, 0 atrás no momento da consulta).
- Item 4 da revisão visual foi corrigido no cabeçalho do calendário e no subtítulo “Rotina de hoje”; outros possíveis usos de datas cruas em telas distintas ainda precisam ser identificados.
- Item 6: mapeadas ocorrências do traço em selects genéricos e em campos de avaliação; o campo de equipamento é gerado por função ofuscada `fld()`. Não trocar texto por substituição ampla; identificar com segurança a opção vazia real antes de aplicar placeholder específico “Selecionar equipamento”.
- Item 5: versão aparece em vários contextos compartilhados de Registro/Ajustes. Não remover helper global inteiro; localizar a inserção exclusiva da tela Gestão e confirmar o local de diagnóstico em Ajustes antes de mover.
- Item 3: o FAB/grade de Notas já têm espaçamento inferior, mas sobreposição precisa ser reproduzida visualmente para evitar adicionar padding duplicado ou deslocar o editor.
- Item 2: contrato de espaço inferior e safe-area já passou; falta validação visual na tela Avaliações.
- Não foi feita alteração em dados, Supabase remoto, autenticação, permissões ou produção. A prévia interativa continua bloqueada até provar isolamento do backend.


## 94. Retomada e reconciliação do Bloco A — estado confirmado em 05/12/2026

### Estado do GitHub verificado nesta retomada
- A fonte atual de continuidade é esta branch de trabalho, não a cópia antiga da `main`. O arquivo foi lido integralmente até a seção 93.1 antes de continuar.
- PR #375 — `style(ui): consolidar superfícies dos cartões globais`: aberta, draft, branch `integration/ui-global-mainline-20261205-clean`, HEAD `93f27af59f0b5818f80cfe65f5c2f2ac9678d602`. Alterações existentes: token global de superfície dos cartões com degradê azul-violeta sem HEX local; cartões internos neutros e sem sombra; checker atualizado; datas da Rotina em pt-BR e preposição “de” em minúscula. Não repetir essas alterações.
- CI do HEAD da #375: `Prepare deployment distribution`, `Validate login and session restoration` e `Test Node.js compatibility` concluíram com sucesso. O build protegido e os checkers incluídos passaram. A PR permanece draft e sem merge.
- Preview técnico publicado para a #375: https://97be6416-super-tudo.josealissondos.workers.dev (commit `93f27af`). A URL é acessível, mas o cliente ainda usa a configuração Supabase do aplicativo; não realizar login, gravação, exclusão ou testes que alterem dados. A prévia de Worker não é isolamento de backend.
- PR #373 — avatares: aberta e draft, branch `integration/profile-avatars-mainline-20261205`, HEAD `5a55b0a6119f0584e899da69b515bd7b60dd0c22`. Os quatro workflows (build/distribuição, Node.js, login/sessão e validação RLS/Storage local) foram aprovados em SHA validado. A prévia publicada é https://891eefd3-super-tudo.josealissondos.workers.dev, mas também não deve ser usada para gravações no Supabase conectado. A migration de avatar permanece não aplicada remotamente.
- PR #374 foi encerrada/sucedida pela linha limpa #375; não continuar nela. PRs #369 e #372 continuam sem merge. PR #375 está 18 commits à frente e 1 atrás da main na comparação consultada; GitHub informa mergeable=true. Antes de qualquer merge, reconciliar o único commit mais novo da main e revalidar o diff; não mesclar automaticamente.
- A `main` não foi modificada nesta retomada. Nenhum merge, migration remota, alteração de dados/permissões, deploy de produção ou publicação funcional isolada foi executado.

### Próximos achados visuais — não tratados como concluídos
- Item 2 da revisão `docs/UI-REVIEW-2026-12-05.md`: conteúdo de Avaliações parcialmente escondido pela navegação inferior. A regra atual `.page-content` não reserva explicitamente altura do menu + safe-area; confirmar a geometria/contêiner de rolagem antes de alterar para não duplicar o espaço que já existe no body.
- Item 3: o FAB do Bloco de Notas pode encostar na ação “Mais” do cartão inferior. Seletores reais confirmados: `.nt-page`, `.nt-grid`, `.nt-card-actions` e `.nt-fab`; a página já possui padding inferior de 88px e o FAB usa bottom de 94px no mobile. A sugestão antiga `.notes-list` não existe. Medir a área reservada atual e ajustar o contêiner real, sem adicionar seletor inventado nem duplicar padding.
- Item 5: a versão do aplicativo é gerada por `regMenuVersion()` em trecho JavaScript ofuscado do `index.html`; há diagnóstico local somente leitura em Ajustes (`openAppDiagnostics()`). A mudança de local exige alteração delimitada do template ofuscado e checker específico; não substituir blocos grandes nem mexer em versão/cache do Service Worker.
- Item 6: o traço “—” aparece em contextos semanticamente diferentes. Não fazer substituição global. Localizar o select de equipamento e seu renderer; mudar somente a opção sem seleção para “Selecionar equipamento”, preservando valores reais e outros significados de “—”.
- Item 1 (seis itens na navegação inferior): a Opção A muda a navegação conhecida. Continua aguardando decisão explícita do usuário; não retirar Avaliações da barra nem movê-la para Gestão.

### Pesquisa oficial consultada nesta retomada
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — hierarquia, agrupamento, adaptação de layout e respeito a safe areas.
- Apple HIG — Scroll views: https://developer.apple.com/design/human-interface-guidelines/scroll-views — conteúdo rolável precisa ficar perceptível; evitar rolagem aninhada no mesmo eixo e rolar somente o necessário.
- Android Developers — Adapt layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout — breakpoints por largura, reflow e limites de largura; não esticar componentes.
- Android Developers — Layout basics: https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-basics — safe areas, barras do sistema e teclado não devem cobrir ações.
- MDN — Intl.DateTimeFormat: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat — formatação de datas dependente do locale; compatibilidade ampla.
- Princípios para esta rodada: ajustar o contêiner real, reservar espaço conforme a altura efetiva da navegação e safe-area, não duplicar padding, não mexer em rotas sem decisão e não alterar dados/regras de negócio em correção visual.

### Próxima execução
1. Concluir o Bloco A com correções pontuais dos itens 2, 3, 5 e 6 somente após localizar os renderers e os contêineres reais; para os itens que dependem do JavaScript ofuscado, criar testes de contrato e evitar regex ampla.
2. Rodar `npm run build:deploy` e todos os workflows aplicáveis no HEAD atualizado; manter a PR draft.
3. Fazer inspeção visual em Android/Chrome e desktop, claro/escuro, sem login ou gravação no backend conectado. O usuário ainda precisa confirmar a aparência real; CI verde não substitui validação visual.
4. Somente após o Bloco A validado, seguir para o Bloco B (Rotina) sem reimplementar o trabalho de datas já concluído.


## 95. Bloco A — reserva de espaço para navegação e FAB (05/12/2026)

### Alterações feitas na branch `integration/ui-global-mainline-20261205-clean`
- `index.html`: em larguras até 1023px, `.page-content` passa a reservar 90px + safe area no fim da rolagem, evitando que o último conteúdo de Avaliações e outras páginas fique sob a navegação inferior.
- `index.html`: o mural de Notas passa a reservar no mobile a área real do FAB (94px de bottom + 58px de altura + 16px de respiro) mais safe area; o último cartão pode ser rolado para fora da região de sobreposição.
- `index.html`: o FAB só usa bottom de 26px a partir de 1024px. Entre 720px e 1023px, a navegação inferior continua presente e o FAB conserva o posicionamento mobile.
- `scripts/check-ui-standards.mjs`: adicionadas asserções para o espaço seguro de `.page-content`, o scroll do mural e o breakpoint correto do FAB.
- `docs/UI-DESIGN-SYSTEM.md`: documentado o contrato de rolagem, navegação inferior, FAB e safe area.
- Nenhuma rota, ação, permissão, autenticação, sincronização, dado ou regra de negócio foi alterada.

### Validação pendente
- Esta alteração ainda precisa passar pelo CI completo da PR #375 no novo HEAD.
- Não foi feita inspeção visual real em Android/Chrome ou desktop nesta etapa; o padding é uma correção estrutural para permitir rolagem, não uma declaração de aprovação visual.
- Os itens 5 e 6 da revisão (versão solta em Gestão e placeholder do select) continuam pendentes de investigação delimitada no JavaScript ofuscado. Não foi feita substituição global de “—”.
- A decisão de navegação do item 1 continua aguardando o usuário.
- A prévia Cloudflare permanece inadequada para operações que gravem no Supabase conectado. Não fazer login nem mutações.

### Referências consultadas antes da alteração
- Apple HIG Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- Apple HIG Scroll Views: https://developer.apple.com/design/human-interface-guidelines/scroll-views
- Android Developers Adapt layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout
- Android Developers Layout basics: https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-basics
- Aplicação: preservar a rolagem natural, respeitar safe areas e não deixar controles fixos cobrirem conteúdo.


## 96. Bloco A — versão no diagnóstico e placeholder específico de equipamento (05/12/2026)

### Alterações realizadas na branch `integration/ui-global-mainline-20261205-clean`
- `index.html`: removida a versão solta dos menus de Registro/Gestão e de outros pontos que reutilizavam `regMenuVersion()`; a função não gera mais conteúdo.
- `index.html`: a tela de diagnóstico do aparelho em Ajustes agora mostra a versão instalada em uma linha própria, preservando a consulta somente leitura.
- `index.html`: somente o renderer do campo de equipamento passou a exibir “Selecionar equipamento” na opção vazia. Os demais selects e usos do traço “—” foram preservados.
- `index.html`: removida a regra CSS sem uso `.reg-menu-version`.
- `scripts/check-ui-standards.mjs`: adicionadas verificações para garantir que a versão apareça no diagnóstico e que somente o select de equipamento use o novo placeholder.
- `docs/UI-DESIGN-SYSTEM.md`: documentada a posição da versão e a regra de não substituir globalmente estados “—”.
- Não houve mudança em dados, versão do pacote, cache do Service Worker, rotas, autenticação, permissões, sincronização ou Supabase.

### Validação
- O commit anterior `30e01d9373694db0ef0015b7f93f6a79e33705cd` passou os três workflows: build/distribuição, Node.js e login/restauração de sessão.
- As alterações desta seção ainda precisam passar pelo CI no novo HEAD; não declarar concluídas até a execução final.
- A prévia do commit anterior não foi atualizada nesta consulta; não apresentar URL antiga como prévia do novo código.
- Nenhuma migration remota, gravação de dados, merge ou publicação em produção.


## 97. Verificação de escaping do placeholder (05/12/2026)

- Na revisão estática do novo renderer, foi identificado e corrigido antes da validação um escape duplicado no literal HTML da opção vazia do select de equipamento. O código final usa um único escape hexadecimal por atributo, preservando a construção de string JavaScript e gerando o markup correto.
- O checker foi reforçado para exigir o literal exato do placeholder, e não apenas a presença do texto “Selecionar equipamento”.
- Aguardando CI do HEAD final; não considerar o item validado até todos os workflows concluírem com sucesso.


## 98. Ajuste do checker após o primeiro CI do placeholder (05/12/2026)

- O primeiro CI do commit `a0b788c20d7d1bb86c5cd483c36697f218467c73` falhou no checker de UI, não por erro de sintaxe do app: o teste estava verificando a ausência do traço “—” no renderer inteiro `fld()`, que também contém outros selects onde o traço deve continuar.
- A implementação do select de equipamento foi preservada. O checker foi corrigido para recortar somente o ramo `'e'===_0x15a629['t']` até o próximo ramo `'a'===...`, verificando o placeholder exato e o escopo correto.
- Aguardar nova execução completa de build, Node.js 22/24 e login-contract. Não considerar o Bloco A validado até todos concluírem.


## 99. Reconciliação do CI, preview isolado e origem do deploy de produção — 05/12/2026

### Estado do código e PR #375
- HEAD validado: `dce73ea85f08cc98a80b157dc77790938c14ead0` (`test(ui): limitar placeholder ao select de equipamento`).
- Todos os checks do SHA concluíram com sucesso: Workers Builds, build/distribuição protegida, Node.js 22, Node.js 24 e login/restauração de sessão.
- PR #375 continua aberta em draft; mergeable=true. A comparação atual mostra 23 commits à frente e 2 atrás de `main`.
- Os dois commits novos de `main` são documentais: `05714a0` (achados de infraestrutura) e `5d6339f` (seção de animações da revisão). Não houve rebase/merge automático. Reconciliar antes de finalizar a PR, preservando a revisão e o histórico.
- A falha anterior do checker foi corrigida: o teste do placeholder agora inspeciona somente o ramo do select de equipamento; os demais usos de “—” continuam intactos.

### Preview do HEAD atual confirmado via Cloudflare
- Configuração de Workers Builds lida: branch de produção = `main`; produção usa `npm run build:deploy` + `npx wrangler deploy`; previews estão habilitados e usam `npx wrangler preview`.
- Preview da branch `integration/ui-global-mainline-20261205-clean`: ID `4bdd5ea4b6524bd1b0cdd50b87caee05`.
- Deploy mais recente da prévia: `dcc35170-2915-4475-a0fc-5f30156997fb`, anotação/tag `dce73ea`, número 4.
- URL confirmada pela API de Previews: https://integration-ui-global-mainline-20261205-clean-super-tudo.josealissondos.workers.dev
- A prévia é um Worker Preview separado da produção. Porém `wrangler.jsonc` tem `"previews": {}` e o cliente da aplicação pode continuar apontando para o mesmo projeto Supabase configurado no código. Não fazer login, gravações, exclusões, testes de rotina ou qualquer mutação até comprovar isolamento do backend.
- A primeira tentativa de captura visual via Cloudflare Browser Rendering foi limitada por rate limit HTTP 429; depois a captura funcionou em 412×915 (mobile) e 1440×900 (desktop). A inspeção ficou restrita à tela de login, sem autenticar; requisições ao domínio Supabase foram bloqueadas no navegador de inspeção.

### Origem do último deploy oficial — investigação concluída
- O Worker oficial `super-tudo` tem como branch de produção `main`, `auto_build_enabled=true` e `path_includes=["*"]`. Portanto, commits documentais em `main` também disparam build e deploy de produção.
- O deploy ativo nº 1117 (100% do tráfego), criado em `2026-12-05T16:34:50Z`, corresponde ao build Cloudflare de `main` no commit `5d6339f33b5cc016bca8bcc6a25518f15151616b`, mensagem “docs: adicionar seção de animações (Parte 5) — o que já existe e o que dá pra somar sem pesar”.
- O commit `5d6339f` altera somente `docs/UI-REVIEW-2026-12-05.md`; o deploy foi provocado pela integração automática de produção, não pela branch da PR #375. O commit anterior `05714a0` também é apenas documental e igualmente disparou build de produção.
- Nenhuma ação desta sessão publicou diretamente no Worker oficial, executou rollback ou alterou configurações do Cloudflare. Não fazer rollback: o build oficial foi originado de commit documental na branch `main`, e não há evidência de regressão funcional neste deploy.
- O comportamento de produção em commits documentais deve ser revisto em uma etapa separada: avaliar filtros de caminhos no Workers Builds para evitar deploy desnecessário, sem alterar a configuração ativa nesta rodada.

### Limites e próximo passo
- Não houve merge da PR, alteração de produção por esta sessão, migration remota ou gravação no Supabase.
- O próximo passo é concluir a inspeção visual da prévia em celular e desktop, tema claro/escuro, sem autenticar ou alterar dados. Depois disso, seguir para o próximo bloco funcional da Rotina.
- Referências oficiais consultadas:
  - Cloudflare Workers Previews: https://developers.cloudflare.com/workers/previews/ — preview por branch, URL própria e isolamento de ambiente.
  - Cloudflare Builds: https://developers.cloudflare.com/workers/ci-cd/builds/ — build de produção versus preview e como obter a URL.
  - Cloudflare Build branches: https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/ — branch de produção e ativação de previews.
  - Apple HIG Layout: https://developer.apple.com/design/human-interface-guidelines/layout — adaptação de layout e hierarquia.
  - Apple HIG Scroll Views: https://developer.apple.com/design/human-interface-guidelines/scroll-views — rolagem e áreas de conteúdo.
  - Android Adapt layouts: https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout — adaptação por largura.


## 100. Bloco B1 — cabeçalhos HTTP de segurança no Worker Assets (05/12/2026)

### Alterações implementadas na branch `integration/ui-global-mainline-20261205-clean`
- Criado `_headers` com quatro políticas conservadoras para todas as rotas de assets: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` e `Permissions-Policy: camera=(self), microphone=(), geolocation=()`.
- A câmera permanece permitida para a própria origem para não bloquear o fluxo de foto de perfil/captura; microfone e geolocalização ficam desativados porque não foi identificado uso no app.
- CSP não foi adicionada: os scripts inline e o CDN do Supabase exigem um plano testado de nonce/hash antes de aplicar uma política restritiva.
- `scripts/build-protected.mjs`: `_headers` incluído na lista explícita de arquivos de runtime copiados para `dist`.
- `scripts/check-security-headers.mjs`: criado checker dedicado para os valores dos cabeçalhos, a permissão de câmera same-origin, a ausência de CSP prematura e a integração no build.
- `package.json`: adicionado `check:security-headers` ao comando `build:deploy`.
- `.github/workflows/build-protected.yml`: CI executa o checker, confirma `dist/_headers` e exige 12 arquivos na distribuição (antes eram 11).
- `docs/UI-REVIEW-2026-12-05.md`: item 18 atualizado com o resultado da implementação e suas ressalvas.
- Nenhuma alteração em Supabase, autenticação, permissões, dados, rotas, versão do app ou produção.

### Validação concluída
- CI do commit `0a8b7da` aprovado: build/distribuição, Node 22/24, npm audit, Windows dependency check, login-contract, Test patched dependency tree e Workers Builds.
- Resposta da raiz da prévia retornou HTTP 200 com os quatro cabeçalhos: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` e `Permissions-Policy: camera=(self), microphone=(), geolocation=()`.
- A validação confirmou a aplicação dos cabeçalhos em resposta servida como static asset. Respostas geradas diretamente por código Worker exigiriam cabeçalhos no próprio `Response`.
- Nenhum login foi realizado e nenhuma requisição Supabase foi permitida na inspeção; o isolamento do backend continua sem comprovação.

### Referências oficiais consultadas antes da alteração
- Cloudflare Workers Static Assets — Headers: https://developers.cloudflare.com/workers/static-assets/headers/ — sintaxe e escopo do arquivo `_headers`, inclusive a ressalva de respostas geradas por Worker.
- MDN — HTTP Headers: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers — finalidade e semântica dos cabeçalhos de resposta.
- MDN — X-Frame-Options: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options — prevenção de clickjacking por bloqueio de framing.
- Cloudflare Workers Previews: https://developers.cloudflare.com/workers/previews/ — manter a validação de branch em preview separado da produção.



## 102. Correção dos checks de distribuição e dependência vulnerável (05/12/2026)

- O CI do merge commit `7717e8c` apontou dois problemas concretos que estavam fora do checker novo: o workflow `.github/workflows/node-compatibility.yml` ainda exigia 11 arquivos, enquanto a distribuição passou corretamente a conter 12 com `dist/_headers`; o workflow de remediação de dependências falhava porque o override fixava `minimatch@11.0.8`, dentro da faixa vulnerável `11.0.6–11.0.9`.
- Atualizado o teste de distribuição de Node 22/24 para exigir `dist/_headers` e 12 arquivos.
- Atualizado o override e a entrada correspondente do lockfile para `minimatch@11.0.10`, mantendo as mesmas dependências e metadados de licença/engine. A correção é apenas de dependência de desenvolvimento usada no toolchain; não altera arquivos servidos pelo app.
- Referências de versão: GitHub Advisory `GHSA-3924-r96c-gp9w` e metadados públicos do pacote minimatch 11.0.10. O fix informado para o intervalo afetado é 11.0.10.
- Nova execução concluída com sucesso: Node 22/24, npm audit e Test patched dependency tree passaram. A versão fixada no lockfile é minimatch 11.0.10.


## 103. Validação final do Bloco B1 e sincronização do preview — 05/12/2026

### CI e Git
- HEAD: `0a8b7da472de22f9ee954577642919ef828bd8f1` (`ci: alinhar distribuição e corrigir minimatch`).
- PR #375: aberta em draft, `mergeable=true`, `mergeable_state=clean`; comparação com `main`: 27 commits à frente, 0 atrás.
- Todos os checks passaram: Workers Builds, build/distribuição, Node.js 22, Node.js 24, Windows dependency/command-spawn, npm dependency audit, login-contract e Test patched dependency tree.
- `package.json` e `package-lock.json` fixam `minimatch@11.0.10`; o advisory afetava 11.0.6–11.0.9. O workflow Node verifica 12 arquivos e `dist/_headers`.
- Os quatro commits documentais recebidos da `main` foram reconciliados por merge commit; a PR deixou de estar `dirty` e está sem commits atrás.

### Cloudflare Preview corrigido e validado
- Configuração somente da prévia desta branch: `build_command=npm run build:deploy`; `deploy_command=npx wrangler preview`; `auto_build=true`. A configuração de produção permanece sem alterações.
- Preview ID: `4bdd5ea4b6524bd1b0cdd50b87caee05`; deployment mais recente nº 9, commit `0a8b7da`, deployment ID `82beef85-f6c7-4f85-b51e-00e9d7f92b9a`.
- URL estável da branch: https://integration-ui-global-mainline-20261205-clean-super-tudo.josealissondos.workers.dev
- URL imutável do último deployment: https://82beef85-super-tudo.josealissondos.workers.dev
- Causa da prévia desatualizada resolvida: antes o build command da prévia estava vazio e ela usava o `dist/` versionado. Agora a prévia executa o build protegido, que copia `_headers` para `dist/` antes de `wrangler preview`.
- Resposta da raiz verificada com HTTP 200 e os quatro cabeçalhos de segurança esperados.
- Capturas visuais realizadas em mobile (412×915) e desktop (1440×900). Só a tela de login foi observada; sem autenticação, sem escrita e com chamadas Supabase bloqueadas durante a inspeção.

### Limites e próximo passo
- Nenhuma alteração na branch `main`, nenhum deploy de produção iniciado por esta sessão, nenhum rollback e nenhuma migration/gravação no Supabase.
- O preview usa Worker separado, mas o backend Supabase pode continuar sendo o mesmo endpoint configurado no cliente; não autenticar nem executar ações de escrita até comprovar isolamento.
- Próximo bloco: seguir para animações leves com os tokens existentes e respeitar `prefers-reduced-motion`, após validação visual do usuário da prévia atual. O quadrado rosa vazio no cabeçalho do login foi observado e permanece sem alteração até confirmar sua função.
- Referências: Cloudflare Workers Static Assets Headers https://developers.cloudflare.com/workers/static-assets/headers/ ; Cloudflare Workers Previews https://developers.cloudflare.com/workers/previews/ ; Cloudflare Builds https://developers.cloudflare.com/workers/ci-cd/builds/ ; GitHub Advisory GHSA-3924-r96c-gp9w https://github.com/advisories/GHSA-3924-r96c-gp9w ; MDN X-Frame-Options https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options.


## 104. Bloco B2 — impedir replay de animações em sincronizações de fundo (05/12/2026)

### Diagnóstico confirmado no código
- `R0()` recria `#app.innerHTML` mesmo quando a chave da tela `V.sg` não muda.
- O observador global de DOM chamava `cards(root)`, `lines(root)` e `countUp()` em toda mutação; por isso, cards, gráficos e números podiam repetir animações durante sincronizações sem navegação.
- O observador de transição comparava somente a identidade do primeiro nó DOM. Como o nó é recriado em atualizações da mesma tela, podia adicionar `st-screen-transition` sem mudança real de rota. Isso é incompatível com a exigência de não piscar a tela durante sync.

### Alterações implementadas na branch
- `index.html`: adicionado `routeKey()` baseado em `V.sg` e `applyEntryMotion()`, que executa animações de entrada somente uma vez por chave de tela.
- `index.html`: `scan()` continua atualizando checklists e controles, mas não repete cards, linhas de gráfico ou contador em mutações da mesma tela.
- `index.html`: o observador de transição compara a chave da tela, não a identidade do nó DOM; sincronização sem mudança de tela não aciona `st-screen-transition`.
- `index.html`: contador do Painel reduzido de 680ms para 420ms; preserva easing, pt-BR e `prefers-reduced-motion`.
- `routine.js`: pop do checkbox passa a usar `var(--st-motion-base,180ms)`; onda de conclusão, onda de desmarque e risco de 2s preservados.
- `scripts/check-ui-standards.mjs`: novas asserções verificam a chave de tela, duração do contador e ausência de animações de entrada dentro do scan de mutações.
- `scripts/check-routine.mjs`: nova asserção garante que o pop use o token global e não volte a uma duração fixa.
- `docs/UI-REVIEW-2026-12-05.md`: registrada a auditoria dos itens 21–25 e a correção de replay.

### Validação concluída no commit `45a0050`
- CI completo aprovado: Node 22/24, build, Windows, npm audit, Test patched dependency tree, login-contract e Workers Builds.
- O build protegido passou pelo checker de UI, checker de Rotina e checker de cabeçalhos; a distribuição foi preparada com 12 arquivos.
- Workers Preview deployment nº 11 foi criado para o commit `45a0050`; a URL estável da branch permanece disponível abaixo na seção 106.
- A inspeção visual cobre somente a tela de login em mobile e desktop, sem autenticação. A validação visual funcional de Painel, Desempenho e Rotina permanece pendente; a correção está validada por CI e por inspeção estática, não por uso autenticado.
- Nenhum login, gravação ou mutação Supabase foi executado.

### Referências consultadas
- Apple HIG Motion: https://developer.apple.com/design/human-interface-guidelines/motion — movimento como feedback e orientação, sem distrair.
- Android Developers — Motion: https://developer.android.com/develop/ui/views/animations — animações de transição e propriedades.
- MDN MutationObserver: https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver — observação de alterações do DOM; separar mutação de conteúdo de mudança real de navegação.
- MDN prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — respeitar preferências de movimento reduzido.


## 105. Ajuste do teste do contador no Bloco B2 (05/12/2026)

- O primeiro CI do commit `1206826` falhou no novo teste estático de UI em todas as matrizes Node e no login-contract porque a asserção procurava `(now-start)/420` dentro do bloco `routeKey/applyEntryMotion`, enquanto a função `countUp()` fica imediatamente antes dele.
- O código de animação não falhou em sintaxe; a checagem de segurança HTTP passou. Corrigido o teste para verificar a duração de 420ms na função `countUp()` no HTML completo e manter as demais asserções de escopo por rota.
- O erro foi do teste que acabamos de adicionar, não um motivo para reverter a proteção contra replay. Após corrigir o escopo da asserção, o commit `45a0050` passou em todos os oito checks, inclusive `check:ui` e `check:routine`.


## 106. Bloco B2 validado por CI e preview — 05/12/2026

- HEAD de código: `45a005097486e30575893a8c7152d7bd6d5fc9cd` (`test(motion): corrigir escopo da asserção de count-up`).
- Todos os oito checks passaram: Workers Builds, build, Node.js 22, Node.js 24, Windows dependency/command-spawn, Test patched dependency tree, login-contract e npm dependency audit.
- Log do build confirma `Super Tudo UI standards check passed`, `check:routine` aprovado e `Read 12 files from the assets directory`.
- Workers Preview deployment nº 11: `c0d71143-63a9-42b6-a61c-4fa016179c44`, tag `45a0050`, URL imutável https://c0d71143-super-tudo.josealissondos.workers.dev.
- URL estável da branch: https://integration-ui-global-mainline-20261205-clean-super-tudo.josealissondos.workers.dev.
- A raiz do preview respondeu HTTP 200 e confirmou os quatro cabeçalhos de segurança. Build da prévia executou `npm run build:deploy` e `npx wrangler preview`, sem publicar na produção.
- PR #375 continua draft, `mergeable=true`, `mergeable_state=clean`; branch 27 commits à frente e 0 atrás de `main`.
- A correção de movimento impede replays em atualizações de mesma tela. A parte autenticada ainda precisa de validação visual pelo usuário; nenhuma sessão foi aberta por esta inspeção.
- Próximo passo: validar o preview com o usuário e, depois, avançar para o próximo bloco pendente da revisão, sem duplicar as animações já existentes.


## 107. Retomada — validação visual segura das prévias e auditoria dos próximos achados (05/12/2026)

### Estado confirmado no GitHub
- PR #373 (avatares), commit de preview 5a55b0a6119f0584e899da69b515bd7b60dd0c22: workflows de build/distribuição, login/restauração, compatibilidade Node e validação isolada da migration/Storage concluíram com sucesso. Run de avatar: 47537506972; build: 47537506991; login: 47537507057; Node: 47537506980.
- PR #375 (cartões/identidade visual), commit de preview 93f27af59f0b5818f80cfe65f5c2f2ac9678d602: build/distribuição, login/restauração e compatibilidade Node concluíram com sucesso. Runs: 47539610047, 47539610056, 47539610072.
- Ambas continuam abertas em draft. Nenhum merge, deploy oficial, login, gravação ou alteração no Supabase foi executado nesta etapa.

### Inspeção visual somente leitura
- Captura da prévia #375 em viewport mobile 412×915 confirmou que a rota pública carrega a tela de login, sem autenticar. O cabeçalho, marca, cartão de login e campos renderizaram; esta captura não valida cartões internos, Avaliações, Notas, Gestão ou Rotina.
- A tentativa seguinte de captura foi limitada por HTTP 429 do Browser Rendering, que solicitou aguardar 10 segundos. Não repetir chamadas em sequência; retomar com intervalo adequado.
- Verificação read-only do endpoint no index.html e da lista de projetos conectados do Supabase confirmou que o cliente aponta para https://xsvcjfsgkropzdfcehsh.supabase.co, projeto ativo super-tudo-teste (ref xsvcjfsgkropzdfcehsh). Portanto as prévias não apontam para produção. Atenção: os Workers são separados, mas todas as branches compartilham o mesmo backend de teste; alterações feitas em uma prévia aparecem no mesmo projeto de teste. Nenhuma ação autenticada foi executada nesta etapa.

### Auditoria estática dos achados 2, 3, 5 e 6 da revisão visual
- Achado 2 (conteúdo atrás da navegação): o CSS atual contém .page-content{min-width:0} e, em mobile, padding-bottom:calc(90px + env(safe-area-inset-bottom,0px)). A barra inferior usa botões de 58px, padding vertical de 7px e offset inferior de 8px. A regra já reserva espaço, mas a reclamação específica da tela Avaliações ainda precisa ser reproduzida em sessão de teste; não aumentar padding global sem confirmar qual contêiner realmente rola.
- Achado 3 (FAB sobre ações das Notas): os seletores reais são .nt-page, .nt-grid, .nt-card-actions e .nt-fab (não .notes-list/.notes-fab). A página já tem padding inferior de 168px mais safe-area; o FAB usa bottom de 94px em mobile e 26px em desktop. Não aplicar override antes de reproduzir a sobreposição no final da lista e confirmar o menu/ação que colide.
- Achado 5 (versão solta em Gestão): a busca estática confirmou que a versão também aparece legitimamente no diagnóstico de Ajustes e no histórico de atualizações. A ocorrência reportada em Gestão não foi localizada por texto literal nesta leitura; confirmar o renderer/DOM exato antes de mover/remover qualquer rótulo.
- Achado 6 (uso ambíguo de “—”): o select de equipamento já contém o placeholder textual “Selecionar equipamento” no código desta branch. Não remover outros travessões sem classificar cada contexto (sem avaliação, dado indisponível, valor ausente).

### Decisão técnica desta retomada
- Nenhum código funcional foi alterado: os achados dependem de reprodução visual autenticada e a inspeção disponível foi apenas da tela pública de login.
- Próximo passo seguro: obter uma prévia com backend comprovadamente isolado ou usar capturas fornecidas pelo usuário das telas autenticadas; então corrigir em um bloco único apenas os itens 2/3/5 que forem reproduzidos. O item 6 requer apenas conferência final do placeholder já corrigido.
- Não alterar a navegação inferior (achado 1) sem decisão expressa do usuário.

### Referências consultadas antes de qualquer alteração
- Apple HIG Tab bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars — manter hierarquia de navegação clara e evitar excesso/overflow de abas.
- Apple HIG Scroll views: https://developer.apple.com/design/human-interface-guidelines/scroll-views — áreas de rolagem claras e controles flutuantes sem prejudicar legibilidade.
- Apple HIG Layout: https://developer.apple.com/design/human-interface-guidelines/layout — respeitar safe areas e evitar que controles/conteúdo sejam encobertos.
- Android edge-to-edge: https://developer.android.com/develop/ui/views/layout/edge-to-edge — usar insets para afastar elementos interativos das barras do sistema.
- Android FAB: https://developer.android.com/develop/ui/views/components/floating-action-button — FAB como ação primária e posicionamento com margem adequada.
- Cloudflare Browser Rendering screenshot: https://developers.cloudflare.com/browser-run/quick-actions/screenshot-endpoint/ — captura de página renderizada para inspeção visual sem autenticação.

### Segurança
- Nenhuma alteração em main, Supabase remoto, autenticação, permissões, dados, migration, versão ou cache.
- Nenhum deploy de produção, merge, rollback ou ação de escrita em preview.


### Reconciliação pendente da linha de avatares
- A branch integration/profile-avatars-mainline-20261205 está 36 commits à frente e 8 atrás da main. A comparação do merge-base até a main confirmou que os oito commits posteriores alteram somente dois arquivos: docs/UI-REVIEW-2026-12-05.md (adicionado, 223 linhas) e scripts/check-launch-consistency.mjs (adicionado, 64 linhas). Ambos não existem ainda na branch de avatares; package.json da main não chama esse checker no build:deploy, portanto ele é uma verificação manual/documental neste momento.
- Não houve conflito funcional identificado nessa diferença, mas não criar merge commit artificial nem forçar atualização de referência. Antes de integrar a PR #373, preservar os dois arquivos da main e confirmar a comparação final/estado mergeable.


## 108. Retomada — estado real das PRs e captura da prévia atualizada (05/12/2026)

### Estado do repositório confirmado nesta retomada
- PR #375 permanece draft. O comentário mais recente do Cloudflare aponta commit `5095f9c6d694d5dd413b875904dd3f7e17c7b180` e preview `https://f20ef655-super-tudo.josealissondos.workers.dev`.
- Os seis workflows do commit 5095f9c estão concluídos com sucesso: distribuição/build protegido, login/restauração, Node.js, auditoria de dependências, remediação e Windows. Runs: 47545317433, 47545317395, 47545317485, 47545317388, 47545317475, 47545317460.
- PR #373 permanece draft e tem preview `https://891eefd3-super-tudo.josealissondos.workers.dev`. Sua linha de avatares ainda está 36 commits à frente e 8 atrás da main no comparativo consultado; não fazer merge sem reconciliação dos dois arquivos adicionados posteriormente na main.
- PR #369 permanece draft e é a linha com maior histórico de correções funcionais recentes: inclui correções de Equipamentos/temperaturas (versões 3.75.63/3.75.64) e Conferências/importações, além do trabalho anterior de identidade visual e Notas. Seus comentários confirmam seis workflows verdes no HEAD funcional/documental mencionado, preview próprio e produção ignorada.
- A comparação de #375 contra main aponta 34 commits à frente, zero atrás e 15 arquivos no diff; a lista inclui mudanças de workflow, documentação, index.html, routine.js e checkers. A branch de #375 declara APP_VERSION 3.75.36, enquanto os comentários recentes de #369 registram 3.75.64. Isso exige reconciliar a linha funcional de #369 antes de qualquer publicação conjunta; não mesclar #375 por cima de main isoladamente e perder correções posteriores.
- A PR #369 tem preview próprio declarado em comentário: `https://super-tudo-pr369.josealissondos.workers.dev`. É mais apropriado para futura conferência do bloco combinado, mas a separação do Worker não comprova isolamento do projeto Supabase.

### Captura visual feita agora — preview #375
- Captura sem autenticação em viewport 412×915 carregou a tela pública de login (marca, empresa, usuário, senha e botão Entrar).
- A captura não permite validar cartões internos, Rotina, Avaliações, Gestão ou Notas. Não foi feito login nem submetido formulário.
- A marca/cabeçalho exibem o símbolo vermelho já existente na tela de login; não concluir a partir desta captura que o restante da identidade visual foi aplicado ou aprovado. A preferência do usuário de não aceitar uma mudança que apenas acrescente vermelho permanece critério de revisão.
- Uma captura anterior recebeu HTTP 429 do Browser Rendering; a tentativa posterior foi bem-sucedida. Evitar rajadas de capturas.

### Ordem segura revisada
1. Tratar #369 como base funcional prioritária, pois contém correções recentes que não aparecem na linha de versão 3.75.36 da #375.
2. Comparar o HEAD atual de #369 com #375 por arquivos e contratos antes de combinar. Preservar as correções funcionais de #369 e portar somente o delta visual ainda ausente, evitando restaurar arquivos antigos.
3. Reconciliar #373 (avatares) com a mesma base atualizada e manter fallback por iniciais até migration/schema estarem disponíveis; não aplicar migration remota.
4. Fazer validação manual autenticada somente quando houver ambiente Supabase de teste comprovadamente isolado; caso contrário, solicitar capturas das telas internas sem dados sensíveis.
5. Não alterar menu de seis itens, não aprovar visual por CI, não publicar em produção e não atualizar versão/cache sem mudança real validada.

### Referências consultadas nesta retomada
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — hierarquia e adaptação a espaço disponível.
- Apple HIG — Image Views: https://developer.apple.com/design/human-interface-guidelines/image-views — dimensões e tratamento coerentes de imagens.
- Cloudflare Workers — Git integration previews: https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/ — preview por PR separado da publicação de produção.
- Supabase Storage — Access control: https://supabase.com/docs/guides/storage/security/access-control — bucket privado depende de autorização/RLS; URL de preview não prova isolamento de dados.

### Alterações desta etapa
- Somente este registro documental foi acrescentado nesta branch.
- Nenhuma alteração de código, migration, dado, permissão, sessão, preview autenticado, merge ou deploy de produção.


## 109. Auditoria cruzada das solicitações recuperadas de conversas — 05/12/2026

### Escopo e método
- Pedido do usuário: revisar as modificações solicitadas em todas as conversas, não confiar apenas no checkpoint existente.
- Fontes confrontadas: memória recuperada de conversas anteriores; checkpoint da raiz em `main` (commit `e19ca0c645aa88528c426834565997f6a1c40c85`, 1.047 linhas, termina na seção 67); checkpoint da branch atual (inclui seções 107 e 108); issues abertas do GitHub; histórico de commits e branches.
- Limite honesto: o histórico de conversas recuperável não equivale a uma exportação integral de todos os chats. Esta é a consolidação máxima das conversas recuperadas e das evidências do repositório nesta sessão. Não classificar ausência de registro como solicitação inexistente.
- Divergência documental importante: o checkpoint atualizado está na branch `integration/ui-global-mainline-20261205-clean`, mas o arquivo da raiz em `main` permanece no estado antigo da seção 67. A main não foi alterada. Antes de encerrar futuras integrações, consolidar o histórico sem perder o registro nem manter dois arquivos concorrentes.

### Inventário consolidado — produto e interface

#### A. Identidade visual, cartões e navegação
- **Solicitado:** identidade visual coesa em todo o aplicativo; linguagem limpa, moderna e consistente, sem remendos; referências azul/violeta e superfícies escuras/clara bem equilibradas; vermelho da marca com moderação; tipografia, ícones, campos, botões, cartões, filtros, espaçamento e estados padronizados.
- **Preferências que continuam obrigatórias:** o usuário rejeitou uma atualização que praticamente só acrescentou vermelho; não mudar o nome Super Tudo; não aceitar redesign apenas por trocar cor; preservar elementos funcionais e conteúdo/emoji do usuário; mudanças visuais precisam de preview e aprovação.
- **Já existe na branch #369/histórico:** tokens globais e contratos de cartão; regras de cartões aninhados; refinamentos de Home e seções operacionais; raios centralizados; cabeçalho compartilhado; perfil em Ajustes; refinamentos em menus, Gestão, Avaliações, Notas e Rotina; testes de dashboard/UI. Há correções CSS específicas já registradas nas seções 11–36.
- **Pendente/sem aceite:** comparação visual real da Home e de todos os módulos, em Android/Chrome e desktop, temas claro/escuro e larguras estreitas; validação de que os primeiros cartões não estão grandes demais; aprovação do usuário. CI verde não é aprovação visual.
- **Navegação:** manter a barra inferior de seis itens; repetir toque no item deve voltar ao início do módulo e limpar pilha interna; não mudar quantidade/ordem sem solicitação; Avaliação foi renomeada para Avaliações; revisar rótulo Desempenho para caber; remover Configuração duplicada; manter marca/sincronização/notificações no topo e dados da conta no perfil de Ajustes. Confirmar tudo visualmente na prévia.

#### B. Home e cartões
- **Solicitado:** revisar todos os cartões, não só os primeiros; cartões iniciais pareceram grandes; melhorar composição da Home, resumo/progresso, Alertas e cartões dos módulos; manter conteúdo, gráficos, CTA, hierarquia e legibilidade.
- **Já existe:** redesign estrutural da Home, widgets responsivos, seções operacionais, progresso/alertas, testes de dashboard, tokens globais e correções de raio. Auditorias estáticas dos módulos não justificaram compactação generalizada.
- **Pendente:** comparação real de antes/depois, especialmente primeiros cartões, Alertas e Progresso diário, mais capturas das telas internas. Não reduzir todos os cartões por igual sem evidência.

#### C. Bloco de Notas
- **Solicitado:** mural mais compacto; cartões/linhas com título, prévia e metadados; ações mais claras; filtros discretos; editor refinado; toolbar sem ocupar espaço; campo de título visualmente correto; preservar busca, filtro, ordenação, fixar, arquivar, lixeira, compartilhar, salvar e permissões.
- **Já existe:** parte do mural compacto, ações rotuladas, título/prévia/metadados, toolbar simplificada, limpeza de CSS e testes de contrato/runtime; fallback e rascunhos offline via IndexedDB no histórico da main/branch.
- **Pendente:** teste manual Android/Chrome de abrir, editar, salvar, voltar e reabrir; teclado; scroll; safe area; FAB no fim da lista; temas e larguras estreitas; falha de primeira carga; modo offline, fechar/reabrir, retorno da rede e sincronização entre dispositivos. Issues abertas #358 e #184.

#### D. Avaliações e Desempenho
- **Solicitado:** Avaliações no padrão visual global, cartões compactos sem prejudicar pergunta/resposta; resumo de equipe; navegação e identificação de pessoas; rótulo Avaliações.
- **Já existe:** parte do resumo de equipe usa tokens compartilhados; cartões de pergunta e áreas de toque foram auditados; pontos de identidade de pessoas foram mapeados para avatares.
- **Pendente:** validar fluxo e aparência em preview com conteúdo real de teste, estados vazios/erro, listas e seleção de funcionários; conferir rótulos/ícones e os avatares depois de liberar schema. Não reduzir alvos de toque para compactar.

#### E. Gestão, Estoque, Equipamentos e Conferências
- **Solicitado:** Gestão precisa oferecer acesso claro ao Estoque/histórico de itens; históricos de vencidos e avariados continuam em Gestão; Equipamentos e conferências precisam de fluxos confiáveis; corrigir limites e formulários.
- **Já existe na linha de trabalho #369:** validação de temperatura tolerável maior que ideal; novos lançamentos exigem equipamento existente e valor numérico finito; correções de CSV, rollback de persistência, tombstones/exclusões, gravação em lote com notificações após persistência e vínculos a pedidos de compra; testes automatizados e CI registrados.
- **Pendente:** testes manuais de arquivos XLSX/XLS/CSV reais no Android/Chrome; reproduzir e validar formulários/estados vazios/erro; confirmar se Estoque/histórico está implementado e acessível na branch consolidada. Estoque não aparece como issue aberta identificada; manter como requisito recuperado das conversas, sem presumir concluído.
- **Atenção:** não desfazer correções recentes de Equipamentos/Conferências ao portar identidade visual. A linha #369 contém versão 3.75.64 nos registros anteriores; #375 estava em 3.75.36 no snapshot consultado. Nunca copiar versão isoladamente.

#### F. Rotina — regras funcionais que devem ser preservadas
- **Modelo de uso:** checklists/modelos são atribuídos no cadastro do funcionário como chips/linhas removíveis; a pessoa vê atividades individuais, nome e horário, não o modelo inteiro. O detalhe abre em painel inferior com instruções, foto obrigatória e prazo/horário limite.
- **Hierarquia:** líderes/encarregados podem marcar subordinados conforme vínculo e permissão; níveis superiores acompanham progresso; Master/Admin acompanham todos e não recebem rotina própria por padrão. Preservar a regra de que certos funcionários não marcam a própria atividade quando ela exige validação do líder.
- **Visão de gestão:** Master/Admin com painéis compactos por pessoa, nome + concluídas/total, uma pessoa expandida por vez; lista clara e detalhe confortável.
- **Setores:** qualquer pessoa pode ter múltiplos setores principais e subsetores; filhos somam no pai sem duplicar. Tri-state pai/filho (marcado, desmarcado, indeterminado) na seleção do cadastro.
- **Editor:** acordeão na mesma folha, só um aberto; salvar avança para o próximo; manter scroll ao copiar itens; seletor de horário com botão Salvar visível e revisar default 08:00.
- **Calendário:** semana compacta domingo–sábado, pontos de status, Hoje e Nova atividade, folha inferior e ponto de expansão próximo de 92%. Foi aceito explicitamente deixar integração do calendário para depois; não antecipar se não for prioridade.
- **Sincronização/UX:** progresso em tempo real, sem reload/piscar a tela; feedback discreto; não perder alterações; atribuições removidas não podem reaparecer; filas de um usuário não podem contaminar outro.
- **Bugs históricos a verificar, não presumir ativos:** 22 atividades exibidas quando deveriam ser 16; erros de permissão 15/16/48; `routineModels`, `legacy-assigned-checklist`, `forbidden`, `ck|pad`; Master e funcionário usando o mesmo aparelho; alterações pendentes e atribuições que retornam após refresh/login.
- **Já existe:** mudanças de reconciliação de atribuições, regras de janela temporal e vínculo, encerramento de origem person-profile ao remover checklist, testes de cliente/UI e sincronização, validação de troca de identidade/fila. Migrations e contratos estão versionados em branches; parte da lógica é estática/testada.
- **Pendente crítico:** confirmar resposta real de `sync_push` e RLS com contas de teste, atribuição/remoção/login/refresh por perfil, duas abas, offline/online, reconexão Android/Chrome, atualização entre dispositivos e totais hierárquicos. A issue #370 continua aberta; CI não substitui estes testes. Não ampliar permissões nem aplicar migrations remotas para contornar.

#### G. Sincronização, persistência e login
- **Solicitado:** eliminar flashes/reconstruções de tela durante sincronização periódica, sobretudo ao editar formulários/Pedidos para Compras; manter fila, Service Worker e sync; login não pode ficar preso em “verificando sessão/entrando” nem mostrar “Bem-vindo”.
- **Já existe:** commits e contratos de proteção contra reconstrução desnecessária; correções de sessão/login em workflows; testes automatizados para QuotaExceededError/SecurityError, preservação de fila e pausa do sync.
- **Pendente:** testar em navegador/dispositivo com quota cheia, SecurityError real, restauração de armazenamento, rollback visual/dados, duas abas, troca de usuário e reconexão. Não improvisar concorrência com localStorage sem desenho técnico. Issues #351 e #370.
- **Histórico:** houve pedido explícito em 01/12 para não prosseguir/publicar antes de verificar a correção do piscar. Manter esse critério.

#### H. Avatares e fotos de perfil
- **Solicitado/aprovado:** cinco avatares 3D oficiais (Clássico, Moderna, Inteligente, Animada, Determinado); em Ajustes/Perfil, escolher foto pessoal, avatar preset ou voltar às iniciais; a mesma identidade visual deve aparecer em qualquer ponto do app que identifique uma pessoa; fotos pequenas e muito comprimidas para reduzir custo/tráfego.
- **Já existe:** cinco assets WebP 128×128; testes isolados de segurança 25/25; migration versionada em branch; componente compartilhado de avatar com iniciais imediatas, lazy loading, cache em memória, download autenticado privado, deduplicação e limpeza na troca de sessão/organização; integração registrada no diretório, liderança, cartões de equipe e histórico de pessoas da Rotina; 13 scripts inline e routine.js compilados estaticamente.
- **Pendente crítico:** migration ainda não aplicada ao Supabase remoto; upload/edição de foto indisponíveis; nenhuma validação visual de navegador/dispositivo foi executada no registro; testar 32–48 px, densidade, contraste, cache após logout/troca de usuário, substituição/remoção, permissões entre organizações e fallback sem migration. Confirmar também Avaliações/Desempenho e demais componentes secundários.
- **Segurança:** bucket privado e RLS; não persistir UUID de autenticação no cadastro/sync_pull; não usar nome/login como chave; não expor signed URLs; não fazer download por card/render; não aplicar migration remota sem autorização. PR/branch #373 continua separada até reconciliação.

#### I. Prevenção de perdas — contexto operacional que não deve sumir
- O usuário trabalha em compras e recebeu dos proprietários a solicitação de estruturar provisoriamente prevenção de perdas, sem assumir sozinho uma nova função operacional permanente.
- Cenário recuperado: faturamento aproximado de R$3 milhões/mês; não havia setor dedicado após saída do responsável; VR Master registra perdas/avarias/trocas; controles de setores e triagem eram pouco padronizados; conferência, estoque, sangria/fechamento e devoluções de clientes tinham lacunas; o usuário tinha disponibilidade mais concentrada em quarta/sexta/sábado, segunda indisponível.
- Necessidade discutida: processo simples, responsáveis por setor, evidência/fotos, destino das perdas, registro no VR e checklists recorrentes configuráveis na Rotina, com acompanhamento compartilhado. Devolução de cliente não tinha processo padronizado.
- **Status:** contexto e desenho operacional recuperados; não há evidência nesta auditoria de que um módulo/processo completo de prevenção de perdas tenha sido implementado no app. Não declarar concluído. Transformar em projeto/escopo separado quando o usuário retomar, sem impor ao usuário trabalho permanente que ele disse não poder absorver.

#### J. Outros itens e restrições
- **White Label (#364):** explicitamente adiado; não renomear Super Tudo nem iniciar personalização por empresa sem nova solicitação.
- **Calendário da Rotina:** aceito para fila futura; não iniciar agora por conta própria.
- **Rodapé/crédito público:** pedido para retirar atribuição pública ao autor no rodapé; verificar o estado atual antes de mexer e preservar avisos legais.
- **Função remota criar-usuario:** não remover como efeito colateral de limpeza de código legado; preservar e testar fluxo de cadastro.
- **Histórico antigo de PRs #189/#190/#191:** em 24/11 havia autorização de publicação em conversa e relato de migrações #190/#191 aplicadas ao projeto `super-tudo-teste`, enquanto PRs ainda estavam abertas. Isso é histórico e não comprova o estado atual; revalidar migrations/PRs antes de qualquer ação. Não repetir publicação com base nesse registro antigo.
- **PR #345 / janela temporal da Rotina:** histórico de 02/12 registrou 11/11 CI e 7/7 cenários simulados, 248 ocorrências auditadas e 45 ocorrências posteriores ao fim da janela que não deveriam ser apagadas. Migration de janela temporal não estava aplicada nem autorizada naquele registro. Preservar ocorrências e triggers; revalidar estado atual antes de alterar.
- **Não apagar dados reais:** em conversas anteriores o usuário disse que ainda não havia dados cadastrados no sistema naquele momento e autorizou remover bloqueadores legados se necessário; essa condição é temporal e não deve ser presumida hoje.

### Issues abertas que mantêm rastreabilidade
- #371 redesign Home/experiência dos módulos — implementação parcial existente; aceite visual pendente.
- #370 atribuições individuais/persistência/sync da Rotina — implementação e testes parciais; validação real pendente.
- #350 identidade visual global — tokens e refinamentos existem; consistência e aprovação visual pendentes.
- #358 redesign do Bloco de Notas — implementação parcial; teste Android/Chrome pendente.
- #351 persistência local/quota/falhas — testes automatizados; teste real e concorrência pendentes.
- #184 fallback/recuperação offline de Notas — runtime/fallback/IndexedDB existem; roteiro manual pendente.
- #349 tri-state/cascata de setores — suporte de dados/totais existe; interface e teste real pendentes.
- #364 White Label — adiado expressamente.
- #359 token de relatórios/proteção de senhas vazadas — ação operacional de segurança exige autorização e auditoria.
- Estoque/histórico de itens e prevenção de perdas são requisitos recuperados, mas sem issue aberta confirmada nesta busca.

### Regras para não perder trabalho nem repetir mudanças
1. Antes de alterar código, pesquisar fontes atuais específicas — priorizar Apple HIG, Google/Android e documentação oficial da tecnologia envolvida; registrar links e princípios aplicados.
2. Consultar main, branch e PR atuais; comparar arquivo a arquivo. Não confiar em números de versão isolados nem em branch antiga.
3. Reutilizar correções existentes; só reimplementar quando houver defeito reproduzido ou teste demonstrando regressão.
4. Agrupar mudanças relacionadas em blocos grandes, mas com testes claros e commits rastreáveis.
5. Cada etapa deve registrar data, branch/commit, arquivos, testes realmente executados, resultados e pendências no checkpoint.
6. Não declarar teste visual por CI, nem teste real por simulação; não declarar preview isolado do Supabase sem comprovação.
7. Não aplicar migrations, alterar RLS/permissões, dados reais, autenticação ou produção sem autorização explícita.
8. Manter PRs em draft e sem merge/publicação até reconciliação, validação visual e aprovação do usuário.
9. Não remover funções remotas, histórico, triggers ou ocorrências por limpeza especulativa.
10. Não mudar nome do app, estrutura de seis itens da navegação, nem iniciar White Label/calendário adiado sem nova autorização.

### Lacunas documentais identificadas nesta auditoria
- O arquivo da raiz em `main` termina na seção 67 e não contém as seções 107–109 adicionadas à branch de trabalho. A atualização da continuidade não foi integrada à main.
- O documento da raiz possui numeração repetida e saltos de seções (ex.: duas seções 9, duas 13, seção 58 duplicada). Não renumerar em massa agora; preservar referências históricas e fazer uma consolidação editorial planejada.
- Issues #370, #351 e #349 foram anteriormente referidas por título enquanto a numeração não estava confirmada; a busca atual confirma seus números.
- A busca de issues retornou nove abertas prioritárias; itens operacionais como Estoque e prevenção de perdas não aparecem nelas e precisam de rastreabilidade própria antes de implementação.
- A auditoria não prova que cada mensagem de todos os chats foi recuperada integralmente. Se aparecer uma solicitação antiga adicional, acrescentar sem apagar decisões já registradas.

### Próxima sequência recomendada
1. Consolidar a linha #369 (correções funcionais e versão 3.75.64) com o delta visual de #375 sem perder nenhum arquivo/teste.
2. Reconciliar #373 sobre essa base, mantendo fallback de iniciais até a migration ser autorizada/aplicada.
3. Preparar preview integrado e roteiro de validação visual completo em mobile/desktop e claro/escuro; não pedir ao usuário para testar funcionalidades internas até confirmar backend de teste isolado.
4. Executar roteiro funcional de Rotina/sync e Notas em ambiente isolado com contas de teste; registrar cada perfil/cenário.
5. Depois concluir tri-state, Estoque e prevenção de perdas por escopos separados; White Label e calendário permanecem adiados.

### Registro desta auditoria
- Nenhum código funcional, migration, permissão, dado, sessão, versão, cache ou configuração de produção foi alterado.
- Foi feito apenas o levantamento cruzado e este acréscimo documental na branch `integration/ui-global-mainline-20261205-clean`.
