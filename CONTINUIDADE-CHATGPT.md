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
