# Auditoria visual — baseline de 03/12/2026

## Escopo e método

Auditoria inicial da branch `feat/visual-notes-unified-20261203`, baseada em `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md`, `index.html`, `notes.js`, `routine.js`, `pickers.js` e no arquivo `logo.webp`.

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
- Foram encontradas 5 declarações `font-family` explícitas no HTML/CSS; elas ainda precisam ser avaliadas para reduzir divergências residuais.
- A contagem anterior de 120 ocorrências textuais de “Inter” incluía código e referências; o uso em `--fn` foi removido. Uma nova varredura será feita após a consolidação.
- Não foi adicionada fonte externa. A pilha nativa prioriza a fonte de sistema de cada plataforma.

### Ícones e emojis
- Contagem automatizada de code points Unicode Extended_Pictographic nos arquivos auditados:
  - `index.html`: 283
  - `notes.js`: 1
  - `routine.js`: 4
  - `pickers.js`: 0
  - Total: 288 code points.
- No `index.html` foram encontrados 71 pictogramas distintos. Essa contagem inclui emojis de conteúdo, exemplos de produtos, categorias, estados e possíveis ícones funcionais; não deve ser interpretada como 288 ícones de interface.
- A inspeção de contexto identificou usos funcionais em botões, navegação e ações, misturados a conteúdo textual e símbolos com significado próprio. A migração será seletiva e documentada, preservando emojis que sejam conteúdo ou informação.
- Já existe um sistema de ícones vetoriais de linha: mapa `REG_MENU_ICON_PATHS`, função `regMenuIcon()` e classes compartilhadas `.ic` / `.reg-menu-svg`. A evolução deve reutilizar esse sistema em vez de adicionar uma biblioteca ou segundo padrão.
- O conversor automático foi limitado a emojis mapeados no início do texto de botões; emojis em parágrafos, títulos, conteúdo de notas e textos comuns são preservados. Emojis sem mapeamento também permanecem como texto, sem receber um ícone genérico incorreto.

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

## Restrições

- Não alterar logo, nome, navegação ou fluxos funcionais.
- Não misturar esta tarefa com White Label/multiempresa.
- Não fazer migração global de CSS, troca de framework ou instalação de biblioteca de ícones.
- Não publicar em produção nem integrar a PR sem aprovação explícita.
- A validação manual Android/Chrome da issue #184 permanece aberta.
