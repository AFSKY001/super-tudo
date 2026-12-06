# Auditoria visual — baseline de 03/12/2026

## Escopo e método

Auditoria da branch de integração `integration/finalizacao-bloco1-20261203`, baseada em `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md`, `index.html`, `notes.js`, `routine.js`, `pickers.js` e no arquivo `logo.webp`.

Esta é uma linha de base para orientar a implementação, não uma aprovação visual final. O `index.html` concentra grande parte da aplicação em CSS e JavaScript minificados/ofuscados; por isso, ocorrências de emoji não devem ser substituídas em lote sem identificar seu papel e contexto.

## Constatações verificadas

### Identidade e cores
- A logo atual tem predominância vermelha, com branco e detalhes amarelos.
- Antes desta branch, a paleta global usava azul como primário: `#0066CC` no claro e `#8AB4F8` no escuro.
- A primeira proposta aplicada nesta branch separa identidade e estados: primário de marca `#B42332` no claro e `#EA7881` no escuro; hover `#951B2A` e `#F29AA0`, respectivamente.
- O azul permanece como token informativo (`--cor-info`: `#0066CC` / `#8AB4F8`), sem continuar como cor primária da marca.
- Fundo/superfície/texto/borda permanecem `#F5F6F8` / `#FFFFFF` / `#17202F` / `#D8DEE8` no claro e `#111827` / `#1B2637` / `#F3F6FC` / `#35445A` no escuro.
- Contraste calculado para texto sobre primário: 6,51:1 no tema claro (`#FFFFFF` sobre `#B42332`) e 5,88:1 no escuro (`#102033` sobre `#EA7881`). Hover: 8,51:1 e 7,76:1, respectivamente. Os valores atendem ao mínimo WCAG AA de texto normal para esses pares; ainda falta validar todos os componentes/estados.
- Verificação adicional de texto semântico sobre superfícies: sucesso `#1B6E2F` / `#5BCB8D` = 6,33:1 / 7,52:1; aviso `#995700` / `#F0B65A` = 5,65:1 / 8,37:1; erro `#C62828` / `#FF7B72` = 5,62:1 / 6,04:1; informação azul `#0066CC` / `#8AB4F8` = 5,57:1 / 7,23:1. Texto secundário e desabilitado também passam AA nas superfícies base verificadas. Isso é uma checagem de tokens, não substitui a revisão de todos os componentes, transparências e estados.
- O token destrutivo permanece separado (`--cor-erro`: `#C62828` / `#FF7B72`). Os tons de marca não devem ser reutilizados como erro, e o vermelho de erro não deve ser usado como decoração.
- Os tokens legados `--pr`, `--on`, `--ac`, `--bd`, etc. são aliases de compatibilidade; devem continuar alinhados aos tokens semânticos.

### Tipografia
- Foram encontradas 3 declarações de `--fn`; as três foram alinhadas nesta branch para `system-ui, -apple-system, Segoe UI, Roboto, sans-serif`.
- As 5 declarações `font-family` explícitas foram avaliadas: quatro reutilizam `--fn` (incluindo fallback de compatibilidade) e uma mantém `monospace` intencional no editor de JSON/configuração. Não há uma segunda família tipográfica de interface concorrente.
- A contagem anterior de 120 ocorrências textuais de “Inter” incluía código e referências; o uso em `--fn` foi removido. Uma nova varredura será feita após a consolidação.
- Não foi adicionada fonte externa. A pilha nativa prioriza a fonte de sistema de cada plataforma.

### Ícones e emojis
- Na revisão atual, a contagem é de 294 code points Extended_Pictographic nos arquivos auditados: 291 em `index.html`, 0 em `notes.js`, 3 em `routine.js`, 0 em `pickers.js` e 0 em `avaliacao.html`. A contagem inclui chaves de mapeamento, sequências compostas e símbolos de código; não equivale à quantidade de ícones visíveis.
- O `index.html` contém 72 pictogramas distintos detectados pela varredura Unicode; o conversor tem aproximadamente 69 chaves funcionais distintas (há uma chave repetida no objeto). Copyright e o símbolo `✖` usado em uma expressão regular não são ícones de interface.
- A migração funcional agora cobre checklist, foto, padaria, pasta, link, notas, download e coroa, reutilizando os SVGs de linha existentes.
- O indicador decorativo de coroa foi removido do texto de liderança na Rotina; a ação de modelos de checklist e o seletor de foto passam a usar o conversor de ícones mapeados.
- O conversor atua em pictogramas mapeados no início de textos de controles e componentes funcionais (`button`, `label.bt`, `a.bt`, cartões, chips, cabeçalhos e linhas). Dentro do Bloco de Notas, a proteção agora é restrita ao conteúdo da anotação (`.nt-card-main`, `.nt-body` e `[contenteditable]`): os controles do editor e da tela podem receber SVGs, mas títulos, prévias e texto digitado pelo usuário permanecem intactos. Emojis sem mapeamento também permanecem como texto, sem receber um ícone genérico incorreto.
- Já existe um sistema de ícones vetoriais de linha: mapas `ICP` / `REG_MENU_ICON_PATHS`, função `regMenuIcon()` e classes compartilhadas `.ic` / `.reg-menu-svg`. A evolução reutiliza esse sistema, sem adicionar biblioteca ou segundo padrão.

### CSS e consistência
- O `index.html` tem aproximadamente 1,05 MB e contém camadas históricas de CSS.
- Foram encontradas 796 ocorrências de `!important`; não remover em massa nem fazer limpeza ampla como parte desta tarefa.
- O design system existente estabelece tokens e componentes globais, mas há declarações históricas e diferenças de tipografia que precisam ser consolidadas com cuidado.
- Temas claro/escuro e movimento reduzido já têm suporte. As mudanças precisam preservar os dois temas e as regras `prefers-reduced-motion`.

## Blocos de execução

1. **Base visual global:** mapear dependências de cor, calcular contraste WCAG para pares reais de texto/superfície/controle, definir tokens de marca separados dos estados semânticos e consolidar a pilha tipográfica.
2. **Ícones funcionais:** classificar ocorrências de emoji por contexto; migrar em grupos para os SVGs de linha existentes; preservar conteúdo, exemplos, nomes e emojis sem função de ícone.
3. **Bloco de Notas:** mural compacto, ações com rótulos, filtro discreto e campo de título integrado ao editor; preservar todos os contratos funcionais.
4. **Consistência e responsividade:** revisar componentes compartilhados, estados, foco, alvos de toque, telas estreitas, desktop, temas e movimento reduzido.
5. **Validação:** rodar contratos, build protegido e workflows; inspecionar o preview e solicitar aprovação antes de integração/publicação.

## Primeira implementação em andamento

Na branch de teste, a primeira evolução global já:
- troca a cor primária azul por vermelho de marca com contraste calculado nos dois temas, mantendo azul informativo e tokens destrutivos separados;
- alinha as três declarações de fonte global a uma pilha nativa de sistema;
- substitui o mural em grade de post-its por lista de coluna única no celular e linhas horizontais em telas maiores;
- exibe título, prévia textual curta e metadados de autor/data;
- identifica as ações com texto visível;
- reduz os controles do filtro de cores e expõe estado com `aria-pressed`;
- remove a aparência nativa do campo de título, mantém fundo transparente e acrescenta foco visível;
- troca os símbolos funcionais Selecionar e Desenhar do editor por SVGs de linha.
- remove as animações antigas de entrada de post-it e pino, agora sem uso após a mudança do mural.

Nenhuma regra de salvamento, sincronização, compartilhamento, permissão, lixeira, estrutura de dados ou paleta das notas foi alterada. Os contratos, build protegido e compatibilidade Node.js 22/24 passaram; a prévia isolada foi publicada. A conferência visual manual no Android/Chrome ainda depende do usuário.

## Continuação da revisão — PR #367

- A grade de módulos de Registro passou a usar os SVGs de linha existentes também para Avaliação individual e Avaliação do setor; o tamanho inline legado do pictograma foi removido visualmente pelo renderizador SVG.
- Os rótulos de módulos em listas de permissões, seleção de indicadores e textos de ajuda não recebem mais o emoji armazenado em `FS[*].e`; exibem somente o nome do módulo. Isso evita que o mesmo símbolo reapareça fora da grade como se fosse um ícone isolado.
- O formulário público `avaliacao.html` foi alinhado à identidade global: pilha tipográfica nativa, primário vermelho de marca, superfícies/bordas semânticas e foco coerente. O vermelho de erro e o verde de sucesso continuam separados da cor de marca.
- A contagem de pictogramas no código-fonte não caiu com essas alterações porque os valores de emoji ainda permanecem nas tabelas de dados e em textos de ajuda/conteúdo. A contagem de code points não representa, por si só, quantos ícones são renderizados. Não remover essas ocorrências em lote: algumas são texto explicativo ou conteúdo preservado.
- O mural e o editor receberam refinamento CSS; o botão flutuante permanece com posicionamento fixo e afastamento da navegação/safe-area. A regra responsiva antiga de espaçamento inferior foi sobrescrita no final da folha para não cortar o conteúdo.
- A PR #368 reúne a evolução visual e o redesign de Notas. No head `6b2e66fe143d57b2de6cadb4252cf7d91b8c4b5c`, os seis workflows de CI passaram, incluindo validação de login/restauração de sessão, compatibilidade Node.js 22/24, auditoria de dependências e build de distribuição. A PR permanece aberta em draft e não foi integrada à `main`. A conferência visual real em Android/Chrome continua pendente.

## Atualização de identidade e navegação — PR #368

- O item ativo da navegação inferior passou a usar violeta `#A99BFF` como acento secundário discreto, mantendo a superfície azul-marinho e o vermelho como cor primária da marca. O teste global verifica esse contrato para evitar retorno ao azul antigo.
- O contrato de UI passou a calcular contraste WCAG dos pares principais de marca, navegação, texto secundário e estados de sucesso/aviso/erro/informação, exigindo ao menos 4,5:1 para os pares de texto normal cobertos. Isso complementa, mas não substitui, a inspeção visual de transparências e componentes reais.

## Atualização da conversão de ícones — PR #368

- A proteção anterior excluía a página inteira de Notas, o que também impedia converter ícones funcionais da interface do editor.
- A exclusão foi estreitada para o conteúdo de cartões e corpo da anotação. Os botões de Selecionar/Desenhar e outros controles do editor podem agora usar os SVGs existentes sem tocar no conteúdo digitado.
- O teste `check-ui-standards` foi atualizado para exigir essa proteção específica. O teste de UI e o build protegido passaram no CI do commit atual.
- O formulário público `avaliacao.html` e o módulo `notes.js` não têm pictogramas literais; os ícones funcionais são fornecidos pela interface central ou por SVGs próprios.

## Restrições

- Não alterar logo, nome, navegação ou fluxos funcionais.
- Não misturar esta tarefa com White Label/multiempresa.
- Não fazer migração global de CSS, troca de framework ou instalação de biblioteca de ícones.
- Não publicar em produção nem integrar a PR sem aprovação explícita.
- A validação manual Android/Chrome da issue #184 permanece aberta.

## Proposta de composição operacional — 04/12/2026

A nova composição da Home foi aplicada na branch de validação, sobre os dados e renderizadores já existentes:
- Progresso de Rotinas recebe o destaque principal, em superfície azul-marinho com anel violeta.
- Alertas passam a ter tipos semânticos e ícones SVG próprios; os prefixos funcionais de emoji foram removidos da apresentação.
- Indicadores de procedimentos e nota média recebem tratamento compacto e diferenciado.
- Setores, séries de sete dias, temperaturas e ranking passam a ocupar larguras proporcionais e responsivas.
- Cabeçalho contextual, data local e acento violeta reforçam a hierarquia sem alterar a navegação inferior.
- O formulário público de Avaliação foi alinhado à identidade azul/violeta em claro e escuro; vermelho permanece reservado aos estados de erro.

Os contratos check-dashboard e check-ui-standards agora verificam a composição, os breakpoints, os ícones semânticos e a identidade do formulário público. A validação visual real em Android/Chrome e a aprovação do usuário continuam obrigatórias antes de merge/publicação; esta auditoria não declara aceite visual.


## Estado real da identidade visual — revisão 04/12/2026

### O que está implementado, o que está decidido e o que continua aberto

- **Implementado no código desta branch:** azul #315FCB no tema claro e #8AB4F8 no escuro; violeta #6B5CE7 / #A99BFF como acento; degradê interno azul-violeta discreto nos cartões operacionais do Painel. Alertas e progresso mantêm superfícies semânticas próprias.
- **Preferência visual registrada:** o usuário gostou do degradê azul-violeta dentro dos blocos e quer uma linguagem consistente, própria e não genérica. Isso deve ser preservado como referência de composição/superfície durante os estudos.
- **Requisito ainda aberto na issue #350:** auditar a cor real da logo e avaliar uma paleta derivada da marca vermelha, sem espalhar vermelho por todas as superfícies nem confundi-lo com estados destrutivos.
- **Não aprovado como identidade definitiva:** nem a paleta azul-violeta atual, nem uma possível proposta com vermelho de marca podem ser declaradas como decisão final sem apresentar comparação visual completa e obter aprovação do usuário.
- **A proposta vermelha anterior #B42332 / #EA7881 foi somente uma tentativa parcial** e o usuário já informou que a prévia pareceu essencialmente a interface antiga com vermelho. Não repetir uma troca isolada de cor como se fosse redesign.

### Diagnóstico da composição atual da Home

O renderer atual envolve a Home em `.dashboard-home`, com cabeçalho editorial “Visão de hoje” e widgets reordenáveis. A grade desktop tem 12 colunas; o progresso ocupa 4, alertas 8, indicadores compactos 3 cada, setores e gráficos 6, temperatura 5 e ranking 7. No celular, há grade de duas colunas para os indicadores curtos, com fallback para uma coluna abaixo de 360px. Os cartões internos dos widgets são achatados visualmente para evitar caixas aninhadas.

Esses refinamentos corrigem hierarquia local, responsividade e sobreposição, mas **não constituem por si só a nova composição solicitada na issue #371**. O próximo redesign precisa alterar a organização da informação, o agrupamento, a densidade e os resumos — sem quebrar a ordem personalizada dos widgets, os dados, ações, permissões ou navegação.

### Referências de design consultadas

- Apple Human Interface Guidelines — Layout: https://developer.apple.com/design/human-interface-guidelines/layout
  - Hierarquia por importância, alinhamento, agrupamento de conteúdo relacionado, divulgação progressiva e adaptação real ao espaço disponível.
- Apple Human Interface Guidelines — Design principles: https://developer.apple.com/design/human-interface-guidelines/design-principles
  - Simplicidade sem minimalismo artificial, consistência entre componentes e feedback claro.
- Material Design 3 — Design systems: https://developer.android.com/develop/ui/compose/designsystems/material3
  - Diferenciação de superfícies por elevação tonal e sobreposições de cor, sem depender apenas de sombras.

### Direção para a próxima proposta comparativa

1. Home: substituir a leitura atual de “muitos widgets equivalentes” por uma hierarquia operacional clara: resumo do dia, ações/pendências prioritárias e indicadores secundários agrupados. Reutilizar renderizadores e IDs atuais; não criar dados fictícios nem descartar a ordenação personalizada.
2. Avaliação: preservar o formulário público e os resultados, mas alinhar títulos, filtros, resumo da média, agrupamento por setor e progresso por tipo à mesma hierarquia visual da Home.
3. Notas: manter a lista compacta já implementada, refinando densidade, prévia, autor/data, menu de ações e editor sem tocar em salvamento, compartilhamento, cores escolhidas pelo usuário ou armazenamento.
4. Cores: preparar comparação com a logo e os temas claro/escuro; manter o azul-violeta atual como candidato e explorar a cor de marca com moderação. Não trocar tokens antes da comparação.
5. Componentes: reaproveitar os SVGs de linha e tokens existentes; evitar novas bibliotecas, cartões aninhados e camadas paralelas de CSS.

### Limites de validação

A documentação agora separa corretamente implementação atual, preferência registrada e decisões pendentes. Ainda falta inspeção visual real do preview em desktop e Android/Chrome, além da aprovação do usuário. Os testes estáticos e o build protegido não substituem essa validação.


### Inspeção visual do arquivo de logo — 04/12/2026

- O arquivo real `logo.webp` da branch foi aberto para inspeção visual. A marca é predominantemente vermelha, com branco e detalhes amarelos; isso confirma a necessidade de avaliar uma paleta derivada da marca, mas não determina sozinho quais elementos da interface devem usar cada cor.
- Esta inspeção foi visual, não uma extração instrumental de pixels: não registrar ainda um HEX como “cor oficial da logo”. A amostragem de pixels e o contraste dos candidatos em fundos claro/escuro precisam fazer parte da comparação visual antes de qualquer troca de tokens.
- A proposta deve manter o vermelho de marca distinto do vermelho semântico de erro/destrutivo. O degradê azul-violeta que o usuário apreciou pode permanecer como candidato para superfícies/progresso/indicadores, desde que a composição final tenha hierarquia coerente e não pareça duas identidades concorrentes.

## Decisão consolidada de identidade visual — 05/12/2026

A proposta de vermelho como primário descrita nas primeiras etapas desta auditoria não representa a direção visual aprovada para a consolidação. Preservar a identidade azul-marinho com azul e violeta:

- Fundo escuro: `#111827`; superfície dos cartões: `#1B2637`.
- Azul de marca: `#315FCB` no tema claro e `#8AB4F8` no tema escuro.
- Violeta `#A99BFF` como acento secundário, inclusive no destaque do painel e nos indicadores ativos.
- Degradês azul-violeta podem ser usados com sutileza nos cartões de destaque, sem transformar todas as superfícies em blocos saturados.
- Bordas devem ser discretas/translúcidas; cartões internos devem respeitar a geometria concêntrica do cartão externo.
- Vermelho permanece reservado a erro, exclusão e estados destrutivos, nunca como decoração ou cor primária dominante.

Esta decisão prevalece sobre qualquer proposta anterior conflitante nesta auditoria. A aprovação visual final ainda depende da inspeção da prévia em Android/Chrome.

## Correção de escopo da auditoria de Lançamentos — 06/12/2026

A leitura direta do roteamento atual (rReg, RSEC, rRegLancMain) mostrou que a tabela comparativa da revisão anterior misturava telas de tipos diferentes:

- estoque é uma seção independente do Registro, renderizada por rEstoque(); o detalhe de histórico é somente leitura e não deve receber automaticamente um botão de criação.
- mov é uma seção independente, renderizada por rMov(); reúne importação de movimentações, entradas/ruptura, alterações de preço e listas encaminhadas à Conferência.
- semv é outra seção independente, renderizada por rSemv(); apresenta listas de produtos sem venda e seu fluxo de conferência.
- A Ficha Técnica de Receitas é uma extensão de Lançamentos: routine.js registra a chave receitas, inclui seu ícone SVG em REG_MENU_ICON_PATHS e conecta a tela ao renderer central por bridge.rRegLanc. A revisão anterior estava errada ao afirmar que a implementação visual da receita ficava no index.html.

A versão 3.75.66 padroniza a Ficha Técnica: cabeçalho .launch-title com o SVG registrado, cartão de ação global e painel .launch-insight com três métricas (receitas, ingredientes e média por ficha), inclusive no estado vazio. O teste check-recipes protege esses elementos. Permissões, validação, salvamento, edição, exclusão e estrutura de dados foram preservados.

A conclusão anterior de que quatro telas eram funções de Lançamentos fora do padrão não deve ser usada como diagnóstico final. estoque, mov e semv exigem auditorias próprias; não impor a elas o mesmo fluxo de criação/histórico/resumo sem verificar a semântica de leitura, importação e conferência.

## Movimentação — separação das duas ações de “+” — 06/12/2026

- A importação universal permanece como a ação principal no topo da tela. O fluxo de leitura da planilha, classificação ENTR/PRE/MAN, verificação de duplicidade e encaminhamento para Conferências não foi alterado.
- O segundo “+” não é uma segunda importação: abre o formulário manual de entrega de etiquetas, que grava no registro existente de etiquetas. Ele foi removido do cartão “Alteração de preço (etiquetas)” e movido para o cabeçalho da seção própria “Entregues no mês”.
- O componente etiqBox agora aceita uma ação secundária opcional; as outras telas que o usam continuam sem essa ação. O salvamento manual segue pelo addL() existente.
- Foi criado scripts/check-movement-layout.mjs, incluído no build:deploy e no workflow build-protected. O contrato verifica a posição do botão principal, a posição da ação manual, a classificação das linhas, a proteção contra reimportação e o fluxo de salvamento.
- Versão registrada: 3.75.67. Validação automatizada concluída no HEAD a1221ac30d9a02b7635474c12e9716bf01e87e42: o contrato check:movement passou no workflow de build protegido. Build, distribuição protegida, Node.js 22/24, Windows, login/sessão e auditorias de dependências passaram. Preview isolado e deploy de produção foram ignorados. A inspeção visual manual no Android/Chrome continua pendente. Não alterar dados, conferências já importadas ou permissões.

## Estoque — catálogo e histórico de produtos — 06/12/2026

- A auditoria de rEstoque confirmou que a tela é de consulta: a lista pesquisa nome/código/EAN e abre um histórico agregado por produto. O detalhe não tem fluxo de criação; nenhum botão de cadastro foi acrescentado.
- Corrigido em stockBuildCatalog: quantidade e preço agora usam nullish coalescing ao montar os detalhes, preservando valores numéricos iguais a zero.
- A chave de deduplicação para eventos sem ID agora inclui quantidade, motivo, lote, validade, tipo, destino, estoque, custo unitário/total, preço e loja. Assim, dois eventos sem ID com valores diferentes não são indevidamente fundidos; o mesmo item da importação de Produtos sem venda e sua conferência continua aparecendo uma única vez.
- Criado scripts/test-stock-catalog.mjs com sete cenários: zero em quantidade/preço, agrupamento por código entre módulos, nomes iguais com códigos distintos, zero versus quantidade ausente, preços diferentes, deduplicação entre importação/conferência e catálogo vazio.
- O check:stock foi integrado ao build:deploy. A versão 3.75.70 foi alinhada em package.json, package-lock.json, index.html, sw.js e docs/UI-DESIGN-SYSTEM.md.
- CI no HEAD a517dbed4b0868674f43a3bd1123bb105f11e14a: build protegido e check-stock passaram; Node.js 22/24, Windows, login/sessão, auditoria de dependências e teste da árvore corrigida passaram. Deploy de preview e produção foram ignorados. A inspeção visual manual no Android/Chrome continua pendente.
