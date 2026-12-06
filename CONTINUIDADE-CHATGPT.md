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


## 110. Protocolo obrigatório de continuidade entre chats — 05/12/2026

### Fonte única da verdade
- O arquivo canônico é `CONTINUIDADE-CHATGPT.md` na raiz da branch `main` do repositório `AFSKY001/super-tudo`.
- Todo chat novo que continuar o Super Tudo deve primeiro ler este arquivo na `main`, verificar o HEAD atual, branches, PRs e commits recentes. Não começar por memória resumida, branch antiga ou suposição.
- A branch de trabalho pode conter notas provisórias durante uma etapa, mas ao concluir cada bloco o checkpoint deve ser sincronizado com a fonte canônica na `main`. Se a atualização da `main` não puder ser feita, registrar claramente que existe uma atualização pendente e nunca apresentar a branch provisória como fonte única.
- O checkpoint deve manter um resumo inicial de estado atual e um histórico append-only. Não apagar decisões antigas nem substituir o histórico por um resumo curto.

### Rotina obrigatória ao iniciar qualquer chat
1. Abrir `CONTINUIDADE-CHATGPT.md` na `main` e ler o resumo de estado atual, a última seção e as pendências.
2. Conferir o HEAD de `main`, branch ativa, PRs abertas, commits recentes e diferenças entre branches. Identificar o último commit realmente concluído.
3. Ler instruções do repositório (`AGENTS.md` e documentos de arquitetura/testes pertinentes) antes de editar.
4. Recuperar decisões e solicitações anteriores quando o checkpoint indicar lacunas; não perguntar ao usuário algo já registrado.
5. Responder com o ponto exato onde parou e a próxima ação segura. Não repetir tarefas concluídas nem alegar que algo foi feito sem commit/teste verificável.

### Rotina obrigatória durante o trabalho
1. Antes de alterar código, consultar documentação atual e fontes oficiais relevantes, priorizando Apple HIG, Google/Android e documentação da tecnologia.
2. Planejar blocos grandes e coerentes, mas preservar commits e testes rastreáveis.
3. Depois de cada bloco, registrar: data, branch, commit base e novo, arquivos, motivo, testes realmente executados, resultado, riscos, pendências e próxima ação.
4. Atualizar o checkpoint canônico na `main` após cada bloco concluído. Quando houver conflito ou risco de integrar código, atualizar primeiro apenas o registro documental de forma segura; não mesclar código para conseguir sincronizar notas.
5. Se não for possível atualizar `main`, manter o registro na branch de trabalho, marcar explicitamente `NÃO SINCRONIZADO COM MAIN`, e começar o próximo chat verificando essa divergência.
6. Não confundir workflow verde com teste manual, preview com backend isolado, implementação parcial com conclusão ou recomendação com decisão aprovada.

### Rotina obrigatória ao encerrar cada chat
- Registrar o que foi feito, o que não foi feito, o estado de cada PR/branch, hashes dos commits e resultados dos testes.
- Escrever uma seção “PRÓXIMA AÇÃO EXATA” com arquivo/área a abrir, objetivo e critérios de conclusão.
- Registrar decisões do usuário como regras permanentes e separar claramente itens adiados, rejeitados, aprovados e aguardando validação.
- Conferir que o arquivo foi realmente atualizado no GitHub e informar o link e commit. Não dizer “salvo” se a operação não retornou sucesso.
- Não encerrar uma etapa deixando o único checkpoint atualizado em branch que o próximo chat não foi instruído a consultar.

### Regras de segurança e autoridade
- O checkpoint orienta continuidade, mas não substitui confirmação do estado real do GitHub nem autorização do usuário.
- Nenhum merge, deploy, migration remota, alteração de RLS/permissões, dados reais ou produção sem autorização explícita e validações exigidas.
- Se houver divergência entre checkpoint e código, prevalece o código confirmado para descrever o estado técnico; registrar e corrigir o checkpoint, sem descartar decisões do usuário.
- Nunca presumir que abrir chat novo significa começar tarefa nova ou redefinir prioridades.

### Estado no momento da criação deste protocolo
- O arquivo da raiz em `main` estava desatualizado (seção 67), enquanto a branch `integration/ui-global-mainline-20261205-clean` continha as seções 107–109 e o commit de auditoria `79022158937e04a19fbded779c5a13db027cf38e`.
- As seções 107–109 foram copiadas integralmente para a `main` antes deste protocolo, preservando o texto e o histórico.
- Este commit é documental; não contém alteração funcional do aplicativo.
- A próxima ação do projeto continua sendo a sequência definida na seção 109: consolidar #369 com o delta visual de #375, reconciliar #373 e produzir uma preview integrada, sem perder correções funcionais e sem publicar em produção.


## 111. Reforço das prioridades e regras permanentes confirmadas pelo usuário — 05/12/2026

### Prioridades e escopo
- **Implementar em blocos grandes e coerentes**: o usuário pediu explicitamente agrupar modificações relacionadas em blocos maiores para acelerar o processo e reduzir idas e vindas. Isso não autoriza misturar mudanças sem relação, pular testes ou criar um commit impossível de revisar. Cada bloco deve ter escopo definido, critérios de conclusão e validação rastreável.
- **Prevenção de perdas está ADIADA**: o usuário confirmou que não quer executar essa frente agora. Não iniciar módulo, fluxo, telas, checklists, levantamento operacional aprofundado nem alterações relacionadas à prevenção de perdas até nova autorização explícita. Manter apenas como requisito futuro registrado.
- **Continuidade obrigatória**: ao concluir qualquer processo/bloco que possa ser continuado em outra conversa, atualizar este arquivo no mesmo momento, com o estado real, decisões, alterações, commits, testes, pendências e a próxima ação exata. A atualização deve ser feita na raiz de `main` sempre que possível; se não for possível, registrar claramente a divergência e não alegar sincronização.
- **Pesquisa obrigatória antes de cada trabalho técnico ou visual**: pesquisar referências atuais na internet antes de decidir/implementar, priorizando fontes oficiais da Apple e do Google (incluindo Apple Human Interface Guidelines, Android Developers e Material Design, conforme aplicável), além da documentação oficial da tecnologia/ferramenta envolvida. A pesquisa deve ser específica ao bloco, não apenas uma lista genérica de links. Registrar URLs, data, princípios/requisitos relevantes e como foram aplicados. Não inventar referências nem afirmar consulta que não ocorreu.

### Checklist de encerramento de cada bloco
1. Consolidar as mudanças relacionadas em um bloco amplo, sem incluir a frente de prevenção de perdas enquanto estiver adiada.
2. Pesquisar e registrar as referências oficiais pertinentes antes da implementação.
3. Implementar com segurança, preservando funcionalidades e decisões anteriores.
4. Executar e registrar testes compatíveis com o escopo; separar CI, testes automatizados, validação visual e teste manual real.
5. Atualizar este arquivo com resumo, arquivos/áreas alterados, branch e hashes, testes/resultados, limitações, pendências e **PRÓXIMA AÇÃO EXATA**.
6. Verificar no GitHub que o registro foi realmente gravado na fonte canônica; informar ao usuário o link e o commit confirmado.
7. Na conversa seguinte, reler a fonte canônica em `main` e conferir o estado real do repositório antes de continuar, sem pedir ao usuário para repetir estas regras.

### Confirmação do usuário
Estas são instruções permanentes de prioridade e processo para o Super Tudo. Não são sugestões temporárias nem autorização para publicar, mesclar, executar migrations ou alterar produção. A prevenção de perdas permanece explicitamente fora do escopo atual até o usuário reabrir essa frente.


## 112. Retomada do desenvolvimento — auditoria atual das PRs e referências oficiais (05/12/2026)

### Estado confirmado na fonte canônica
- A leitura foi feita diretamente da raiz de `main`; o HEAD observado no início desta etapa foi `0706304fc5679a020b53ffc48a884e858283032e`.
- `AGENTS.md` foi lido. A aplicação concentra a interface em `index.html`; antes de alterações visuais, é obrigatório consultar `docs/UI-DESIGN-SYSTEM.md` e preservar os contratos JavaScript.
- PRs abertas confirmadas: #369, #372, #373 e #375. Todas permanecem em draft; nenhuma foi mesclada nesta etapa.
- A PR #375 está baseada na linha limpa `integration/ui-global-mainline-20261205-clean`. Comparação com `main`: branch 36 commits à frente e 2 atrás; alterações em 15 arquivos. É a candidata mais próxima para reconciliação, mas ainda não está pronta para merge/publicação.
- A PR #369 usa `integration/mainline-ui-notes-20261203`; comparação com `main`: 582 commits à frente e 76 atrás, com divergência extensa. Não mesclar essa branch diretamente. Extrair somente mudanças necessárias por arquivo/funcionalidade após auditoria.
- A PR #373 usa `integration/profile-avatars-mainline-20261205`; comparação com `main`: 36 commits à frente e 10 atrás. Contém cinco assets WebP, renderer/editor, testes isolados e uma migration privada. Não aplicar migration nem mesclar diretamente; reconciliar o código sobre a linha atual e manter gravação bloqueada até validação do schema e autorização.
- A PR #372 usa `integration/global-card-surface-mainline-20261204`; comparação com `main`: 8 commits à frente e 69 atrás. Seu principal delta visual (token `--ui-card-background`) já está presente na PR #375. Não integrar #372 em separado para evitar duplicar o mesmo degradê. A prévia isolada #372 não comprova isolamento do Supabase: a própria descrição alerta que a URL Supabase configurada é a mesma do repositório.
- O token no `index.html` de `main` permanece `var(--cd)`; na branch #375 já é o degradê azul-violeta discreto. Portanto, o delta ainda não entrou em `main`.
- PR #375 também inclui atualizações de `_headers`, verificação de cabeçalhos de segurança, consistência do build e pequenos ajustes de exibição/calendário da Rotina. A descrição registra workflows automatizados aprovados, mas validação visual Android/Chrome e desktop, claro/escuro continua pendente.
- A revisão da PR #375 lista achados visuais 2, 3, 5 e 6 ainda a reproduzir/corrigir e item 1 (navegação inferior) aguardando decisão do usuário. Não alterar navegação sem essa decisão.
- Nenhuma alteração funcional, migration, permissão, dado, segredo, sessão, preview ou produção foi modificada nesta etapa.

### Referências oficiais pesquisadas antes do próximo bloco visual
- Apple Human Interface Guidelines — Materials: https://developer.apple.com/design/human-interface-guidelines/materials — usar materiais/superfícies para hierarquia, com efeitos discretos; evitar efeitos decorativos excessivos no conteúdo.
- Apple Human Interface Guidelines — Color: https://developer.apple.com/design/human-interface-guidelines/color — cor com significado consistente, variantes claro/escuro e contraste; não depender só de cor para comunicar estado.
- Apple Human Interface Guidelines — Design principles: https://developer.apple.com/design/human-interface-guidelines/design-principles/ — simplicidade, hierarquia e consistência.
- Android Developers — Material 3 theming: https://developer.android.com/codelabs/m3-design-theming — superfícies para cartões e contêineres, cor primária reservada a ações de maior ênfase e hierarquia de cores.
- Android Developers — Material 3 in Compose: https://developer.android.com/develop/ui/compose/designsystems/material3 — elevação tonal e sombra como meios distintos de hierarquia; manter pareamento de cores acessível.
- Android Developers — Accessibility testing: https://developer.android.com/guide/topics/ui/accessibility/testing — validar contraste e alvos de toque, além de inspeção automatizada.
- Aplicação ao Super Tudo: manter o degradê azul-violeta em um único token global, de baixa intensidade, preservar cartões internos neutros, validar temas claro/escuro e contraste; não acrescentar cores locais nem alterar semântica de estados.

### Próxima ação exata
1. Obter e revisar o documento `docs/UI-REVIEW-2026-12-05.md` da branch #375 e mapear cada achado aos seletores/telas reais.
2. Reconciliar a PR #375 sobre o HEAD atual de `main`, preservando as duas alterações de `main` que faltavam na branch. Não fazer merge; preparar uma branch/PR de integração limpa com diffs revisáveis.
3. Rodar os checkers e build protegido no novo estado. Fazer preview apenas para inspeção visual, sem login, cadastro, edição ou exclusão enquanto não houver comprovação de Supabase isolado.
4. Depois da validação da base visual, extrair da #369 somente as correções funcionais que não estejam na `main`, e então reconciliar #373 sem executar migration remota.
5. Manter #372 sem integração separada, #369/#373 sem merge direto e prevenção de perdas fora do escopo.

### Resultado desta etapa
- Auditoria e pesquisa documental concluídas; nenhum código do aplicativo foi alterado.
- A decisão de integração foi refinada: #375 é a base visual prioritária; #372 é redundante quanto ao token do degradê; #369 e #373 exigem extração seletiva por causa da divergência de histórico.


## 113. Leitura da revisão visual #375 e decisões de escopo — 05/12/2026

### Achados conferidos
- O documento `docs/UI-REVIEW-2026-12-05.md` da branch #375 foi lido integralmente. Ele consolida 25 achados/ideias visuais, funcionais, de segurança, PWA, performance e animação; nem todos fazem parte da PR #375.
- Achado 1 (reduzir a navegação inferior de seis para cinco itens): **não executar**. O usuário já definiu a navegação de seis itens como requisito do Super Tudo. Não remover Avaliações, não deslocar a rota para Gestão e não fundir Avaliações com Desempenho sem nova autorização.
- Achado 2 (conteúdo de Avaliações encoberto pela navegação inferior): a branch #375 contém reserva global de 90px mais safe area em `.page-content`. Precisa validar que a regra não cria espaço excessivo nem afeta folhas/diálogos e telas com rolagem própria.
- Achado 3 (FAB do Bloco de Notas sobrepondo “Mais”): não foi confirmado como corrigido pela inspeção do trecho CSS; permanece pendente de conferência em `notes.js` e validação visual.
- Achado 4 (data ISO e capitalização do mês na Rotina): a descrição da #375 registra as duas correções; verificar no código/teste antes de aceitar como concluídas.
- Achado 5 (versão solta em Gestão): a revisão recomenda movê-la para Ajustes/diagnóstico. Ainda não há confirmação suficiente nesta etapa de que a alteração foi implementada.
- Achado 6 (placeholder do equipamento): a branch #375 contém o texto “Selecionar equipamento”; verificar se só afeta o select de equipamento e não outros usos semânticos de “—”.
- Achado 7 (card órfão em Gestão): dependia da alteração de navegação do achado 1; manter sem mudança enquanto os seis itens forem preservados.
- Achados 8–20 incluem itens de autenticação, ACL/RLS, sincronização incremental, índices, refatoração do arquivo ofuscado, captura de links PWA, ícone 512, SRI, tipografia, cabeçalhos HTTP, orçamento de performance e Edge Function. Não executar ações de banco/segurança/autenticação nem refatorações amplas como efeito colateral da rodada visual. O item 18 (cabeçalhos HTTP) já foi implementado e testado na branch #375 conforme o próprio relatório, mas ainda depende de reconciliação e validação.
- Achados 21–25 são propostas de animação, mas o relatório registra que contador, anéis, ondas, risco, entrada de cartões e celebração já existem. Não criar animações duplicadas; preservar a correção que impede replay em sincronizações da mesma tela.

### Referências e critérios aplicados
- Apple HIG recomenda hierarquia e consistência sem sacrificar a clareza; cores devem ter significado estável e funcionar em claro/escuro. Referências: https://developer.apple.com/design/human-interface-guidelines/design-principles/ e https://developer.apple.com/design/human-interface-guidelines/color.
- Google Material 3 usa superfícies para conter conteúdo e direcionar a leitura; cor primária deve ser reservada para maior ênfase, e elevação tonal não deve virar sombra decorativa excessiva. Referências: https://developer.android.com/codelabs/m3-design-theming e https://developer.android.com/develop/ui/compose/designsystems/material3.
- A validação deve incluir contraste e alvos de toque; referência: https://developer.android.com/guide/topics/ui/accessibility/testing.
- Não fazer a mudança de navegação sugerida pelo relatório porque conflita com decisão expressa anterior do usuário.

### Próxima ação exata
- Reconciliar primeiro o bloco visual #375 em uma branch limpa baseada no HEAD atual de `main`, preservando o checkpoint mais recente e os seis itens da navegação.
- Antes de copiar arquivos inteiros, revisar os deltas por arquivo (especialmente `index.html`, `routine.js`, `package*.json`, `_headers` e workflows) para não apagar as duas atualizações posteriores da `main`.
- Aplicar em um único bloco coerente somente os ajustes visuais e de build já cobertos pelos testes: superfície global dos cartões, reserva inferior, datas da Rotina, placeholder específico do equipamento e cabeçalhos HTTP, se a reconciliação confirmar que cada delta é seguro.
- Manter como pendências separadas: FAB do Notas, posição da versão, validação visual Android/Chrome e desktop em claro/escuro, achados de segurança que exigem auditoria/autorizações, e extração seletiva da #369 e #373.
- Nenhuma alteração de navegação, migration, RLS, Supabase remoto, dados ou produção sem autorização explícita.

### Resultado desta leitura
- Revisão técnica e visual lida; decisões do usuário preservadas.
- Nenhum código funcional foi alterado nesta etapa.


## 114. Bloco de integração visual preparado na PR #376 — 05/12/2026

### Branch e revisão
- Branch criada a partir do HEAD atual da `main`: `integration/reconciliacao-visual-mainline-20261205`.
- PR draft aberta: https://github.com/AFSKY001/super-tudo/pull/376
- Commit HEAD da PR: `280265da246a9ac9ff919e261b36cc57a325f976`.
- Comparação com `main`: 12 commits à frente, 0 atrás; 12 arquivos alterados, 187 adições e 19 remoções.
- PR #376 está em draft, não mesclada. O GitHub retornou `mergeable:false` na criação e ainda não apresentou checks/status no momento do registro; isso não foi interpretado como aprovação nem como conflito resolvido. Reconsultar o estado de merge e CI antes de qualquer conclusão.

### Alterações preparadas
- `index.html`: token único de superfície de cartão com degradê azul-violeta discreto; cartões internos neutros e sem sombra; reserva inferior de navegação com safe area; espaço de rolagem para o FAB do Bloco de Notas; breakpoint desktop corrigido para o FAB; remoção da versão solta dos menus e exibição no diagnóstico em Ajustes; placeholder “Selecionar equipamento”.
- A reconciliação do `index.html` foi seletiva sobre a versão atual de `main`: preservou a implementação de `rClima` já existente na `main`, sem substituir o arquivo inteiro da PR #375.
- `routine.js`: data legível pt-BR na tela de hoje, mês com apenas a primeira letra maiúscula e movimento do checkbox usando o token global de movimento.
- `scripts/check-ui-standards.mjs` e `scripts/check-routine.mjs`: contratos de teste para cartões, espaço inferior, notas, diagnóstico, select de equipamento, datas e animação sem duração rígida.
- `_headers` e `scripts/check-security-headers.mjs`: cabeçalhos HTTP conservadores para Workers Assets e checker dedicado. Câmera permanece permitida apenas na própria origem para o fluxo de foto; microfone e geolocalização ficam desativados. CSP permanece adiada.
- `scripts/build-protected.mjs`, `package.json`, `package-lock.json` e workflows: cópia do arquivo de cabeçalhos na distribuição, checker incluído no build, minimatch atualizado para 11.0.10 e contagem da distribuição ajustada de 11 para 12 arquivos.
- `docs/UI-DESIGN-SYSTEM.md`: documentadas superfícies, rolagem/FAB, versão e estado vazio de equipamento.

### Decisões preservadas e limites
- Navegação inferior continua com seis itens. Não aplicar a sugestão da revisão #375 de mover Avaliações para Gestão ou fundir com Desempenho.
- Não houve alterações em autenticação, sessão, dados, regras de negócio, sincronização, permissões, RLS, banco remoto, migrations ou produção.
- Nenhum login ou ação autenticada foi executado na prévia. O isolamento do Supabase não foi comprovado.
- Prevenção de perdas continua adiada.
- PR #372 não foi integrada em separado; seu degradê está contemplado no mesmo token da linha #375. PR #369 e #373 continuam para extração funcional seletiva em blocos posteriores.

### Validação no momento deste registro
- Foram verificadas as presenças dos sete resultados de reconciliação do `index.html`: degradê, neutralidade dos cartões internos, safe area da navegação, reserva do FAB, remoção da versão solta, diagnóstico da versão e placeholder de equipamento.
- A comparação da PR #376 com `main` confirmou 0 commits atrás e 12 arquivos no delta.
- A PR foi criada como draft para disparar revisão e CI. Na primeira consulta, a API ainda retornou zero workflow runs e nenhum status check; portanto, build, testes e auditoria ainda estão **pendentes de CI**.
- Não há validação visual autenticada Android/Chrome ou desktop, claro/escuro. A revisão da PR não equivale a aprovação visual.

### Próxima ação exata
1. Reconsultar PR #376, mergeability, workflow runs e checks; corrigir qualquer falha antes de avançar.
2. Confirmar em diff que os seis itens da navegação permanecem e que nenhuma alteração não relacionada foi trazida.
3. Quando CI estiver verde, preparar prévia de inspeção somente visual, sem login ou gravação, e validar cartões, Notas/FAB, Rotina, select e diagnóstico em celular/desktop e claro/escuro.
4. Só depois de aprovação visual do usuário, marcar a PR como pronta; não mesclar sem autorização expressa.
5. Em bloco posterior, extrair da #369 apenas as correções funcionais ausentes da `main`; depois reconciliar #373 sem aplicar migration remota.

### Resultado desta etapa
- Bloco visual de 12 arquivos preparado na PR draft #376; nenhuma alteração entrou na `main` além deste registro de continuidade.
- Próxima sessão deve começar reconsultando PR #376 e CI, não refazendo a reconciliação.


## 115. Correção das falhas de CI e resultado da primeira integração visual — 05/12/2026

### Falha inicial identificada e corrigida
- O primeiro CI da PR #376 falhou em três contratos do checker visual: contador de 420ms, animações de entrada restritas a troca real de tela e prevenção de replay durante mutações DOM.
- A causa foi a reconciliação seletiva do `index.html`: o checker da PR #375 tinha sido trazido, mas o trecho correspondente do código de movimento não havia sido portado. Não era uma falha do design de cartões ou do cabeçalho HTTP.
- A correção foi feita de forma localizada: portar o contador de 420ms, `routeKey`, `applyEntryMotion`, a rotina de scan sem replay, o observador que compara chave de rota e a inicialização de movimento. O trecho `rClima` mais recente da `main` foi preservado.
- Commit de código corrigido: `46329f3d097af054c84b629fb92b77af15a85842`.
- Depois da correção, a primeira execução dos seis workflows passou integralmente.

### Resultado do CI no commit de código
- Prepare deployment distribution: SUCCESS; build protegido concluído e artefato de distribuição de 12 arquivos gerado.
- Dependency security audit: SUCCESS; auditoria npm sem vulnerabilidades.
- Validate login and session restoration: SUCCESS.
- Test dependency security remediation: SUCCESS.
- Test Node.js compatibility: SUCCESS em Node 22 e Node 24.
- Validate dependency remediation on Windows: SUCCESS.
- O build protegido executou o checker novo de cabeçalhos, checker de UI, testes existentes e upload do artefato. O primeiro erro não foi ignorado: foi corrigido e os workflows foram executados novamente.
- A execução bem-sucedida é do commit de código `46329f3`; depois dela, foi sincronizado o arquivo de continuidade para a branch em um commit documental separado `46876e0702574429906991179fb1b3f4076d1bad`. Assim, a cabeça atual da branch inclui essa atualização documental; não afirmar que os checks foram executados no commit documental mais recente.

### Estado atual
- PR #376: https://github.com/AFSKY001/super-tudo/pull/376 — continua draft e não mesclada.
- Branch: `integration/reconciliacao-visual-mainline-20261205`.
- Último commit da branch após sincronização documental: `46876e0702574429906991179fb1b3f4076d1bad`.
- A comparação com a `main` após a sincronização documental mostrou 14 commits à frente e 1 atrás; a diferença para trás é o commit documental da `main` feito depois da criação da branch. Não houve atualização por merge da branch principal.
- Não foi criada nem apresentada uma prévia visual integrada autenticada. A aprovação visual do usuário continua pendente.
- Não mesclar ainda: checks verdes no commit de código não substituem a validação visual e a aprovação.

### Próxima ação exata
1. Inspecionar PR #369 por arquivos e patches, sem merge direto; selecionar somente correções funcionais ausentes da `main` e que não conflitem com a base visual #376.
2. Reconciliar esse delta seletivo em outro bloco, com testes próprios, e registrar o que foi excluído como já feito, divergente ou dependente de aprovação.
3. Depois, auditar #373 e preparar a integração dos avatares sem executar migration remota.
4. Preparar a prévia visual integrada para inspeção manual sem ações autenticadas até comprovar isolamento do Supabase.
5. A prevenção de perdas continua explicitamente adiada.

### Resultado desta etapa
- A falha de CI foi corrigida; seis workflows ficaram verdes no commit de código.
- A PR #376 segue aberta em draft, sem merge e sem publicação de produção.


## 116. Auditoria seletiva da linha funcional #369 e avatares #373 — 05/12/2026

### PR #369 — conteúdo confirmado
- Título: `feat(ui): integrar identidade visual e Notas sobre a main atual`; continua draft e aberta.
- Arquivos alterados incluem `avaliacao.html`, `notes.js`, `routine.js`, `index.html`, `sw.js`, contratos de teste e documentação.
- O texto da PR afirma que a branch deveria portar a identidade visual, formulário público de avaliação, mural/editor de Notas, ajuste de atribuições individuais da Rotina, versão/cache do Service Worker e auditoria visual.
- A comparação atual de `main` com a branch antiga ainda mostra histórico muito divergente (582 commits à frente e 80 atrás; 27 arquivos no diff). Não fazer merge direto.
- Delta observado em `notes.js`: editor mais completo, cartões de nota em linhas compactas com preview de texto escapado, ações acessíveis, filtro com `aria-pressed`, título sem conteúdo HTML executável, FAB global fora da área rolável e modo de edição que remove o FAB. A alteração também permite tags H1/H2 na sanitização, com checker associado. É um candidato real a integração seletiva, mas exige conferir o CSS correspondente e executar o checker/testes.
- Delta observado em `routine.js`: sincronização de atribuições de modelos entre cadastro de funcionário e Rotina individual, mudanças no histórico e no cabeçalho, ícone SVG de foto, corpo rolável na folha de detalhes e rótulos do calendário. O helper `syncEmployeeProfileRoutineAssignments` merece auditoria de permissões, origem da atribuição, cancelamento e persistência antes de ser aplicado.
- Delta observado em `avaliacao.html`: reformulação visual responsiva com tema claro/escuro, foco, estados acessíveis e reduced-motion; requer checagem do fluxo público e do contrato de avaliação antes de copiar.
- Há testes adicionais de calendário, notas, importação CSV e salvamento de conferências. Não copiar testes sem verificar se o código-alvo correspondente também está presente.
- A PR #369 não deve ser tratada como “funcionalidade toda pronta”: o diff inclui CSS, lógica, documentação e testes com dependências entre si. Não transferir `index.html` inteiro.

### PR #373 — conteúdo confirmado
- Cinco assets de avatar WebP, mudanças em `index.html`, `routine.js`, checker e workflows de validação.
- Contém SQL de validação e uma migration para armazenamento privado de fotos. Não executar a migration nem alterar Supabase remoto.
- A branch segue divergente (36 commits à frente e 14 atrás na comparação atual); continuar com extração seletiva e auditoria de schema/RLS/storage, sem merge direto.
- Upload, edição e exclusão de foto só devem ser considerados concluídos depois de validar permissões, isolamento por organização, troca de conta e limpeza de cache; não confundir testes SQL/fixtures com validação real do fluxo no aparelho.

### Estado da integração visual #376
- A PR #376 contém o bloco visual reconciliado e o movimento de entrada corrigido; os seis workflows passaram no commit de código `46329f3d097af054c84b629fb92b77af15a85842`.
- A última atualização do checkpoint da branch foi documental (`46876e0702574429906991179fb1b3f4076d1bad)); o último commit da branch não recebeu execução própria de CI, embora o código imediatamente anterior esteja verde.
- A PR #376 permanece draft. Ainda falta validação visual manual e aprovação do usuário; não mesclar.

### Próxima ação exata
1. Na branch da PR #376, integrar o redesign de `notes.js` da #369 como bloco independente, trazendo junto somente os estilos/checkers necessários e conferindo se a CSS não duplica a reserva do FAB que já entrou na #376.
2. Em seguida, extrair o ajuste de atribuições individuais da Rotina, mas só após revisar a função inteira, a origem dos modelos e os contratos de permissão; não trazer mudanças de calendário adiadas sem autorização.
3. Tratar `avaliacao.html` como bloco separado, validar formulário público e fluxo anônimo.
4. Auditar #373 depois dos blocos acima; migrations continuam proibidas sem autorização.
5. Rodar novamente todos os workflows, criar prévia para inspeção visual sem autenticação e atualizar este arquivo após cada bloco concluído.
6. Prevenção de perdas continua adiada e fora de todos os próximos blocos.

### Resultado desta auditoria
- Foram lidos os arquivos alterados e patches de #369 e #373 e identificados candidatos seletivos.
- Nenhuma mudança dessas duas PRs foi copiada para #376 nesta etapa; evita-se trazer lógica antiga junto com a UI.


## 125. Reaplicação seletiva dos avatares sobre a main atual — 05/12/2026

- A comparação exata entre o merge-base antigo `f7a81b206130bcb12b7d7c23c8ac1f62d2beacbc` e a `main` atual `7708cb1bb509eea4e2ee7c98ffe0cbc2468b24bb` confirmou que os 15 commits de diferença alteraram somente `CONTINUIDADE-CHATGPT.md`, `docs/UI-REVIEW-2026-12-05.md` e `scripts/check-launch-consistency.mjs`; não alteraram `index.html`, `routine.js`, workflows, assets nem migration.
- Criada branch nova diretamente sobre a `main` atual: `integration/profile-avatars-mainline-current-20261205`.
- Reaplicados nessa branch, por referência aos blobs já revisados da PR #373, os 15 arquivos funcionais da implementação: `index.html`, `routine.js`, cinco WebP, workflows, design system, checker, testes locais/pgTAP e migration. A documentação de continuidade foi deliberadamente preservada da `main` e atualizada separadamente.
- Commit de reaplicação: `8e9ee69b5e4450e2a1b8d838d8811dcc33160541`, pai direto da `main` `7708cb1bb509eea4e2ee7c98ffe0cbc2468b24bb`. A `main` não foi alterada.
- A branch antiga/PR #373 permanece intacta até a nova PR ser criada e CI reexecutado; não foi feito merge nem deploy.
- Próximo: abrir PR draft da branch nova contra `main`, confirmar que o diff contém somente os 15 arquivos previstos + este checkpoint, aguardar CI, revisar possíveis falhas. Migration continua apenas no repositório e nos testes locais efêmeros; não aplicar no Supabase remoto.



## 126. Integração segura de avatares na main e CI da linha visual — 05/12/2026

### Avatares #377 — integrado na main
- PR #377 foi marcada como pronta após validação e mesclada por squash. Commit resultante na `main`: `3d9f745342df6c494b828c9a4d6c290cf9c4e054`.
- Os quatro workflows no HEAD da PR `c4d9b1022a0411eeb432d97c90d375715eef9487` concluíram com sucesso: validação de login/restauração de sessão, build protegido, compatibilidade Node 22/24 e validação privada de avatares.
- Durante a revisão foi encontrado e corrigido um fechamento `</div>` ausente na linha de histórico da Rotina após inserir o avatar; o checker visual recebeu uma asserção específica para impedir regressão. O build protegido e o checker passaram no HEAD final da PR.
- A implementação de avatares, cinco presets WebP e a migration `20261205111637_add_private_profile_avatars.sql` agora estão versionados na `main`.
- A migration **não foi aplicada** ao Supabase remoto. O cliente mantém a edição de fotos bloqueada até detectar o schema; sem migration, o app continua usando iniciais e não tenta gravar avatares. Nenhum dado, bucket, policy, RLS ou permissão remota foi alterado.
- Não houve deploy de produção nem autenticação na prévia antiga.

### Linha visual #376 — CI corrigido, integração ainda bloqueada
- Branch atual auditada: `integration/reconciliacao-visual-mainline-20261205`; HEAD de CI: `f39f3625b32936d20ea58a2ca5f66798378e1c7c`.
- Os dois workflows no evento `push` passaram nesse HEAD: build protegido/distribuição e matriz Node.js 22/24.
- Para fazer os workflows rodarem na branch de integração, os filtros de `push.branches` dos workflows de build e compatibilidade foram ajustados. A condição de deploy continua restrita: o preview antigo só é publicado na branch própria de finalização e produção só pode ocorrer por `workflow_dispatch` em `main` com confirmação explícita.
- Corrigido o checker de versões de sessão: ele agora procura a versão histórica mais recente que esteja explicitamente na allowlist, em vez de presumir que a versão anterior é sempre o patch imediatamente anterior. A sequência atual saltou versões; o teste anterior gerava falso negativo.
- Atualizados os contratos de Notas para refletir o editor atual: toolbar sticky, paleta inferior fixa com safe area e espaçamento do FAB. Corrigidos o fechamento do bloco de runtime do checker de Notas e o teste de rollback integral das atribuições da Rotina. Esses ajustes de checker acompanham as implementações existentes; não removem proteção funcional.
- A PR #376 continua draft e não deve ser mesclada ainda. A comparação com a `main` está divergente e a API reportou estado de merge não confirmado/indeterminado após a integração de #377. O ramo visual é anterior aos avatares e contém versões antigas de `index.html`, `routine.js`, `sw.js` e build; não copiar arquivos inteiros nem fazer merge amplo, pois isso poderia apagar os avatares recém-integrados.
- Próximo passo seguro: criar uma nova branch sobre a `main` atual e portar seletivamente os deltas visuais de #376, preservando a implementação de avatares já mesclada; reexecutar CI no novo HEAD e só então avaliar merge.

### Prévia e publicação
- A prévia Cloudflare anteriormente identificada usa o endpoint Supabase hospedado fixo no `index.html`; não há comprovação de backend isolado.
- Não disponibilizar essa prévia para login, troca de conta ou gravação. Para validar visualmente o app autenticado é necessário primeiro configurar um projeto Supabase isolado e credenciais próprias de preview.
- Nenhuma migration remota, alteração de dados, RLS, permissão, autenticação ou deploy de produção foi executado.

### Referências consultadas
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — respeitar safe areas, margens e adaptação por largura.
- Apple HIG — Lists and tables: https://developer.apple.com/design/human-interface-guidelines/lists-and-tables — hierarquia clara, conteúdo conciso e linhas escaneáveis.
- Apple HIG — Buttons: https://developer.apple.com/design/human-interface-guidelines/buttons — alvos confortáveis e ações visualmente distinguíveis.
- Android Developers — Material 3: https://developer.android.com/develop/ui/compose/designsystems/material3 — superfícies e elevação tonal consistentes.
- GitHub Actions — Events that trigger workflows: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows — filtros de branch determinam quais pushes disparam cada workflow.

### Próximas ações
1. Criar branch limpa baseada na `main` pós-#377 e reaplicar seletivamente os ajustes visuais da #376 sem sobrescrever avatares.
2. Executar os dois workflows e validar o novo diff; não mesclar até a comparação estar limpa.
3. Depois, auditar o formulário público de Avaliações da #369 em bloco independente, sem portar a página antiga inteira.
4. Preparar preview somente depois de comprovar isolamento do Supabase.
5. Prevenção de perdas permanece adiada e fora do escopo.

### Resultado desta etapa
- #377 integrada na `main` com quatro workflows verdes; migration apenas versionada.
- Linha visual #376 passou build protegido e Node 22/24 no HEAD `f39f362`, mas ainda requer reaplicação sobre a main pós-avatares.
- Nenhum deploy de produção ou alteração no Supabase remoto.


## 127. Hardening de cabeçalhos HTTP na distribuição estática — 05/12/2026

### Escopo implementado em branch limpa
- Criada a branch `integration/security-headers-mainline-20261205` diretamente sobre a `main` confirmada em `b623c393330013101bfe4b4fb544320ec316e1df`; nenhum arquivo da antiga PR visual foi copiado em bloco.
- Adicionado `_headers` com quatro cabeçalhos conservadores para Workers Static Assets: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` e `Permissions-Policy: camera=(self), microphone=(), geolocation=()`.
- A câmera permanece permitida na própria origem para não bloquear o fluxo de captura de foto do perfil. Microfone e geolocalização ficam desabilitados.
- Não foi adicionado Content-Security-Policy: a aplicação ainda depende de scripts inline/CDNs e não há plano testado de nonce/hash; adicionar CSP sem esse inventário poderia quebrar o login e os módulos.
- O build protegido agora copia `_headers` para `dist`. O total esperado passa de 16 para 17 arquivos, preservando os cinco avatares WebP já integrados na main.
- Adicionado `scripts/check-security-headers.mjs`, ligado a `build:deploy` e aos workflows. Os contratos verificam os quatro cabeçalhos, ausência de CSP prematura, permissão de câmera same-origin, inclusão no build e validação de distribuição.
- Os filtros de push dos workflows passam a aceitar `integration/**`, evitando hardcode de branch temporária. A condição de deploy de preview e a confirmação explícita de produção continuam intactas.
- `package-lock.json` não precisa de alteração: não houve dependência nova nem mudança de versão.

### Pesquisa e limites técnicos
- Cloudflare Workers Static Assets — Headers: https://developers.cloudflare.com/workers/static-assets/headers/ — confirma o suporte ao arquivo `_headers` e esclarece que ele só afeta respostas de assets estáticos, não respostas produzidas pelo código do Worker.
- Cloudflare Workers Static Assets: https://developers.cloudflare.com/workers/static-assets/ — confirma o diretório de assets e o comportamento de entrega.
- Apple HIG — Layout: https://developer.apple.com/design/human-interface-guidelines/layout — manter a adaptação e as áreas seguras na interface.
- Google Material Design 3 Foundations: https://m3.material.io/foundations/ — consistência de tokens, layout, estados e acessibilidade.
- Esta aplicação usa `wrangler.jsonc` com diretório `./dist` e sem entrypoint de Worker; a regra é destinada às respostas de assets. Ainda assim, a eficácia dos cabeçalhos só poderá ser confirmada após deploy autorizado e inspeção HTTP no domínio real.

### Validação e pendências
- CI no HEAD `0d82007e2d8872ecb8edd8a41f08313cfc1b6898`: build protegido passou, incluindo checker HTTP, build de distribuição, dry-run Wrangler e verificação dos 17 arquivos; matriz Node 22/24 passou; auditoria de dependências passou; validação de login/sessão passou; verificação Windows de dependências passou. O deploy de preview e o deploy de produção foram corretamente ignorados.
- A falha inicial de `Test dependency security remediation` foi corrigida nesta mesma PR: override e lockfile foram atualizados para `minimatch@11.0.10`. No HEAD final, o workflow de remediation passou e a auditoria high/critical passou.
- A antiga PR #376 continua sem merge e exige port seletivo independente; os ajustes de Notas, cartões, Rotina e hierarquia visual ainda não foram reaplicados.
- PR #378 está aberta e pronta para revisão, mas ainda não foi mesclada. Os workflows relevantes no HEAD final estão verdes; a PR foi mesclada após confirmar build, Node 22/24, remediation, auditoria, Windows e login/sessão.
- Nenhum deploy, preview autenticado, migration ou alteração no Supabase remoto foi executado.
- Prevenção de perdas permanece adiada.


## 128. Resultado de CI da PR #378 — 05/12/2026

- PR #378: https://github.com/AFSKY001/super-tudo/pull/378 — pronta para revisão, ainda não mesclada.
- HEAD validado: `0d82007e2d8872ecb8edd8a41f08313cfc1b6898`.
- **Passaram:** Prepare deployment distribution (run 47560314882), Node.js 22/24 (run 47560316084), Dependency security audit (run 47560314807), Validate dependency remediation on Windows (run 47560314790), Validate login and session restoration (run 47560314926).
- O checker `check:security-headers` passou; build protegido incluiu `dist/_headers`, os cinco avatares e validou a distribuição com 17 arquivos. Wrangler dry-run e audit high/critical passaram.
- Deploy de preview foi ignorado pela condição de branch; deploy de produção foi ignorado pela condição de evento/confirmacão. Nenhuma publicação ocorreu.
- **Falha inicial resolvida:** o workflow `Test dependency security remediation` havia apontado a advisory em `minimatch@11.0.8`; a PR atualizou override e lockfile para `11.0.10`, e o workflow passou no HEAD final.
- PR #378 foi mesclada por squash após todos os checks relevantes ficarem verdes. Nenhuma migration, alteração remota do Supabase ou publicação foi executada.


## 129. Correção de minimatch e merge da PR #378 — 05/12/2026

- A execução inicial identificou advisory de baixa severidade em `minimatch@11.0.8`. Para resolver a falha do workflow dedicado, o override foi atualizado para `11.0.10` e o `package-lock.json` foi sincronizado com a URL e integridade oficiais do pacote. A versão do app permaneceu em `3.75.36`; não houve alteração de runtime funcional.
- HEAD final validado: `56e04d4f3f31a92d44625ee07e3fbd84a8be7ac8`.
- CI final: build protegido e dry-run Wrangler passaram; distribuição de 17 arquivos verificada; Node.js 22/24 passaram; workflow de remediation de dependências passou; auditoria de dependências passou; validação Windows de execução passou; contrato de login/restauração de sessão passou.
- Nenhum deploy de preview ou produção ocorreu. A condição de preview não correspondia à branch e o gate de produção exige workflow manual em main com confirmação explícita.
- PR #378 foi mesclada por squash na main após os checks relevantes ficarem verdes. Cabeçalhos e checker agora estão na main, assim como o override minimatch corrigido.
- A eficácia dos cabeçalhos em HTTP real ainda depende de deploy autorizado e inspeção no domínio; nenhum deploy foi feito nesta etapa.
- Nenhuma migration, alteração de Supabase, autenticação com usuário real ou modificação de dados foi executada.
- Prevenção de perdas continua adiada; próxima frente é reaplicação seletiva das melhorias visuais da PR #369/#376 sobre uma branch limpa, preservando os avatares.


## 130. Port seletivo do formulário público de Avaliações — 05/12/2026

- Criada branch limpa `integration/avaliacoes-form-mainline-20261205` baseada na main pós-#378; nenhuma parte do histórico divergente da PR #369 foi mesclada.
- Portada apenas a atualização visual/acessível de `avaliacao.html` da linha de trabalho #369. A comparação confirmou que o bloco JavaScript do formulário permanece byte a byte igual ao da main: endpoint público, envio anônimo, token, respostas e observação não foram alterados.
- A atualização adiciona tema claro/escuro pelo esquema do sistema, superfícies e hierarquia mais claras, cartões de pergunta, estados de foco, alvos de toque maiores, layout mobile e respeito a movimento reduzido; loading, erro e sucesso passam a ser anunciados com regiões ARIA.
- Criado `scripts/check-public-evaluation.mjs` com verificações de acessibilidade, responsividade, envio anônimo e integridade básica do fluxo. Integrado a `build:deploy` e ao workflow de build protegido.
- Não foi alterada a versão do app nem o Service Worker: `avaliacao.html` é um formulário público standalone e não faz parte da lista de recursos cacheados pelo Service Worker. Não houve mudança de lógica ou cache do app shell.
- Referências: Apple HIG Layout (safe areas/adaptação), Buttons (alvos de toque e estado de foco), Typography (legibilidade) e Google Material 3 Foundations/Buttons (tokens, hierarquia, estados e botões).
- CI final no HEAD `417f6d36c963b4bd3b5b391d6fe11c08e99487b0`: build protegido e checker de 18 contratos passaram; Node 22/24, auditoria/remediation de dependências, Windows e login/sessão também passaram. PR #379 foi mesclada por squash na main. Nenhum deploy, alteração de Supabase ou teste com respostas reais foi executado.
- Prevenção de perdas permanece adiada; avatares e cabeçalhos de segurança da main devem ser preservados.


## 131. Merge do formulário público de Avaliações — 05/12/2026

- PR #379: https://github.com/AFSKY001/super-tudo/pull/379 — mesclada por squash.
- Commit de merge: `b85409a2d59e2d243e2deaa37eaece7af94dd5ae`.
- Atualização visual/acessível de `avaliacao.html` integrada à main: tema claro/escuro automático, hierarquia visual, cartões de pergunta, foco visível, alvos de toque confortáveis, responsividade mobile, movimento reduzido e estados ARIA.
- O JavaScript de envio permaneceu idêntico ao anterior; endpoint, token, chave pública, perguntas, respostas, observação e anonimato preservados.
- Checker `scripts/check-public-evaluation.mjs` com 18 contratos integrado a `build:deploy` e ao workflow de build protegido.
- CI no HEAD da PR: build protegido, checker público, matriz Node 22/24, auditoria, remediation de dependências, validação Windows e contrato de login/restauração de sessão passaram.
- Nenhuma migration, alteração no Supabase, envio de respostas reais, preview autenticado ou deploy foi realizado.
- A antiga PR #369 continua sem merge: contém histórico divergente e alterações sobrepostas. Não mesclar nem copiar arquivos inteiros dela.
- Próximo bloco: reaplicar seletivamente o mural/editor de Notas e os refinamentos de cartões/cabeçalhos da linha visual, preservando os avatares e os novos cabeçalhos HTTP da main. Depois, avaliar Rotina e Dashboard separadamente com CI e validação visual.
- Prevenção de perdas permanece adiada.


## 132. Integração seletiva do mural e editor de Notas — 05/12/2026

- Criada branch limpa `integration/notes-board-editor-mainline-20261205` sobre a main pós-#379 e pós-#378.
- Portada seletivamente a evolução do módulo `notes.js` e somente os blocos CSS de Notas da linha visual antiga; nenhum CSS de navegação, Rotina, avatar ou Dashboard da branch antiga foi copiado.
- O mural passa de cartões post-it grandes para lista compacta com título, prévia textual escapada, autor/data e menu por nota para fixar, arquivar, excluir ou restaurar. FAB de nova nota fica fora da área rolável e é removido ao sair do módulo.
- Editor atualizado: uma única barra de ferramentas com modos texto/checklist/desenho, SVGs de linha, painel de cores dispensável, barra de formatação sticky e painel de paleta inferior que respeita teclado e safe-area. Corrigidos estados ARIA e comportamento de foco.
- Mantidos endpoint/tabela Supabase, schema, RLS, permissões, rascunhos IndexedDB, autosave, conflito de edição, compartilhamento e limpeza de listeners. Nenhuma migration ou operação de dados.
- Cache do módulo invalidado pela query key `&ui=20261205`; Service Worker atual usa URL completa como cache key e rede primeiro para os módulos locais. App shell e versão global permanecem inalterados.
- Checker de Notas atualizado com contratos adicionais para tema claro/escuro, lista compacta, ações acessíveis, editor, checklist, desenho, paleta e runtime do FAB.
- Referências consultadas: Apple HIG Layout (https://developer.apple.com/design/human-interface-guidelines/layout), Typography (https://developer.apple.com/design/human-interface-guidelines/typography), Dark Mode (https://developer.apple.com/design/human-interface-guidelines/dark-mode), e Google Material 3 theming (https://developer.android.com/codelabs/m3-design-theming).
- Validação CI ainda pendente. Não há preview autenticado isolado; nenhum deploy, login real, alteração remota do Supabase ou teste com dados reais foi executado.
- PR #380 será criada após revisão do diff e checker; não mesclar até CI verde.
- Prevenção de perdas continua adiada.


## 133. PR #380 — mural compacto e editor de Notas integrado à main — 05/12/2026

- PR #380: https://github.com/AFSKY001/super-tudo/pull/380 — squash merge concluído.
- Merge commit: `c1750d2bea006b2981181e70020b097840c3a422`.
- Branch: `integration/notes-board-editor-mainline-20261205`; head validado: `265768613aff80101969a10be1e81e5d00cb2fb6`.
- Entregue: mural em lista compacta, prévia textual escapada, autor/data, ações agrupadas por nota, FAB global com ciclo de vida, editor com ferramentas agrupadas, SVGs, paleta inferior, barra de formatação sticky, tema claro/escuro, foco/ARIA, teclado e safe-area.
- Preservados dados e backend de Notas: tabela/endpoint, permissões/RLS, IndexedDB, autosave, conflitos e compartilhamento. Nenhuma migration nem escrita remota no Supabase.
- Portadas também as strings de ajuda de Registro e rótulos das áreas sem emoji, para manter o sistema de ícones vetoriais e satisfazer os contratos. O contrato de navegação do Estoque foi ajustado para aceitar rótulo sem emoji, mantendo as verificações de catálogo/histórico e funções existentes.
- Durante a validação, a primeira tentativa revelou CSS desbalanceado por extração parcial de um `@media`; corrigido isolando o bloco completo. A segunda revelou contratos de emoji de Registro e um contrato de Estoque não relacionado; ambos foram reconciliados com a intenção visual sem trazer mudanças de funcionalidades de estoque.
- CI final do head `265768613aff80101969a10be1e81e5d00cb2fb6`: login/session restoration **success**; Node.js 22 **success**; Node.js 24 **success**; protected deployment distribution/build **success**. Deploy preview/prod não foi executado pelos workflows protegidos. Um preview Cloudflare automático chegou a ser criado para commit anterior da branch; não usar para login ou dados reais porque a página ainda aponta para o backend Supabase de produção.
- Main agora contém o merge acima. Não houve deploy de produção, migração remota, login real ou teste com dados reais.
- Próximo bloco: revisar Dashboard e Rotina em branch nova sobre a main atual; reaplicar apenas alterações visuais comprovadas, sem copiar arquivos inteiros de branches divergentes. Consultar Apple HIG e Google Material 3 antes de cada bloco visual e registrar fontes/princípios.
- Prevenção de perdas continua adiada.


## 134. Bloco de cartões principais e refinamento visual da Rotina — 05/12/2026

- Criada branch limpa `integration/dashboard-routine-polish-mainline-20261205` sobre a `main` atual após merge #380 e atualização documental.
- Portado apenas o token global de cartões principais com degradê azul/violeta muito discreto (8%→2% da cor primária), mantendo cartões internos neutros, sem sombra e com raio derivado do cartão externo menos padding. A intenção é recuperar a identidade azul-violeta aprovada sem deixar todos os níveis saturados.
- Rotina: data de hoje em formato pt-BR, mês do calendário com apenas a primeira letra em maiúscula e duração do pop do checkbox ligada ao token global `--st-motion-base`.
- O histórico com avatar do usuário foi preservado; não foi copiado o trecho antigo da branch visual que removia avatares.
- Cache de `routine.js` invalidado por query key `ui=20261205`; app version e cache global não foram alterados. Checker atualizado para reconhecer a URL com query.
- Checkers de UI e Rotina atualizados com os contratos de superfície de cartões e datas/movimento.
- Referências consultadas: Apple HIG Layout (https://developer.apple.com/design/human-interface-guidelines/layout), Apple HIG Pickers (https://developer.apple.com/design/human-interface-guidelines/pickers), Google Material 3 (https://developer.android.com/develop/ui/compose/designsystems/material3). Aplicados hierarquia, superfícies tonais, adaptação e seletores legíveis.
- PR #381 criada e pronta para revisão. A primeira rodada de CI apontou que o checker de seletores esperava a URL antiga de `routine.js`; o código usa uma query key de cache, então o checker foi ajustado para aceitar URL versionada. Nova rodada de CI pendente. Nenhum deploy, login, migration ou alteração remota do Supabase.
- Próximo passo: revisar diff, executar CI e depois seguir para auditoria funcional separada da atribuição de modelos por perfil, sem copiar helper antigo sem validar permissões.
- Prevenção de perdas permanece adiada.


### Atualização do bloco 134 — 05/12/2026
- PR #381: https://github.com/AFSKY001/super-tudo/pull/381.
- Primeiro CI: login/session passou; build protegido falhou somente no checker de seletores por exigir `routine.js` sem query string. O teste foi corrigido para aceitar a URL versionada, sem relaxar os demais contratos.
- Commit do ajuste do checker: `5ad6c82606f1fa0de2195d862af644ef885a59a2`. Reexecutar CI no HEAD atual antes de qualquer merge.


## 135. Merge do Dashboard e refinamento visual da Rotina — 05/12/2026

- PR #381: https://github.com/AFSKY001/super-tudo/pull/381 — mesclada por squash após revisão do diff e confirmação de CI verde.
- Commit de merge: `1c086943ec186173b403abc38fb5bec5c1b3891b`; HEAD validado da PR: `768e5d4cf5e6420cb23a1d0455609f884633a8c8`.
- Entregue: cartões principais com degradê azul/violeta muito discreto baseado em token semântico; cartões internos neutros, sem sombra extra, com raio derivado do raio externo menos padding.
- Rotina: data de hoje legível em pt-BR, mês com apenas a primeira letra em maiúscula, animação do checkbox ligada ao token global de movimento e query key `ui=20261205` para invalidar cache de `routine.js`.
- Preservados avatares, histórico, navegação inferior, atribuições, permissões, sincronização, dados, Supabase, schema, RLS e migrations. Nenhuma regra de negócio foi alterada.
- Check runs do HEAD final: build protegido/Workers, Node.js 22, Node.js 24 e login/session restoration — todos **success**. O preview de build foi criado pelo Cloudflare; não foi feito deploy de produção nem teste autenticado com dados reais.
- Referências consultadas e registradas no design system: Apple HIG Layout e Pickers; Google Material 3. Princípios aplicados: hierarquia, superfícies tonais, adaptação e legibilidade.
- A PR antiga #369 continua divergente e não deve ser mesclada; PRs antigas #372/#375/#376 também não devem ser integradas em bloco. Reaplicar somente alterações isoladas e comprovadas sobre a main.
- Próxima frente: auditoria funcional da atribuição individual de modelos da Rotina por funcionário e dos estados de sincronização/persistência, usando os testes existentes e sem alterar backend ou permissões sem diagnóstico. Em paralelo, seguir a auditoria da identidade visual dos menus/submenus que ainda não receberam revisão, em blocos coerentes.
- Prevenção de perdas permanece adiada.

## Consolidação das PRs #369 e #382 — 05/12/2026

- Criada a branch de integração `integration/consolidated-ui-routine-20261205`, baseada diretamente na `main` (`dc2a8ec327edf520ef3aeda672b3fd1694c0aeb9`). A PR #369 não foi mesclada inteira porque seu histórico estava muito divergente; as alterações úteis foram reaproveitadas por comparação de três vias.
- `index.html` e `routine.js` receberam merge seletivo: alterações visuais, painel azul/violeta, notas, ícones SVG, histórico de Estoque, contratos de importação/conferência e telas da Rotina foram portados, preservando correções mais recentes da `main` em autenticação, sessão, perfil/foto, sincronização e navegação.
- A ponte `syncEmployeeProfileRoutineAssignments` já existia na PR #369 e é idêntica à implementação da #382; não foi duplicada. Foi incorporada a melhoria exclusiva da #382: snapshot e restauração de `routineOccurrences` quando o salvamento do cadastro falha, com verificação automatizada correspondente.
- `notes.js` e `avaliacao.html` já estavam iguais à versão atual da `main`; não foram sobrescritos. O workflow atual da `main` foi preservado para evitar reativar publicação em Worker antigo. O arquivo de continuidade histórico obsoleto da PR #369 não foi copiado.
- Foram portados/mesclados os testes de dashboard, navegação, notas, notificações, Rotina/calendário, sincronização, conferência e importação CSV. O build protegido continua sem publicar produção.
- Versão de integração definida como `3.75.65`; `package.json`, `package-lock.json`, `index.html` e `sw.js` alinhados.
- A identidade final segue azul-marinho `#111827`, superfícies `#1B2637`, azul `#315FCB`/`#8AB4F8` e violeta `#A99BFF`; vermelho fica restrito a erro e ações destrutivas. O experimento de vermelho como primário não foi adotado.
- **Validações pendentes nesta etapa:** CI completo, build protegido e inspeção visual da prévia. A prévia usa atualmente o endpoint Supabase de produção; não fazer login nem testes que gravem dados até haver ambiente Supabase de staging.
- **Segurança:** nenhuma migration/RLS, banco remoto, dado real ou Worker de produção foi alterado nesta consolidação. Não mesclar à `main` nem publicar a versão estável sem aprovação do usuário.

## Validação final da consolidação — 05/12/2026

- Branch atual: `integration/consolidated-ui-routine-20261205`; PR #383 em rascunho, baseada na `main`. Último commit validado antes desta atualização documental: `235c144d0f81dd6de2da14a80e06f2efca809ba2`.
- CI aprovado: build protegido; dashboard; navegação; identidade visual; avaliação pública; notificações; sincronização; hierarquia de setores; Rotina e calendário; pickers; receitas; notas; importação CSV/conferência; consistência de versão; cabeçalhos de segurança; auditoria de dependências; compatibilidade Node.js 22/24; teste Windows; login e restauração de sessão.
- A tela de Rotina do dia usa o cabeçalho e cartões de progresso/pessoas da versão integrada; o formulário de funcionário mostra os modelos apenas para acesso completo e filtra IDs de modelos que já não existem. A ponte de atribuição restaura também `routineOccurrences` em caso de falha no salvamento.
- CSS: identidade azul-marinho/azul/violeta preservada; superfícies de cartão vinculadas ao token de destaque; duplicações exatas de regras de Notas removidas; CSS legado `rot-task-detail-scroll` removido do shell e estilos atuais de Rotina mantidos no módulo próprio. Foto de perfil e controles de identidade preservados.
- O build de preview `c46b8506-0aa9-4a1b-9818-d02e8441bcc6` terminou com sucesso, mas foi iniciado antes de corrigirmos o `build_command` do trigger (estava vazio). **Não usar esse preview como versão atual.**
- Trigger de preview exclusivo da branch `integration/consolidated-ui-routine-20261205` atualizado em 05/12/2026 para `build_command: npm run build:protected` e `deploy_command: npx wrangler preview`. A próxima atualização desta branch gera uma prévia com `dist` recém-construído; o trigger de produção não foi alterado.
- O workflow marcou como ignorados os passos de deploy de produção; nenhum Worker de produção, migration/RLS, banco Supabase ou dado real foi alterado.
- **Segurança da prévia:** o app ainda referencia o endpoint Supabase de produção. A prévia serve para inspeção visual; não fazer login nem gravar dados até configurar/confirmar um Supabase de staging.
- PRs #369 e #382 permanecem sem merge; nenhum código foi apagado dos históricos antigos. Não mesclar a #383 à `main` nem publicar a versão estável sem aprovação do usuário.

## Prévia de desenvolvimento válida — 05/12/2026

- Build atual: `7daa8ba6-1720-4eaa-ae7f-c093b847c7c4`, commit `a6d14f95b2479eac6353e2dfa4b8cc21d6dc145f`, branch `integration/consolidated-ui-routine-20261205`. O build anterior `7b3e3f0c-e54a-44a6-9f66-af4cc41617a1` foi substituído por esta atualização documental.
- URL persistente da prévia: `https://integration-consolidated-ui-routine-20261205-super-tudo.josealissondos.workers.dev`.
- URL única desta implantação: `https://dd38856c-super-tudo.josealissondos.workers.dev`.
- Build confirmado nos logs: `npm run build:protected` executado; 19 arquivos em `dist`; `index.html` com 1.245.449 bytes; 7 scripts inline protegidos; Service Worker protegido; sem source maps; nenhum arquivo de projeto Supabase incluído.
- Deploy executado por `npx wrangler preview`, com resultado `Preview: integration/consolidated-ui-routine-20261205 (updated)`. Não foi usado `wrangler deploy`; o Worker está isolado em preview. O build antigo `c46b8506-0aa9-4a1b-9818-d02e8441bcc6` foi anterior à correção do comando e deve ser ignorado.
- Trigger de preview está limitado à branch de integração; `build_command` é `npm run build:protected` e `deploy_command` é `npx wrangler preview`. Exclusões de caminho `*.md` e `docs/**` evitam reconstruções em alterações somente documentais. O trigger de produção não foi alterado.
- CI do commit `a6d14f95b2479eac6353e2dfa4b8cc21d6dc145f` aprovado: build protegido, Node 22, Node 24, Windows, auditoria de dependências, árvore de dependências corrigida, login/sessão e Workers Builds.
- A prévia continua ligada ao endpoint Supabase de produção: somente inspeção visual, sem login e sem gravação. A validação funcional requer staging Supabase.



## 136. Revisão de segurança da ponte Cadastro → Rotina — 05/12/2026

- Na revisão da integração consolidada, foi identificado um caso que os testes anteriores não cobriam: uma atribuição criada manualmente no menu Rotina usa a origem `person-profile`; se o modelo tivesse sido criado a partir de um checklist, a sincronização do cadastro poderia encerrá-la ao remover o checklist do perfil.
- Correção inicial aplicada na branch: a sincronização passou a preservar `person-profile`. Na revisão seguinte (seção 137), também foi corrigida a origem `checklist-model`, pois ela representa atribuições manuais feitas diretamente pelo menu de checklists; a regra final encerra exclusivamente `employee-profile-model`.
- Teste de regressão atualizado para cobrir atribuição manual de modelo derivado de checklist, tanto ao remover uma seleção quanto ao limpar todas as seleções. Os testes continuam cobrindo remoção/reatribuição, preservação de histórico concluído, IDs inválidos, autorização e rollback.
- Arquivos alterados: `routine.js`, `scripts/check-routine.mjs` e este documento. Nenhuma alteração em autenticação, permissões, sincronização remota, schema, RLS, migration, Supabase ou produção.
- Validação automatizada da nova revisão: pendente de CI no novo HEAD. A prévia consolidada permanece apenas para inspeção visual; não usar login nem gravar dados enquanto o backend apontar para produção.
- Próximo passo: aguardar CI completo no HEAD atualizado e manter a PR em draft até validação visual aprovada e ambiente de staging isolado para testes funcionais.


## 137. Preservar atribuições feitas diretamente pelo menu de checklists — 05/12/2026

- Segunda revisão da ponte Cadastro → Rotina identificou que `rtAssignChecklistModel`, chamado pelo menu de checklists, cria atribuições com origem `checklist-model`. Essas atribuições são manuais e independentes do campo de seleção do cadastro do funcionário.
- Corrigido `syncEmployeeProfileRoutineAssignments`: agora encerra exclusivamente atribuições com origem `employee-profile-model`. Não encerra `person-profile`, `checklist-model` ou outras origens gerenciadas por fluxos independentes.
- Teste de regressão ampliado com atribuição manual via menu de checklists; verifica preservação ao remover uma seleção e ao limpar todas as seleções no cadastro.
- Arquivos: `routine.js`, `scripts/check-routine.mjs` e este documento. Sem alteração no Supabase, RLS, migrations, autenticação, produção ou dados reais.
- CI do novo HEAD pendente. PR #383 continua em rascunho até CI completo, revisão visual e staging Supabase isolado.


## 138. Foco de teclado unificado nos cartões de menu — 05/12/2026

- Revisão de Gestão, Ajustes e menus de módulos encontrou uma regra antiga `.reg-menu-tile:focus-visible` com azul primário. Pela especificidade CSS, ela prevalecia sobre o foco violeta global e deixava os cartões inconsistentes com os demais controles.
- Removida a regra local redundante. Todos os cartões de menu agora herdam o indicador global `button:focus-visible` (violeta, 2px, offset 2px), preservando foco visível, navegação por teclado e os estilos de hover/toque.
- Acrescentado contrato em `scripts/check-ui-standards.mjs` para impedir que o override local retorne e garantir o uso do foco global.
- Arquivos: `index.html`, `scripts/check-ui-standards.mjs` e este documento. Sem alteração funcional, autenticação, permissões, sincronização, Supabase, migrations ou produção.
- CI do novo commit pendente. A prévia continua somente visual enquanto usar o endpoint Supabase de produção.


## 139. Nome acessível completo nos cartões de menu — 05/12/2026

- Removido o `aria-label` redundante dos cartões de Ajustes e Registro. O atributo substituía o conteúdo visível como nome acessível e fazia leitores de tela perderem a descrição contextual do cartão.
- Os botões agora expõem seu texto interno (título + dica) como nome acessível; ícones decorativos e setas continuam ocultos da árvore de acessibilidade.
- Adicionado teste de contrato em `scripts/check-ui-standards.mjs` e documentada a regra no design system.
- Arquivos: `index.html`, `scripts/check-ui-standards.mjs`, `docs/UI-DESIGN-SYSTEM.md` e este documento. Nenhuma mudança em permissões, ações, autenticação, sincronização, Supabase ou produção.
- CI deste HEAD pendente. PR #383 permanece draft; a prévia só deve ser usada para inspeção visual sem login ou gravação enquanto apontar ao backend de produção.

## 140. Auditoria estrutural dos menus Gestão e Ajustes — 05/12/2026

- Retomada feita sobre a branch `integration/consolidated-ui-routine-20261205`, sem reaplicar commits antigos nem substituir arquivos inteiros.
- Regras obrigatórias relidas: `AGENTS.md` e `docs/UI-DESIGN-SYSTEM.md`.
- Ajustes: conferidos o agrupamento semântico (Conta, Preferências, Notificações, Ajuda, Administração e Sistema), o filtro de busca, o estado vazio acessível e a montagem dos cartões por `configMenuCard()`/grade compartilhada. Os cartões usam ícones SVG decorativos, título + descrição visíveis e ação no próprio botão.
- Dimensões de Ajustes confirmadas no CSS: mínimo de 82px e padding de 12px em telas maiores; 76px e 10px no breakpoint mobile. Espaçamento entre grupos e grade são próprios do layout, sem alterar o contrato global dos controles.
- Gestão e os demais menus reutilizam `.reg-menu-tile` e `.reg-menu-grid`; o contrato global de navegação mantém dimensões responsivas, foco compartilhado, hover/toque e movimento reduzido. O histórico do design system já registra a remoção dos overrides locais de superfície, toque e foco.
- Não foi encontrada, nesta leitura estática, uma regressão objetiva que justifique alterar espaçamentos, reduzir cartões ou adicionar overrides. Não foi feita mudança de código visual sem evidência de problema; isso evita criar mais uma camada CSS.
- O commit `b379e85c61a207a79bf4116b8bf7e7ec66b370e1` reforça o teste do foco violeta compartilhado, exigindo também `outline-offset: 2px`. Workflows associados ao commit: build/distribuição protegida, Node.js, auditoria/remediação de dependências, Windows e restauração de sessão — todos concluídos com sucesso.
- PR #383 permanece draft. Esta auditoria foi estática; não equivale a inspeção visual real em Android/Chrome e desktop, nos temas claro/escuro. A prévia continua apontando para o Supabase de produção: usar somente para inspeção visual, sem login ou gravação.
- Nenhuma alteração em autenticação, permissões, sincronização, banco, migrations, RLS, Supabase remoto ou Worker de produção.
- Próxima etapa: continuar a auditoria visual dos módulos/submenus que ainda não foram revisados, comparando o resultado real em celular e desktop. Se a prévia não puder ser validada visualmente com segurança, manter a PR em draft e avançar apenas em verificações estáticas/testes automatizados.
- Prevenção de perdas continua adiada.

## 141. Auditoria estática de Registro, Lançamentos e Estoque — 05/12/2026

- Revisados os renderizadores `rRegLaunchMenu()`, `rReg()`, `rRegLancMain()`, `rEstoque()` e os auxiliares de navegação/histórico.
- Os cartões de Lançamentos reutilizam `.reg-menu-tile`/ `.reg-menu-grid`, exibem título e dica, e retornam ao menu Registro por ação explícita. Os formulários e históricos usam os cabeçalhos e componentes compartilhados de Gestão.
- O Estoque consolida registros dos módulos de perdas/avarias/ruptura/vencimento, desperdício, transformação, requisições, lotes, pedidos, movimentações, produtos sem venda e conferências; mantém histórico individual por produto e ordena por data decrescente.
- Os dados dinâmicos apresentados no catálogo e histórico passam por `esc()`; as ações de abrir/voltar usam chave de produto em `dataset`, sem inserir HTML vindo diretamente do registro. O agrupamento evita unir produtos com códigos de barras/códigos conflitantes e evita duplicar eventos identificados.
- A busca do catálogo é normalizada para acentos/caixa e aplicada ao nome, código e código de barras. Ela é confirmada por `change` (não por `input`): preserva o foco durante a digitação porque a tela usa renderização completa; não foi alterada sem uma solução de busca incremental que preserve o cursor.
- O histórico de produto vazio informa que ainda não há registros importados; o catálogo vazio também comunica ausência de produtos. Não foi identificada falha reproduzível que justifique mudança funcional ou visual nesta leitura estática.
- Não houve alteração de código, dados, permissões, autenticação, sincronização, Supabase, migrations, RLS ou produção nesta etapa. Esta revisão não substitui teste visual/funcional em ambiente isolado.
- Próxima etapa: auditoria dos fluxos internos de Avaliações e Desempenho, especialmente cabeçalhos, estados vazios, filtros e cartões em telas estreitas; preservar a PR #383 em draft até staging e revisão visual segura.
- Prevenção de perdas continua adiada.

## 142. Auditoria de Avaliações e Desempenho — 05/12/2026

- Revisados os fluxos de avaliação interna e externa (renderizador de Avaliações, histórico, links públicos e avaliacao.html), além dos cálculos de Desempenho: agregação de Rotina/checklists/avaliações, índices por pessoa e mês, comparação por setor, estados sem dados e exportação CSV.
- O formulário externo mantém token obrigatório, aviso de anonimato, estados acessíveis de carregamento/erro/sucesso, perguntas obrigatórias, bloqueio de envio duplicado e possibilidade de tentar novamente após falha. A montagem das perguntas usa nós DOM e textContent, sem inserir texto de perguntas como HTML.
- Encontrada inconsistência objetiva no alvo de toque: a escala de respostas tinha 48px no padrão, mas uma regra mobile reduzia para 46px. Corrigido para manter 48px em telas estreitas.
- Reforçado scripts/check-public-evaluation.mjs com um contrato adicional para impedir que a regra mobile reduza as opções abaixo de 48px.
- Arquivos alterados nesta etapa: avaliacao.html e scripts/check-public-evaluation.mjs. Commits: 395e29cf9aabe2a4e9798f54139779377b2b2150 (correção) e 24963c095ee3b3c922b91f0724218518ece9486e (teste).
- CI iniciado para o novo HEAD; no momento do registro, os workflows de compatibilidade Node.js e distribuição protegida estavam em andamento. Confirmar conclusão verde antes de considerar a correção validada.
- Auditoria do Desempenho foi estática; não foi feito login nem teste de gravação na prévia porque ela continua apontando para o Supabase de produção. Não foram alterados dados, autenticação, permissões, sincronização, schema, RLS, migrations, Supabase remoto ou Worker de produção.
- PR #383 permanece em draft. Próxima etapa: conferir o resultado final do CI, seguir a revisão dos módulos restantes e realizar inspeção visual somente em ambiente seguro/staging.
- Prevenção de perdas continua adiada.

## 143. Rollback seguro na importação de planilhas de Conferências — 05/12/2026

- A auditoria dos fluxos de Conferências/Importações encontrou uma falha concreta em impXL(): os registros e o histórico da importação eram adicionados ao estado S antes de save(), mas a falha de persistência não restaurava o estado anterior.
- Corrigido com snapshot integral do estado antes da primeira mutação. Se save() falhar, as chaves atuais são removidas, o snapshot é restaurado e a interface informa que nada foi importado; o estado não fica pendente para um salvamento posterior. Em caso de sucesso, o comportamento e a confirmação existentes são preservados.
- Adicionado contrato em scripts/check-imports.mjs para exigir snapshot antes da mutação e restauração integral no ramo de falha. Esse script já faz parte de check:imports, executado pelo build protegido.
- Arquivos: index.html e scripts/check-imports.mjs. Commits da correção/teste: 812c7082851298aa9f37c22a36412de1b614caa7, 4483c517a3c9ac6b9299a45f93788b09958c8763 e ajuste de sintaxe 4f96269e7caa9a2a1f64f03f71d1c3fd9d488018.
- Conferidas as rotinas existentes de rollback para salvar/excluir conferências, excluir itens/listas, pedidos vinculados e salvar divergências. Os testes existentes cobrem restauração de estado, manutenção de rascunho e envio de notificações somente após persistência.
- O parser CSV já possui testes para BOM, delimitadores, aspas escapadas, campos multilinha, CRLF, aspas inválidas, duplicatas e impressão digital de arquivo/setor. Não foram alterados os critérios de importação nem os dados existentes.
- Workflow de push do commit final estava em andamento no momento do registro. A validação final depende do CI verde; não declarar a correção aprovada antes disso.
- Nenhum teste foi executado contra dados reais ou Supabase remoto. Não foram alterados autenticação, permissões, sincronização, schema, RLS, migrations ou Worker de produção. PR #383 continua draft.
- Próxima etapa: aguardar o workflow, então continuar a auditoria dos módulos restantes (Recebimento de frios, Equipamentos e rotinas administrativas), sem abrir a prévia para login/gravação enquanto usar o backend de produção.
- Prevenção de perdas continua adiada.

## 144. Retomada e reconciliação do estado GitHub — 05/12/2026

- Retomada feita a partir do repositório, sem reaplicar alterações anteriores. A branch de integração desta PR é `integration/consolidated-ui-routine-20261205`; a PR #383 permanece aberta em draft.
- Comparação atual contra `main`: branch com 39 commits à frente e 2 atrás; estado `diverged`. O diff reporta 26 arquivos, incluindo `index.html`, `routine.js`, `sw.js`, workflows, testes e documentação. **Não mesclar nem atualizar a referência da branch à força.** Antes de qualquer merge, reconciliar os dois commits novos da main e revisar especialmente os arquivos compartilhados/ofuscados.
- A PR #383 documenta consolidação de UI, Notas, Estoque e Rotina, com versão declarada 3.75.65 e build protegido anterior aprovado no commit de código informado no corpo da PR. Isso não substitui CI do HEAD atual nem teste funcional real.
- A documentação da própria branch já registra as etapas 142 (auditoria de Avaliações/Desempenho) e 143 (rollback de persistência na importação de Conferências). A correção de Avaliações manteve 48 px no alvo mobile; a correção de importação restaura o snapshot integral quando `save()` falha. Não repetir essas tarefas sem novo defeito reproduzível.
- Consulta de workflows/status para o commit `f976ee216355831f06062dca3b8d49a417977f7d` não retornou execuções nem status associados. Portanto, não declarar esse commit validado por CI. Confirmar o HEAD exato da PR e seus checks antes de avançar para integração.
- A PR #382 (atribuição de modelos de Rotina no cadastro) também permanece draft; o corpo descreve testes automatizados e preview, mas a prévia aponta para o Supabase de produção. Não autenticar, gravar, excluir ou testar dados nela.
- Não houve merge, deploy de produção, migration, alteração remota do Supabase, RLS, autenticação ou dados reais nesta retomada.
- Próximo passo seguro: obter o HEAD/checks atuais da PR #383, reconciliar os 2 commits de diferença com a main em branch limpa e só então continuar a auditoria dos módulos restantes (Recebimento de frios, Equipamentos e rotinas administrativas), com alterações pequenas por módulo e testes próprios.
- Prevenção de perdas continua adiada.

## 145. Revalidação do CI e auditoria de Equipamentos/Recebimento — 05/12/2026

- HEAD atual da PR #383: `f8d2eaf0444c73df953bd790ca6a3de29656102f`; base registrada pela PR: `dc2a8ec327edf520ef3aeda672b3fd1694c0aeb9`; main atual consultada: `7f618c86ebfc65589c84a10eced1c3db2d14ed64`.
- Os dois commits posteriores à base da PR alteram somente `docs/UI-REVIEW-2026-12-05.md`; não foi encontrada mudança de código na main que precise ser portada para `index.html` ou `routine.js`. A PR informa `mergeable=true`, mas permanece draft e não foi mesclada.
- CI consultado para o HEAD atual: seis workflows concluídos com sucesso — restauração de login/sessão, validação Windows da remediação, teste de remediação de dependências, auditoria de dependências, build protegido/distribuição e compatibilidade Node.js. Status combinado não retornou status adicionais; os workflows são a evidência disponível.
- Auditoria estática de Equipamentos: os limites configuráveis são usados por `tstat()` para classificar ideal/tolerável/risco; o fallback distingue congelados (-18/-12 °C) e resfriados (5/8 °C). `saveEq()` valida nome, valores numéricos e tolerável maior que ideal. O formulário de temperatura exige equipamento cadastrado e temperatura numérica para novo lançamento.
- Achado funcional que requer correção/teste isolado: `saveEq()` altera/adiciona o equipamento e limpa `V.eqe` antes de chamar `save()`, sem verificar o retorno. `delEq()` também remove o equipamento e ignora o retorno. A investigação posterior corrigiu a premissa sobre `save()`: ela retorna `false` quando a gravação de `S` no armazenamento local lança erro, mas **pode retornar sucesso mesmo quando a persistência da fila de sincronização falha**, porque `syncQueueChanges()` chama `syncPersist()`, retorna sem propagar `false`, e `save()` não verifica esse resultado. Assim, os fluxos de Equipamentos não devem ser corrigidos isoladamente antes de definir e testar o contrato transacional entre dados locais e fila de sincronização.
- Auditoria de Recebimento de frios: `newFrios()` cria uma ocorrência independente a partir do modelo `CK.rec`; `ckSaveRun()` exige responsável e pelo menos uma medição numérica, e o editor permite até três medições. O histórico exibe empresa, checklist, data e hora. Não foi identificado nesta leitura um defeito de validação que justifique alterar o fluxo.
- Inconsistência visual confirmada no Recebimento de frios: `rChRec()` usa o cabeçalho e o cartão de ação compartilhados, mas o resumo mensal ainda é um parágrafo simples via `frResumo()`, em vez do painel de três métricas `.launch-insight` já usado por Temperaturas e outras telas de Lançamentos. Próxima alteração visual deve mostrar mês atual, mês anterior e variação, mantendo a contagem atual baseada nas ocorrências `CK.rc`; adicionar teste de contrato antes de editar.
- Não houve alteração de código funcional nesta auditoria, nem acesso de login à prévia, gravação, alteração de dados, autenticação, permissões, Supabase, schema, RLS, migrations ou Worker de produção.
- Próximo passo: criar testes isolados de rollback para salvar/excluir Equipamentos e teste de contrato do resumo de Recebimento; corrigir somente após comprovar a semântica de `save()` e da fila de sincronização. Depois seguir para os demais módulos administrativos.
- Prevenção de perdas continua adiada.

## 146. Persistência central: falha silenciosa entre dados locais e fila de sincronização — 05/12/2026

- Continuação da auditoria de Equipamentos identificou que o risco é mais amplo que `saveEq()`/`delEq()`. A rotina global `save()` grava `S` em `localStorage` sob a chave ativa e, em seguida, chama `syncQueueChanges()`.
- `syncQueueChanges()` atualiza `syncMeta.queue` e chama `syncPersist()`. Quando `syncPersist()` falha, retorna `false` e ativa `syncStorageLoadFailed`, mas `syncQueueChanges()` apenas retorna sem propagar a falha. Como `save()` não verifica o retorno de `syncQueueChanges()`, pode retornar `true` apesar de a fila não ter sido persistida.
- Isso significa que o estado principal pode ter sido gravado localmente enquanto a operação necessária para sincronização não foi duravelmente enfileirada. A falha pode atingir vários módulos; por isso, não fazer um remendo exclusivo em Equipamentos nem alterar a semântica global de `save()` sem contrato e testes de regressão.
- Testes existentes relevantes: `scripts/test-sync-persistence.mjs` cobre a falha de `syncPersist()` e o bloqueio do envio à nuvem; `scripts/test-conference-save.mjs` e `scripts/test-conference-persistence.mjs` demonstram padrões de snapshot/rollback de estado e preservação de rascunho. Ainda falta um teste que conecte a gravação de `S`, a atualização da fila e o resultado observado por `save()`.
- Próxima etapa obrigatória: construir um teste isolado do contrato central com sucesso completo, falha ao gravar `S`, falha ao persistir `syncMeta`, sincronização desativada/sem identidade e falha durante restauração; definir como manter consistentes o valor anterior da chave principal, `S`, `syncMeta.queue` e `syncBaseline`. Só então implementar a menor correção central e adaptar `saveEq()`/`delEq()` com rollback e retenção do formulário em caso de falha.
- O resumo de Recebimento de frios continua como melhoria visual pendente, sem alteração funcional: antes de mexer nele, adicionar contrato visual para as três métricas (mês atual, mês anterior e variação) e manter a contagem baseada em `CK.rc`.
- Nenhum código foi alterado nesta etapa. Sem login à prévia, gravação de dados reais, acesso ou mudança no Supabase remoto, RLS, migrations, autenticação, permissões ou Worker de produção. PR #383 permanece em draft; não mesclar nem publicar.
- Prevenção de perdas continua adiada.

## 147. Rollback de persistência em Equipamentos — 05/12/2026

- Corrigidos `saveEq()` e `delEq()`: ambos agora guardam snapshot dos equipamentos antes da mutação e só atualizam a tela depois de `save()` confirmar a gravação local. Se `save()` retornar `false`, a lista anterior é restaurada; ao salvar/editar, `V.eqe` também é restaurado para manter o formulário aberto. Cancelar a confirmação de exclusão continua sem alterar dados.
- Criado `scripts/test-equipment-persistence.mjs` com sete cenários: rollback de edição, rollback de cadastro, rollback de exclusão, edição bem-sucedida, cadastro bem-sucedido, exclusão bem-sucedida e cancelamento. Adicionado `check:equipment` ao `package.json`/`build:deploy` e etapa explícita `Check equipment persistence rollback` ao workflow `.github/workflows/build-protected.yml`.
- A primeira execução do novo teste revelou apenas um erro no próprio harness (contexto da função de renderização); o simulador foi corrigido. Na execução final do HEAD `faa186140b2deac290d95c5d1665b849043abd3c`, o novo teste passou e os dois workflows — distribuição protegida e compatibilidade Node.js 22/24 — concluíram com sucesso.
- O workflow de distribuição terminou verde. `Deploy isolated test preview` foi ignorado pela condição da branch e `Deploy protected distribution to Cloudflare Workers` também foi ignorado pela condição de publicação manual em `main`; não houve preview nem deploy de produção.
- PR #383 permanece aberta em draft, `mergeable=true`; não foi mesclada. Nenhuma alteração em Supabase remoto, autenticação, permissões, RLS, migrations, dados reais ou Worker de produção.
- Observação mantida da seção 146: falha ao persistir a fila de sincronização é distinta de falha ao gravar `S`. O estado principal pode ficar salvo localmente enquanto o indicador de sincronização sinaliza erro; este ajuste de Equipamentos restaura o estado somente quando a gravação local falha (`save() === false`), sem desfazer dados que foram salvos localmente apenas porque a sincronização está pausada.
- Próxima etapa: contrato visual para o resumo de Recebimento de frios (mês atual, mês anterior e variação), seguido da revisão dos outros módulos administrativos. Manter a PR em draft até inspeção visual segura e staging; não abrir a prévia conectada ao Supabase de produção para login/gravação.
- Prevenção de perdas continua adiada.

## 148. Resumo visual de Recebimento de frios — 05/12/2026

- O resumo de `rChRec()` deixou de ser um parágrafo simples e passou a usar o componente compartilhado `.launch-insight`, sem cartão externo redundante. Exibe três métricas: ocorrências do mês atual, ocorrências do mês anterior e variação absoluta/percentual.
- A contagem continua usando `frCount()` e, portanto, apenas ocorrências salvas de Recebimento (`rc` e não `nw`) em `CK`. A comparação calcula corretamente a virada de ano; quando o mês anterior não tem registros, a terceira métrica informa que não há base anterior, sem dividir por zero.
- Removido o parágrafo que envolvia o painel de métricas, evitando HTML inválido e preservando a navegação para Histórico e o cartão de orientação.
- Criado `scripts/check-chilled-receiving-summary.mjs` com contrato estrutural e teste runtime para mês atual/anterior, variação percentual, ausência de base anterior e montagem do painel. Incluído como `check:chilled-receiving` em `package.json`, `build:deploy` e no workflow `build-protected.yml`.
- HEAD de código/documentação antes deste checkpoint: `afd7c9b9630fcec576e1ac450a9f2f4df81ede86`. Os dois workflows do HEAD terminaram com sucesso: distribuição protegida e compatibilidade Node.js 22/24. Dentro da distribuição, os testes `Check equipment persistence rollback` e `Check chilled receiving monthly summary` passaram; build protegido e verificação da distribuição também passaram.
- `Deploy isolated test preview` e `Deploy protected distribution to Cloudflare Workers` foram ignorados pelas condições do workflow. Não houve publicação de preview, deploy de produção, merge ou gravação em Supabase. PR #383 permanece aberta em draft e `mergeable=true`.
- Próxima etapa: seguir a auditoria dos demais módulos administrativos e preparar inspeção visual em staging isolado; não usar a prévia conectada ao Supabase de produção para login ou gravação.
- Prevenção de perdas continua adiada.

## 149. Retomada de 06/12/2026 — estado do PR e validação do HEAD

- Retomada feita diretamente do GitHub. PR #383 continua aberta, em draft, com `mergeable=true`, base `main` e HEAD `262fc1745ecf94030c50941c55b6b8b26e1e2bff`. Não houve merge nem publicação.
- CI consultado para esse HEAD: seis workflows concluídos com sucesso — auditoria de dependências, remediação de dependências, validação Windows, compatibilidade Node.js, build protegido/distribuição e restauração de login/sessão.
- Comparação atual com `main`: branch divergente, 56 commits à frente e 2 atrás. Os dois commits exclusivos da `main` desde a base comum alteram somente `docs/UI-REVIEW-2026-12-05.md`; não há alteração de código a portar nesse intervalo. Os commits são `78fa17db71489eabd92dc624eaafb7e486b08b7a` e `7f618c86ebfc65589c84a10eced1c3db2d14ed64`. Não fazer merge/rebase automático nem mover a referência da branch; preservar o histórico da PR e avaliar a documentação separadamente.
- A PR contém 28 arquivos alterados. Os blocos recentes das seções 147–148 (rollback local de Equipamentos e resumo mensal de Recebimento de frios) estão presentes. O CI mais recente não indica regressão nesses contratos.
- A documentação de continuidade termina na seção 148; esta seção registra a retomada e o estado confirmado em 06/12. A próxima frente continua sendo auditoria dos módulos administrativos restantes, com foco em fluxos, estados vazios, persistência local e consistência visual. Antes de editar qualquer módulo, ler o código-fonte e os contratos aplicáveis; não inferir defeito apenas pela aparência ou por busca textual.
- Limite de segurança mantido: a prévia continua conectada ao endpoint Supabase de produção; não fazer login, gravações ou exclusões nela. Nenhuma migration/RLS, dado real, autenticação, permissão, Supabase remoto ou Worker de produção foi alterado nesta retomada.
- PR #383 permanece em draft. Não mesclar à `main` nem publicar a versão estável sem aprovação explícita e validação visual/funcional em ambiente seguro.
- Prevenção de perdas continua adiada.

## 150. Ficha Técnica de Receitas, correção de auditoria e reconciliação documental — 06/12/2026

- Implementação visual da Ficha Técnica em routine.js: cabeçalho usa .launch-title e o SVG já registrado em REG_MENU_ICON_PATHS; cartão Nova ficha técnica mantém .launch-card/.launch-primary/.launch-plus/.launch-info; lista recebe .launch-insight com três métricas (receitas cadastradas, ingredientes cadastrados e média por ficha), inclusive no estado vazio, e data da última atualização quando disponível.
- Não foram alterados permissões, validação, estrutura de dados, salvamento, edição, exclusão, ordenação ou integração com o renderer central. O checker scripts/check-recipes.mjs agora protege o cabeçalho SVG, os três indicadores e a presença do resumo no estado vazio.
- Versão do app alinhada para 3.75.66 em package.json, package-lock.json, APP_VERSION/APP_HIST e URLs dos módulos em index.html, além do CACHE_NAME em sw.js. docs/UI-DESIGN-SYSTEM.md também foi alinhado à versão e ao texto exigido pelo contrato de interface.
- Build protegido do HEAD 17f4b3ccf6507dbfc29b61bba618748ce8629d0a terminou com sucesso (workflow 47640384222). Os checks de UI, versão, segurança, sincronização, dashboard, navegação, Rotina, Receitas, Notas, importações e demais contratos passaram; o build protegido e a verificação da distribuição passaram. Preview isolado e deploy de produção foram ignorados. Não houve publicação.
- O primeiro conjunto de workflows após o incremento de versão revelou uma falha documental preexistente: o design system dizia “O menu Gestão e Ajustes” enquanto o contrato exigia “Menus Gestão e Ajustes”. A documentação foi corrigida; no build seguinte, check-ui passou.
- A auditoria Parte 6 foi reavaliada diretamente contra o roteamento real. estoque (rEstoque), mov (rMov) e semv (rSemv) são rotas independentes em RSEC, não quatro telas genéricas do mesmo molde de Lançamentos. A Ficha Técnica, ao contrário, é uma extensão de Lançamentos registrada por routine.js e bridge.rRegLanc. Não adicionar botão de criação ao histórico de Estoque nem forçar resumo sem entender os fluxos de Movimentação e Produtos sem venda.
- A main tinha dois commits documentais posteriores à base da PR, causando conflito em docs/UI-REVIEW-2026-12-05.md. O conteúdo atualizado da main foi preservado integralmente nesse arquivo; a correção desta sessão foi movida para docs/UI-VISUAL-AUDIT-2026-12.md. PR #383 voltou a indicar mergeable=true; permanece aberta em draft.
- HEAD mais recente ao registrar esta seção: fffcd4f6ecdea90298e7811adaedc0945a4313a0. Comparação: 68 commits à frente e 2 atrás da main. O CI foi iniciado novamente para esse HEAD; o teste de remediação de dependências já concluiu com sucesso e os demais workflows ainda estavam em execução. Não declarar aprovação total até consultar os checks finais desse SHA.
- Próxima frente: auditoria separada de rEstoque, rMov e rSemv, começando pelo fluxo de Movimentação e pelos dois botões “+” (importação universal e registro manual de entrega de etiqueta). Preservar a função distinta de cada ação; não remover nem misturar ações sem validar o fluxo completo. Depois revisar a tela de comparação/importação citada na auditoria original, localizando sua rota real antes de editar.
- Nenhum acesso de gravação à prévia, Supabase remoto, migrations, RLS, autenticação, permissões, dados reais ou Worker de produção foi feito. Prevenção de perdas continua adiada.


## 151. Correção da retomada: Ficha Técnica de Receitas — 06/12/2026

- Correção de escopo: a solicitação de continuidade referia-se à **Ficha Técnica de Receitas** da Padaria, extensão de Lançamentos implementada em `routine.js`. A auditoria de Movimentação registrada na primeira versão desta seção foi iniciada por interpretação equivocada e **não deve ser tratada como trabalho solicitado nem como diagnóstico confirmado**. Nenhuma alteração funcional foi feita em Movimentação.
- Estado visual confirmado no código da branch: cabeçalho `.launch-title` com SVG registrado em `REG_MENU_ICON_PATHS`; cartão Nova ficha técnica; painel `.launch-insight` com receitas cadastradas, ingredientes cadastrados e média por ficha, inclusive no estado vazio; lista de fichas com edição e exclusão. O renderer é ligado por `bridge.rRegLanc`.
- O checker `scripts/check-recipes.mjs` existe e está integrado em `check:recipes`, `build:deploy` e no workflow protegido. Ele cobre normalização/validação, campos da ficha, limite de 14 ingredientes, integração com Lançamentos, SVG, três métricas e estado vazio.
- A versão do app está em `3.75.67`; a padronização visual da Ficha Técnica foi registrada como `3.75.66`. A mudança posterior de `3.75.67` separou o botão de entrega manual de etiquetas da importação universal em Movimentação.
- **Pendência funcional identificada nesta retomada:** `recipeSave()` altera/adiciona o registro em `S.log.receitas`, limpa `V.recipeDraft` e chama `save()` sem verificar o retorno. `recipeDelete()` remove a ficha e também ignora o retorno de `save()`. Em falha de persistência local, pode haver perda do rascunho ou exclusão em memória sem confirmação. O checker atual não testa esses cenários de falha/sucesso para salvar, editar e excluir.
- Próxima etapa correta: criar testes isolados para cadastro, edição e exclusão com sucesso e com `save() === false`; implementar snapshot/rollback restrito à Ficha Técnica, preservando o rascunho e a confirmação de exclusão em caso de falha; integrar os testes ao build protegido e executar CI. Não alterar permissões, validação, estrutura dos dados nem sincronização global.
- PR #383 permanece aberta em draft; o HEAD consultado é `ff1307998b9409b975bf2fe55d95c8e367536b8b`, com seis workflows ainda em andamento no momento da consulta. Não considerar o HEAD validado até todos terminarem. Não mesclar nem publicar produção.
- Nenhum login ou gravação na prévia, alteração de Supabase remoto, migrations, RLS, autenticação, permissões, dados reais ou Worker de produção foi feito nesta retomada. A prévia continua ligada ao endpoint Supabase de produção; somente inspeção visual é permitida.
- Prevenção de perdas continua adiada.


## 152. Rollback local de cadastro/edição/exclusão da Ficha Técnica — 06/12/2026

- A retomada confirmou a pendência da seção 151: `recipeSave()` limpava o rascunho antes de verificar o retorno de `save()`, e `recipeDelete()` removia a ficha sem rollback em caso de falha local.
- Corrigido em `routine.js`: salvar e editar agora guardam snapshot de `S.log.receitas`; se `save()` retornar `false`, restauram a lista, preservam o mesmo rascunho com os valores preenchidos, atualizam a tela e informam a falha. Em sucesso, fecham o formulário como antes.
- Corrigido excluir: a lista é fotografada antes da remoção; se `save()` falhar, a ficha é restaurada e o usuário recebe aviso de que nenhum dado foi removido. Cancelar a confirmação continua sem mutação.
- Criado `scripts/test-recipe-persistence.mjs` com sete cenários: cadastro falhando, edição falhando, cadastro bem-sucedido, edição bem-sucedida, exclusão falhando, exclusão bem-sucedida e cancelamento. `check:recipes` agora executa o checker visual/validação existente e o novo teste de persistência; o build protegido já chama `check:recipes`, portanto não foi necessário duplicar etapas no workflow.
- Commits: correção `56781ceb05717039adc46d84c091fc6e59aaf86a`; teste `1e8394afd286d42137ba347d1a6b37eb1771f64f`; integração ao script `7d8731be057dc3b7c686b125e837d949b653bc28`.
- HEAD da PR #383 após integração: `7d8731be057dc3b7c686b125e837d949b653bc28`; PR continua draft e `mergeable=true`. Os seis workflows desse HEAD foram iniciados e ainda estavam pendentes/em andamento no momento do registro. Não declarar aprovação até todos terminarem.
- Escopo mantido: nenhuma mudança em permissões, validação, modelo de dados, sincronização global, Supabase remoto, migrations, RLS, autenticação, dados reais ou Worker de produção. Nenhum login/gravação na prévia conectada ao Supabase de produção. Sem merge ou publicação.
- Prevenção de perdas continua adiada.


## 153. Revalidação do teste de persistência de Receitas — 06/12/2026

- A primeira execução de `check:recipes` após adicionar o teste de persistência falhou por defeito no harness: `recipeList()` tentava acessar `this.S`, mas a função extraída e executada em VM não recebia esse `this`. O checker visual/validação de receitas passou antes desse erro; não foi uma falha da lógica de produção.
- O harness foi corrigido para fechar sobre o estado compartilhado (`S.log.receitas`) em vez de depender de `this`. A leitura atual de `scripts/test-recipe-persistence.mjs` confirma essa correção.
- O contrato de versão foi alinhado para `3.75.68` em `package.json`, `package-lock.json`, `sw.js` e `docs/UI-DESIGN-SYSTEM.md`; a verificação direta do texto confirma a baseline e o contrato dos campos presentes no design system.
- HEAD de código consultado após a correção: `d67a0645045e631fc0081925a8f7fe57e6c9336f`. Validação concluída com sucesso: `Prepare deployment distribution` (incluindo `check:recipes`, build protegido e verificação da distribuição), Node.js 22/24, auditoria de dependências, remediação de dependências e login/restauração de sessão. O job Windows foi cancelado pela execução concorrente; foi solicitado rerun apenas desse job (`146056980304`), ainda aguardando resultado. Portanto, os testes de Receitas e o build protegido passaram; a matriz completa só fecha após o job Windows.
- PR #383 permanece aberta em draft e `mergeable=true`; não houve merge, preview novo ou deploy de produção. A versão estável e a `main` permanecem intactas.
- Escopo continua limitado à persistência local da Ficha Técnica; sem alteração de permissões, schema, RLS, autenticação, Supabase remoto, dados reais ou Worker de produção. A prévia ligada ao Supabase de produção não deve ser usada para login/gravação.
- Prevenção de perdas continua adiada.


## 154. Fechamento validado de Receitas e retomada da auditoria administrativa — 06/12/2026

- Fechamento da matriz CI do HEAD de código `d67a0645045e631fc0081925a8f7fe57e6c9336f`: os seis workflows terminaram com sucesso, inclusive Windows após rerun do job `146057574420`. Windows concluiu setup do Node, instalação exata do lockfile, auditoria de dependências e teste do shim de comando npm.
- O log do job de distribuição confirma `npm run check:recipes` executado no build protegido. Checker de Receitas passou e os sete cenários de persistência passaram: falha/sucesso de cadastro, falha/sucesso de edição, falha/sucesso de exclusão e cancelamento da confirmação. Build protegido e verificação da distribuição também passaram.
- `save()` foi inspecionado diretamente em `index.html`: retorna `true` após persistência local e enfileiramento de sincronização; retorna `false` quando o armazenamento local falha. Portanto, o contrato de rollback usado em `recipeSave()` e `recipeDelete()` corresponde ao retorno real da aplicação. Falha posterior de sincronização remota não deve desfazer dados já salvos localmente.
- PR #383 permanece aberta em draft, mergeable=true; HEAD documental atual `b5e3e4b63e75fc5209772323f46a08d85cc04ee3`. O código validado é o HEAD `d67a0645045e631fc0081925a8f7fe57e6c9336f`; commits posteriores nesta sequência alteraram somente a documentação de continuidade. Não houve merge, deploy, preview, login ou gravação em Supabase.
- Comparação atual da branch com `main`: divergente, 97 commits à frente e 2 atrás. Os dois commits exclusivos de `main` continuam sendo os commits documentais descritos na seção 149; não fazer merge/rebase automático nem mover a branch. A PR continua em draft aguardando inspeção visual segura e staging isolado.
- Próxima etapa retomada do roteiro anterior: auditoria separada das rotas administrativas reais `rEstoque`, `rMov` e `rSemv`, começando por `rEstoque`. Mapear leitura, filtros, detalhes, edição/exclusão, persistência local, sincronização e estados vazios antes de propor alterações. Não aplicar um molde comum a rotas diferentes.
- Segurança: a prévia continua conectada ao endpoint Supabase de produção; não fazer login, gravação ou exclusão nela. Nenhuma alteração em Supabase remoto, migrations, RLS, autenticação, permissões, dados reais ou Worker de produção. Prevenção de perdas continua adiada.


## 155. Auditoria e correção inicial de Estoque — versão 3.75.69 — 06/12/2026

- Retomada da auditoria das rotas administrativas, iniciando em `rEstoque`. A rota é uma consulta consolidada do histórico, não um cadastro independente: agrega registros de `S.log` (Desperdício, Ruptura, Vencidos com/sem troca, Avariados com/sem troca, Perdas de perecíveis, Transformações, Requisições, Lotes, Pedidos para prateleira e Empilhamento/organização), além de itens de `S.semvB`, `S.movB`, `S.conf` e `S.pdc`. Mantidos os fluxos separados; nenhum botão de cadastro foi adicionado ao histórico.
- Defeito confirmado em `stockBuildCatalog()`: os campos de quantidade e preço usavam operador `||`, descartando o valor numérico zero como se fosse ausência. Corrigido para `??` em `record.q ?? record.quantidade` e `record.preco ?? record.pv`, preservando zero sem alterar os demais campos ou as fontes.
- Criado `scripts/test-stock-catalog.mjs` com três cenários: quantidade/preço zero permanecem visíveis; registros com mesmo código são consolidados e mantêm histórico de fontes diferentes; nomes iguais com códigos diferentes permanecem como produtos separados. Criado `check:stock` e incluído tanto em `build:deploy` quanto como etapa explícita do workflow protegido `.github/workflows/build-protected.yml`.
- Versão alinhada para `3.75.69` em `package.json`, `package-lock.json`, `index.html` (APP_VERSION, APP_HIST e query strings dos módulos), `sw.js` e `docs/UI-DESIGN-SYSTEM.md`.
- Validação do HEAD `99f280d3763da29217468ee093ff130b9b8a061b`: os seis workflows concluíram com sucesso — Windows, Node.js 22/24, build protegido/distribuição, auditoria de dependências, remediação de dependências e login/restauração. A etapa explícita `Check stock catalog history and zero-value fields` passou; `Build protected Cloudflare distribution` e verificação da distribuição também passaram. Os três cenários do catálogo passaram.
- PR #383 permanece aberta em draft e `mergeable=true`; não houve merge, preview, deploy de produção ou gravação no Supabase. A comparação com `main` segue divergente, com os dois commits documentais exclusivos de `main`; não fazer merge/rebase automático.
- Próxima etapa: continuar auditoria de `rEstoque` para verificar identidade/mesclagem de produtos, deduplicação de eventos, datas e segurança de exibição; depois auditar `rMov` e `rSemv` separadamente. Nenhuma outra alteração funcional foi feita nesta etapa.
- Nenhum login/gravação na prévia conectada ao Supabase de produção, migrations, RLS, autenticação, permissões, dados reais ou Worker de produção. Prevenção de perdas continua adiada.

## 155. Auditoria do catálogo e histórico de Estoque — 06/12/2026

- rEstoque foi confirmado como tela de consulta: lista de produtos com busca por nome/código/EAN e detalhe de histórico agregado por produto. Não foi criado botão de cadastro, pois não existe fluxo de criação nessa tela.
- Corrigido stockBuildCatalog em index.html: quantidade e preço usam nullish coalescing na montagem dos detalhes, preservando zero. A deduplicação de eventos sem ID passou a considerar quantidade, motivo, lote, validade, tipo, destino, estoque, custo unitário/total, preço e loja; eventos distintos deixam de ser fundidos apenas por compartilharem produto/data.
- A deduplicação continua reconhecendo a mesma ocorrência de Produtos sem venda e sua conferência, pois ambas mantêm os mesmos dados de origem. Agrupamento por código e separação de nomes iguais com códigos diferentes foram preservados.
- Criado scripts/test-stock-catalog.mjs com sete cenários: quantidade/preço zero, agrupamento por código entre módulos, nomes iguais com códigos diferentes, zero versus quantidade ausente, preços diferentes, deduplicação importação/conferência e catálogo vazio. check:stock foi integrado ao build:deploy e ao workflow protegido.
- Versão alinhada em 3.75.70 em package.json, package-lock.json, APP_VERSION/APP_HIST, URLs dos scripts, CACHE_NAME do Service Worker e docs/UI-DESIGN-SYSTEM.md.
- CI no HEAD de código a517dbed4b0868674f43a3bd1123bb105f11e14a: build protegido, check:stock, check:recipes, check:movement, check:ui, check:version e demais contratos passaram; Node.js 22/24, Windows, login/sessão, auditoria de dependências e teste da árvore corrigida passaram. Deploy de preview e produção foram ignorados.
- A documentação visual de Estoque foi atualizada em docs/UI-VISUAL-AUDIT-2026-12.md. A inspeção visual manual Android/Chrome continua pendente; não usar a prévia conectada ao Supabase de produção para login ou gravações.
- PR #383 continua aberta em draft e mergeable=true. O código validado permanece em a517dbed4b0868674f43a3bd1123bb105f11e14a; o commit de documentação posterior não alterou código. Não mesclar nem publicar sem aprovação explícita.
- Próxima frente: auditar rSemv() (Produtos sem venda), começando pelo fluxo de importação, comparação entre listas, exclusão e conferência. Preservar os históricos de totais e validar deduplicação antes de qualquer alteração.
- Prevenção de perdas continua adiada.


## 156. Auditoria inicial de Produtos sem venda — correções de rollback — 06/12/2026

- Retomada a partir da seção 155, com inspeção de `rSemv()`, importação, conferência, exclusão de listas/produtos e histórico.
- Defeitos confirmados em `index.html`:
  - `semvStateSnapshot()` era declarada `async`, embora só fizesse cópia síncrona; os três fluxos de importação/exclusão chamavam sem `await`, portanto o rollback recebia uma Promise em vez do snapshot e não restaurava os dados.
  - `semvDelLista` tinha declaração duplicada `async async function`, sintaxe inválida no script.
- Correções feitas na branch de integração:
  - Tornado `semvStateSnapshot()` síncrona, compatível com todos os chamadores existentes.
  - Corrigida a declaração de `semvDelLista` para um único modificador `async`.
  - Atualizado `scripts/test-semv-persistence.mjs` para preservar o prefixo `async function` ao extrair funções para o VM, validar as declarações e montar o código de teste com quebras de linha reais. O harness anterior descartava o prefixo assíncrono e não exercitava corretamente o código de produção.
- Arquivos alterados: `index.html` e `scripts/test-semv-persistence.mjs`.
- Commits desta correção: `ab887641edb25b8a624796c0b0b2400418bb8c82` (código); `6d71c36e22689b6ec29e46fbdc4b5d0def92c40b`, `d57d25c14f9590c9f7dd16644ac13c707864ef37`, `f05199136ff4be1604d55904d474f0c78179d173`, `ee7c4a4485808c541c5f99009aebf99be087cbd7` e `dea8300642dc597bf2abe8fb55a725f441eb47e3` (ajustes sucessivos do harness; manter rastreabilidade).
- Verificação direta do HEAD: não há mais `async async function semvDelLista`; existe uma única declaração `async function semvDelLista`; `semvStateSnapshot()` agora é síncrona. O teste cobre nove cenários de importação, substituição de códigos entre listas, preservação de totais históricos, exclusão com rollback, conferência com rollback e cancelamento.
- CI: workflow de compatibilidade Node.js foi enfileirado no HEAD `dea8300642dc597bf2abe8fb55a725f441eb47e3`; aguardar resultado e confirmar que o build protegido executou `check:semv`. Não declarar validação automatizada concluída até o resultado.
- Não houve merge, deploy, login/gravação na prévia, alteração remota de Supabase, migrations, RLS, autenticação, permissões, dados reais ou Worker de produção. Prevenção de perdas continua adiada.
- Próximo passo: confirmar CI e corrigir eventuais falhas do harness; depois concluir auditoria de `rSemv()` (identidade de produto/códigos duplicados, assinatura de reimportação, totais e consistência do histórico). Em seguida auditar `rMov()` separadamente, sem misturar fluxos.


### Atualização da seção 156 — diagnóstico do primeiro CI e correção do harness

- O primeiro CI do teste novo falhou antes de executar os cenários: o próprio arquivo `scripts/test-semv-persistence.mjs` tinha erro de sintaxe na montagem do código VM (string de origem sem fechamento). Os sete testes de catálogo de Estoque passaram antes dessa etapa; Node 22 e 24 falharam no mesmo ponto.
- Corrigido o fechamento da string de montagem em commit `dba6e0cf31066d153e78a2b81f82a873591bc708`. A correção é somente no harness; a correção funcional de `index.html` permanece em `ab887641edb25b8a624796c0b0b2400418bb8c82`.
- Aguardar novo CI no HEAD posterior ao commit `dba6e0c`; ainda não há aprovação confirmada. Não mesclar nem publicar enquanto o teste não passar.


### Fechamento da validação automatizada da seção 156 — 06/12/2026

- Corrigidas duas asserções do checker de importação: o código de produção está ofuscado e usa escapes `\\x20` na string literal; o padrão anterior procurava barras invertidas extras e não correspondia ao texto real. Não foi necessário alterar a lógica funcional para corrigir essa falha.
- Commit do ajuste final do checker: `a4fb1b34ea8fd9b0549f9bb645ee1142cd3abef5`.
- CI do HEAD `a4fb1b34ea8fd9b0549f9bb645ee1142cd3abef5` aprovado:
  - Build protegido: sucesso; todos os contratos executados, inclusive `check:semv`, Estoque, Receitas, Movimentação, Rotina, sincronização, Notas, UI e Service Worker.
  - Node.js 22 e 24: sucesso.
  - Windows: sucesso.
  - Auditoria de dependências e teste da árvore corrigida: sucesso.
  - Login/restauração de sessão: sucesso.
  - `check:semv`: nove cenários aprovados, cobrindo rollback e sucesso de importação, exclusão de lista/produto, preservação de totais históricos, conferência, rascunho e cancelamento.
- Build protegido e distribuição verificados; passos de deploy isolado e produção foram ignorados. Não houve publicação, merge, login/gravação na prévia, nem alteração de Supabase.
- PR #383 permanece aberta em draft. A versão estável/main não foi alterada.
- Próximo passo: completar revisão de borda de `rSemv()` — duplicidade de códigos dentro da mesma planilha, assinatura de reimportação e identidade na exclusão de produto — antes de avançar para a auditoria funcional de `rMov()`.


## 157. Rollback de Movimentação e robustez da exclusão de Produtos sem venda — 06/12/2026

- Produtos sem venda: `semvDelItem` passou a comparar `String(item.c)` com `String(code)` na lista e na conferência. Isso evita falha ao excluir registros legados cujo código esteja armazenado como número enquanto o botão envia texto.
- Adicionado cenário de regressão para exclusão de código numérico legado; o teste de Produtos sem venda agora cobre 10 cenários (o log da rodada anterior reportou 9 antes da inclusão do cenário adicional).
- Movimentação: identificado que importação e classificação alteravam `S.conf`/`S.movB` antes do `save()`; em falha local, o estado em memória ficava alterado sem persistência.
- Criados `movStateSnapshot()`, `movRestoreState()` e `movCommitImport()`. A importação universal agora delega a gravação a esse helper; se `save()` falhar, restaura conferências e fila manual, avisa que nada foi alterado e renderiza o estado recuperado.
- Extraída a classificação para `movClassifyItem()`; a função de interface `movClass()` encaminha para ela. A classificação também restaura o lote de origem e a fila de conferências em falha de salvamento. Metadados de remarcação (arquivo original/data) continuam preservados.
- Criado `scripts/test-movement-persistence.mjs` e integrado ao comando `check:movement`/build protegido. Cinco cenários runtime aprovados: rollback de importação, separação de Entrada/Preço/MAN em sucesso, rollback de classificação, classificação bem-sucedida preservando metadados e item inexistente sem gravação. O checker visual/layout existente manteve as 12 verificações.
- Commits de Movimentação: `ddfc74b90359918c623b1e428728ea5367bcfc33` (snapshot/import rollback), `d2dd0de37419887c37199cab4ee876880ac7f0d0` (extração da classificação), `3dcec7aec9fd2e2c16a1bd03419b2d178b8ab2cd` (teste), `b60b281606fc3cb379bb4f8c63ddfb2335232315` (integração no package), `2669dbd158c71750be9847a107a5f16838a8aa21` e `c29c40f51e018004e8a70b475b1788072ab758c3` (correções do harness de teste).
- CI do HEAD `c29c40f51e018004e8a70b475b1788072ab758c3`: build protegido aprovado, Node.js 22/24 aprovados, auditoria de dependências, teste de remediação e login/sessão aprovados. Windows ainda estava em execução na última consulta; aguardar conclusão antes de considerar CI totalmente verde.
- O build validou todos os contratos do projeto, incluindo `check:semv`, `check:movement`, Estoque, Receitas, Rotina, sincronização, Notas, UI e Service Worker. Deploy de preview e produção foram ignorados; sem merge, sem publicação, sem acesso de escrita ao Supabase.
- PR #383 continua em draft; `main` e produção não foram alteradas. Prevenção de perdas continua adiada.
- Próxima etapa: concluir CI Windows; revisar assinatura/duplicidade de importação e os fluxos de conferência associados a Movimentação, sem misturar os módulos. Depois executar uma revisão integrada e atualizar este documento novamente.


### Fechamento final da CI e próxima pendência — 06/12/2026

- Windows concluiu com sucesso no HEAD de código `c29c40f51e018004e8a70b475b1788072ab758c3`.
- Após o checkpoint documental, a PR #383 executou novamente a CI no HEAD `d6e08737d0d4d3bfa5ba0132508e030b59ff275f`: build protegido, Node.js 22/24, Windows, auditoria/teste de dependências e login/sessão concluídos com sucesso.
- No build do HEAD documental, `Deploy isolated test preview` e `Deploy protected distribution to Cloudflare Workers` foram explicitamente `skipped`. Nenhuma publicação foi feita.
- Nova observação para a continuação: o botão manual “Entrega de etiqueta” usa `movEntSave()` → `addL()`, o caminho genérico de lançamentos. `addL()` limpa o estado do formulário e chama `save()` sem tratar o retorno. Auditar especificamente esse caminho e os efeitos de `afterNew()/notifyAdm()` antes de decidir uma correção; não alterar o comportamento genérico de todos os formulários sem cobertura de regressão.
- A próxima etapa é testar a persistência da entrega manual de etiqueta em sucesso/falha/cancelamento e preservar o rascunho se o armazenamento local falhar. Depois revisar a consistência da conferência de Entrada/Preço, deduplicação de importações e atualizar os contratos.

## 158. Continuação da auditoria de identidade e deduplicação de Estoque — 06/12/2026

- Retomada a partir do conteúdo atual da branch e da PR #383, sem presumir que o checkpoint antigo de Movimentação ainda era a próxima tarefa.
- Revisados diretamente stockNorm(), stockBuildCatalog(), rEstoque() e scripts/test-stock-catalog.mjs.
- Confirmado o comportamento atual:
  - A identidade tenta primeiro código normalizado, depois código de barras e, sem identificadores conflitantes, nome normalizado.
  - Produtos com mesmo nome e códigos diferentes permanecem separados.
  - Histórico de módulos diferentes é preservado.
  - A deduplicação de ocorrências sem ID considera fonte, identificadores, nome, data e campos operacionais; valores zero e valores ausentes permanecem distintos.
  - Na importação de Produtos sem venda, a conferência recebe o mesmo rótulo de origem, data e campos usados pelo lote; o teste atual comprova que a mesma ocorrência aparece uma única vez no histórico.
  - A tela rEstoque() é somente consulta, com busca e detalhe; não cria, edita ou exclui registros.
- Os sete cenários existentes em scripts/test-stock-catalog.mjs cobrem zeros, agrupamento por código, nomes iguais com códigos diferentes, eventos distintos, deduplicação entre importação/conferência e catálogo vazio.
- Ponto de borda ainda não coberto: quando um registro tem código que já aponta para um produto e código de barras que já aponta para outro produto diferente. O código atual dá prioridade ao código e depois atualiza os mapas; precisamos definir e testar esse conflito sem fundir silenciosamente dois produtos já existentes. Não alterar a regra sem um teste que preserve ambos os históricos.
- Outro limite observado: eventos sem ID e sem campos suficientes para distingui-los podem produzir a mesma assinatura; não há base segura para deduplicar ocorrências legítimas idênticas além dos campos atualmente disponíveis.
- Nenhuma alteração funcional foi feita nesta etapa; não houve gravação no Supabase nem acesso de escrita a dados reais.
- Estado verificado da PR #383: aberta, em draft, mergeable; HEAD 2ddc75e9eb40b4c8f233c568baa3f1a32bfb1f2b. Os seis workflows associados ao HEAD concluíram com sucesso: build/distribuição protegida, Node.js, Windows, auditoria e remediação de dependências, login/restauração de sessão. Isso valida o código submetido, mas não substitui inspeção visual Android/Chrome.
- Não houve merge, publicação em produção ou mudança em main. Prevenção de perdas permanece adiada.
- Próxima etapa: criar teste isolado para conflito simultâneo de código e barras, resolver a identidade sem colapsar produtos distintos; depois revisar rMov e rSemv separadamente para consistência das referências ao catálogo e deduplicação.

## 159. Conflito de identidade do Estoque e persistência da entrega manual de etiquetas — 06/12/2026

- Corrigida a associação do catálogo em stockBuildCatalog(): os mapas de código e código de barras agora preservam o primeiro vínculo estabelecido e não sobrescrevem uma identidade já atribuída quando chega um registro conflitante. A precedência de identificação pelo código continua preservada.
- Adicionado o oitavo cenário em scripts/test-stock-catalog.mjs: dois produtos já identificados por códigos diferentes recebem um registro conflitante de barras; ambos continuam separados, e um evento posterior identificado apenas pela barra continua associado ao produto original. O teste foi executado e passou na CI.
- A entrega manual de etiquetas foi retirada do caminho genérico addL(). movEntSave() agora monta o registro com os mesmos campos do formulário e metadados de autoria, persiste primeiro e só depois executa afterNew() para gerar a notificação.
- Em falha de save(), a lista anterior é restaurada (com cópia do array antes da inclusão), o formulário não é rerenderizado nem fechado e nenhuma notificação é disparada. Em sucesso, o formulário fecha e a navegação volta para Movimentação.
- Atualizado scripts/check-movement-layout.mjs para exigir o salvamento isolado e a ordem persistência → notificação, em vez de exigir a chamada genérica addL().
- Ampliado scripts/test-movement-persistence.mjs de 5 para 8 cenários: falha preserva registros/formulário e não notifica; sucesso salva os campos e notifica só depois; falha no primeiro registro não deixa uma lista fantasma. Os oito cenários passaram.
- A primeira execução da CI apontou dois problemas reais do processo: o contrato de layout ainda exigia addL() e o teste detectou que a cópia do array de etiquetas precisava ser independente. Ambos foram corrigidos; a nova execução validou os testes.
- HEAD de código validado: db5bbd6cf67b92a5fad43c116a579056301d3fe3. CI completa aprovada no PR #383: Node.js 22/24, Windows, auditoria de dependências, teste de remediação, login/restauração de sessão e build protegido. No build, os contratos de Estoque (8 cenários) e Movimentação (12 verificações de layout + 8 cenários de persistência) passaram.
- O build protegido gerou artefatos de validação, mas Deploy isolated test preview e Deploy protected distribution to Cloudflare Workers permaneceram skipped. Nenhuma publicação foi feita.
- Não houve merge, gravação no Supabase ou alteração de main. PR #383 continua aberta e em draft. Prevenção de perdas permanece adiada.
- Próxima etapa: revisar consistência das conferências de Entrada e Alteração de preço, regras de reimportação/deduplicação em Movimentação e Produtos sem venda, e depois validar visualmente a entrega manual em Android/Chrome antes de considerar a PR pronta.


## 160. Auditoria integrada de conferências e reimportação — 06/12/2026

- Conferidas as rotas de Movimentação e Produtos sem venda separadamente, junto dos contratos de persistência de conferências.
- Movimentação:
  - `movCommitImport()` separa corretamente as linhas `ENT`, `PRE` e `MAN`: Entrada e Alteração de preço geram conferências distintas (`mov_ent` e `mov_pre`), enquanto motivos não reconhecidos permanecem na fila manual para classificação posterior.
  - A importação grava conferências e fila manual em uma única operação; se `save()` falha, o snapshot restaura ambas.
  - `movClassifyItem()` move o item da fila manual para a conferência escolhida e preserva metadados de remarcação; falha no salvamento restaura a origem.
  - `movConfImport()` mantém assinatura, arquivo e metadados de remarcação nas conferências. Os oito cenários de persistência atuais cobrem rollback, separação de filas, classificação e entrega manual de etiquetas.
- Conferências:
  - `cfSetDirect()` restaura conferência e os registros auxiliares de ruptura/alteração de preço se o salvamento falha.
  - `cfRupDirect()` restaura tanto a conferência quanto o log de ruptura.
  - `cfAssign()` mantém a seleção de linhas para nova tentativa quando o salvamento falha e só limpa a seleção após sucesso.
  - O teste atual cobre quatro cenários desses fluxos. Não foi encontrado motivo para alterar o contrato de persistência nesta etapa.
- Produtos sem venda:
  - `semvApplyImport()` remove das listas ativas e da conferência vinculada os códigos substituídos, cria uma nova lista/conferência e acrescenta uma linha de histórico; se o salvamento falha, restaura listas, histórico, códigos e conferências.
  - O histórico de totais anteriores permanece intacto ao substituir itens ativos. A exclusão também preserva o histórico, conforme os testes existentes.
- Ponto de borda confirmado, ainda sem alteração funcional: as assinaturas de reimportação em Movimentação e Produtos sem venda são montadas na ordem das linhas da planilha. Reimportar o mesmo conteúdo com linhas reordenadas pode não ser reconhecido como duplicata. Em Movimentação o usuário ainda recebe confirmação explícita para importar novamente; em Produtos sem venda, a comparação falha e uma nova lista/histórico pode ser criada enquanto os códigos anteriores são substituídos.
- Próxima correção proposta: tornar a assinatura independente da ordem das linhas, preservando linhas repetidas (não deduplicar produtos automaticamente) e mantendo compatibilidade com assinaturas antigas já gravadas. Antes de alterar, adicionar testes que comprovem: mesma planilha em ordem diferente é reconhecida; linhas duplicadas legítimas continuam representadas; planilhas com valores/códigos diferentes continuam distintas.
- A inspeção visual da entrega manual de etiquetas em Android/Chrome continua pendente e depende de validação no dispositivo; não foi simulada nem declarada concluída nesta auditoria.
- Não houve alteração funcional nesta etapa, merge, publicação, gravação no Supabase ou mudança em `main`. A PR #383 permanece aberta em draft e mergeable. Os seis workflows associados ao HEAD documental `68da57d8c51a841d45ec2dd424c25b784be4c62a` concluíram com sucesso.
- Prevenção de perdas continua adiada.


## 161. Assinaturas estáveis para reimportação — 06/12/2026

- Continuação direta do ponto de borda registrado na seção 160: as assinaturas de Movimentação e Produtos sem venda dependiam da ordem das linhas da planilha.
- Implementada em `index.html` a função compartilhada `stableImportSignature(rows, fields)`: serializa os campos relevantes de cada linha, ordena as linhas serializadas e preserva ocorrências repetidas. A função `normalizeImportSignature(signature)` ordena as partes de assinaturas já armazenadas antes da comparação, permitindo reconhecer importações antigas sem reescrever os registros históricos.
- Movimentação usa os campos `c`, `mot`, `preco` e `loja`; Produtos sem venda usa `c`, `p` e `te`. A lógica de importação, conferência, classificação, rollback e histórico permanece intacta; só a identidade da planilha foi estabilizada.
- Os testes runtime foram ampliados: `scripts/test-movement-persistence.mjs` cobre 8 cenários anteriores de persistência + assinatura estável (reordenação, linhas repetidas, valores diferentes, compatibilidade legada e normalização idempotente); `scripts/test-semv-persistence.mjs` cobre 10 cenários anteriores + assinatura estável com os mesmos limites. Ambos passaram no build protegido.
- Versão atualizada para `3.75.72` em `package.json`, `package-lock.json`, `APP_VERSION`, primeira entrada de `APP_HIST`, parâmetros de cache dos módulos e `CACHE_NAME` do Service Worker. O design system registra a regra de assinatura e foi alinhado à baseline 3.75.72.
- Compatibilidade de sessão preservada explicitamente: `restoreLogin()` continua aceitando estados autenticados salvos em `3.75.71`, além das versões históricas já listadas.
- Commits principais: código `ba3055f033305d2057f7743a9853ab9b5f51da8f`; testes Movimentação `ca10daa9e3353729ccc1c0980a2670c81613608b` e Produtos sem venda `db81c40c4185cf08b69c782ad8f418636c7df83f`; versão/Service Worker/documentação de design nos commits `3e47ffeb5b4acb62db98f84e6f33b714fa60b46d`, `5e20723a4e5e839cfdcaaf768d35458541756244`, `3ee62c009fcfdedaa794547762498a7a95f4b639` e `711a2f4761daf9f266982afa20e6e4b5d7b25beb`; correção de quebras de linha nos testes em `012e1c9daee98acf5ddb82fe4cf30cb2b8c70fdb` e `80e4731107d341c9144f6448138afebe44fc4b2b`; contratos corrigidos em `2bb24a7ea14931a4ce6286cef72e12d05966164f` e `d337b1ab4e8f34a478ec48ffa3feedb07daaf110`; testes de idempotência `77792c3004d0049e469ad49097b7a957d35eb1ec` e `04a8cc6ae216970a3be51d5c12d8eb5c14f7beb6`.
- Primeiro CI no HEAD `80e4731107d341c9144f6448138afebe44fc4b2b` identificou duas exigências válidas que faltavam: baseline do design system e aceitação da sessão anterior `3.75.71`. Ambos foram corrigidos. CI final no HEAD de código `04a8cc6ae216970a3be51d5c12d8eb5c14f7beb6`: build protegido/distribuição, Node.js 22, Node.js 24, Windows, auditoria de dependências, remediação de dependências e login/restauração de sessão — todos **success**. No build passaram `check:semv`, `check:movement`, `check:recipes`, consistência de versão e verificação da distribuição. Deploy de preview e produção ficaram `skipped`; nenhuma publicação ocorreu.
- PR #383 permanece aberta em draft. Nenhum merge, deploy/preview autenticado, publicação de produção, login/gravação com dados reais, migration, RLS, alteração de Supabase ou Worker de produção. A prévia ligada ao endpoint Supabase de produção continua restrita a inspeção visual, sem login ou gravações. Prevenção de perdas permanece adiada.
- Receitas: a possível tarefa interrompida foi verificada contra as seções 151–154. A Ficha Técnica já teve rollback local de cadastro/edição/exclusão, sete cenários de persistência, validação do retorno real de `save()` e CI completa aprovados; o `check:recipes` também passou nesta rodada. Não há pendência conhecida dessa correção de Receitas.
- Próximo passo: inspeção visual/funcional manual em Android/Chrome dos fluxos de importação e entrega manual de etiquetas. Depois continuar as auditorias separadas de `rMov()` e `rSemv()`; não reabrir Receitas sem novo defeito reproduzido.
