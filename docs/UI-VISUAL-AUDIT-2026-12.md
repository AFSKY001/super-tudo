# Auditoria visual — baseline de 03/12/2026

## Escopo e método

Auditoria inicial da branch `feat/visual-notes-unified-20261203`, baseada em `AGENTS.md`, `docs/UI-DESIGN-SYSTEM.md`, `index.html`, `notes.js`, `routine.js`, `pickers.js` e no arquivo `logo.webp`.

Esta é uma linha de base para orientar a implementação, não uma aprovação visual final. O `index.html` concentra grande parte da aplicação em CSS e JavaScript minificados/ofuscados; por isso, ocorrências de emoji não devem ser substituídas em lote sem identificar seu papel e contexto.

## Constatações verificadas

### Identidade e cores
- A logo atual tem predominância vermelha, com branco e detalhes amarelos.
- A paleta global efetiva está centralizada no bloco `PALETA GLOBAL — tokens únicos Super Tudo`.
- Tema claro: `--cor-primaria: #0066CC`, fundo `#F5F6F8`, superfície `#FFFFFF`, texto `#17202F`, borda `#D8DEE8`.
- Tema escuro: `--cor-primaria: #8AB4F8`, fundo `#111827`, superfície `#1B2637`, texto `#F3F6FC`, borda `#35445A`.
- A cor primária azul atual não deriva da cor predominante da logo. A proposta de nova paleta precisa distinguir cor de marca, ação primária e estados semânticos (erro/destrutivo, sucesso e aviso), sem transformar todo elemento em vermelho.
- Os tokens legados `--pr`, `--on`, `--ac`, `--bd`, etc. são aliases dos tokens semânticos; devem continuar compatíveis durante qualquer mudança.

### Tipografia
- Foram encontradas 3 declarações de `--fn`, com variações entre Inter, Segoe UI Variable, Segoe UI, system-ui, Roboto e ui-sans-serif.
- Foram encontradas 5 declarações `font-family` explícitas no HTML/CSS.
- O arquivo contém 120 ocorrências textuais de “Inter”; isso inclui referências e não equivale a 120 famílias efetivamente carregadas.
- Não foi identificada nesta etapa necessidade de adicionar fonte externa. A direção preferencial é uma pilha nativa consistente, após comparar hierarquia, legibilidade e métricas.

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

Na branch de teste, o primeiro conjunto do Bloco de Notas já:
- substitui o mural em grade de post-its por lista de coluna única no celular e linhas horizontais em telas maiores;
- exibe título, prévia textual curta e metadados de autor/data;
- identifica as ações com texto visível;
- reduz os controles do filtro de cores e expõe estado com `aria-pressed`;
- remove a aparência nativa do campo de título, mantém fundo transparente e acrescenta foco visível.

Nenhuma regra de salvamento, sincronização, compartilhamento, permissão, lixeira, estrutura de dados ou paleta das notas foi alterada. A validação automatizada e visual ainda está pendente.

## Restrições

- Não alterar logo, nome, navegação ou fluxos funcionais.
- Não misturar esta tarefa com White Label/multiempresa.
- Não fazer migração global de CSS, troca de framework ou instalação de biblioteca de ícones.
- Não publicar em produção nem integrar a PR sem aprovação explícita.
- A validação manual Android/Chrome da issue #184 permanece aberta.
