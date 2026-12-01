# Hierarquia de setores e atribuição de atividades

## Regras funcionais confirmadas

1. Um setor pode conter subsetores.
2. Cada subsetor mantém seu próprio indicador de progresso, sem misturar os demais subsetores.
3. O indicador do setor principal é a soma consolidada dos subsetores vinculados a ele.
4. Cada atividade/ocorrência pertence a exatamente um setor ou subsetor.
5. O total geral soma os setores principais uma única vez; não soma novamente os subsetores.
6. Qualquer funcionário, independentemente da função (encarregado, repositor, operador de caixa, auxiliar etc.), pode ser responsável por vários setores principais e/ou subsetores. A função profissional não limita a quantidade nem o tipo de setor atribuído. A responsabilidade não muda a atribuição da atividade.
7. Atividades antigas sem setor explícito precisam de compatibilidade/migração conservadora; não atribuir silenciosamente a todos os setores do responsável.

## Exemplo de atribuição de pessoas

- Um encarregado pode responder por Mercearia e Frente de Loja ao mesmo tempo.
- Um repositor pode responder por Bazar e Bebidas, ambos subsetores de Mercearia.
- Uma pessoa pode ter atribuições em mais de um setor principal e em subsetores de outros setores, se necessário.
- A tela de cadastro deve permitir selecionar vários setores/subsetores para qualquer função; não deve exibir essa capacidade apenas para encarregados.
- Um setor principal pode ter várias subsetores irmãos; por exemplo, Mercearia pode conter Bazar, Bebidas, Mercearia seca e outros subsetores, sem que um limite artificial de um único subsetor seja aplicado.
- A função do funcionário é um dado separado das suas responsabilidades setoriais.

## Integração da Gestão e cadastro da equipe

- A tela de Gestão de setores permite criar setores principais e subsetores, renomear e excluir registros sem apagar ocorrências históricas.
- Um setor principal não pode ser excluído enquanto possuir subsetores.
- O cadastro de qualquer pessoa permite selecionar múltiplas responsabilidades setoriais, incluindo setores principais e subsetores.
- As responsabilidades são salvas em `team[].sectorIds`; o campo antigo `team[].s` permanece preservado para compatibilidade e não deve ser usado como substituto da atribuição das atividades.
- A interface deixa explícito que as responsabilidades da pessoa não alteram o setor de cada atividade.

## Integração inicial com atividades de Rotina

- O editor de atividades agora exibe um campo para selecionar o setor/subsetor responsável.
- A escolha é gravada em `activity.sectorId` e segue para o snapshot de cada ocorrência.
- O catálogo hierárquico é mantido em `S.sectorHierarchy`; nomes da lista antiga `S.sectors` são apresentados com IDs legados estáveis para compatibilidade.
- Atividades antigas sem setor continuam sem classificação automática; o cadastro não é inferido pelo cargo ou pelo responsável.
- Limite deste checkpoint: a tela de Gestão ainda precisa permitir criar/editar setores principais e subsetores, e o cadastro de pessoas ainda precisa oferecer seleção múltipla de responsabilidades. A integração dos relatórios também permanece pendente.

## Exemplo de cálculo

Perecíveis
- Frios: 3/4 concluídas
- Laticínios: 2/3 concluídas
- Hortifruti: 5/5 concluídas
- Total Perecíveis: 10/12 concluídas

A atividade de Frios entra no indicador de Frios e no consolidado de Perecíveis, mas não entra em Laticínios ou Hortifruti. No total geral, cada ocorrência conta uma única vez.

## Regras técnicas e de segurança

- Usar IDs estáveis para setores e subsetores; nomes são rótulos editáveis, não chaves.
- Preservar o campo legado de setor durante a transição e oferecer fallback explícito para registros antigos.
- Impedir ciclos, auto-parentesco, hierarquia além do nível suportado e exclusão de setor que ainda tenha subsetores/atividades sem uma ação explícita de realocação.
- Não inferir setor pela pessoa responsável quando houver mais de uma possibilidade.
- Calcular totais a partir de ocorrências únicas, não somar agregados de pessoas que possam compartilhar atribuições.
- Cobrir criação/edição/exclusão, atribuição individual, progresso por subsetor, consolidação do pai, total geral sem duplicidade, registros legados e sincronização.
- Alterar cadastro, Gestão, avaliações e relatórios como um conjunto coerente.
- Nenhuma migração remota ou alteração no Supabase nesta etapa sem revisão específica.

## Critérios de aceite

- Pessoas de qualquer função (encarregado, repositor, operador de caixa, auxiliar, comprador etc.) conseguem responder por vários setores principais e/ou subsetores.
- Um repositor responsável por Bazar e Bebidas, subsetores de Mercearia, vê as duas responsabilidades no cadastro sem precisar ter função de encarregado.
- Uma pessoa responsável por Mercearia e Frente de Loja consegue ter atividades distintas atribuídas a cada setor.
- Uma atividade atribuída a Frios aparece em Frios e no total de Perecíveis, não em outros subsetores.
- O total de Perecíveis corresponde à soma das ocorrências únicas de seus subsetores.
- O total geral não duplica ocorrências ao consolidar setores.
- Renomear um setor não perde vínculos, pois a referência usa ID estável.
- Remover/realocar setor não deixa atividades órfãs nem ressuscita atribuições antigas após recarregar.
- Registros legados continuam legíveis e são tratados de forma explícita até sua classificação.

- Comparação por setor de pessoas identifica quem tem responsabilidade naquele setor, podendo a mesma pessoa aparecer em mais de um setor; não deve ser interpretada como soma exclusiva de atividades.
- Cartões individuais de desempenho exibem todas as responsabilidades setoriais, com caminho hierárquico dos subsetores e função profissional separada.

## Integração de avaliações

- Os links externos de avaliação agora consultam o catálogo hierárquico, incluindo subsetores.
- A pesquisa interna de clima também lista setores e subsetores pelo mesmo catálogo.
- A opção apresenta o caminho completo (por exemplo, `Mercearia › Bazar`) para distinguir o subsetor do setor principal.
- O valor gravado continua textual no campo legado da avaliação; registros antigos permanecem legíveis. Uma futura migração para IDs estáveis deve ser planejada separadamente antes de alterar o contrato dos links e das respostas já armazenadas.

## Estado

Este documento registra as regras aprovadas e orienta a implementação. O núcleo puro já valida hierarquia, resolve a atribuição de ocorrências e calcula os totais. Os snapshots de novas ocorrências preservam o ID explícito do setor. Também existem helpers testáveis para preparar o catálogo legado, mapear o setor único antigo do funcionário sem apagar o campo antigo e normalizar múltiplos setores de responsabilidade (removendo duplicatas e sinalizando IDs desconhecidos). Esses helpers ainda não são executados automaticamente pelo aplicativo: a integração de telas, persistência e sincronização permanece pendente.
