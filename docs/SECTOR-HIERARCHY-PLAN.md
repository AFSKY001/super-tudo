# Hierarquia de setores e atribuição de atividades

## Regras funcionais confirmadas

1. Um setor pode conter subsetores.
2. Cada subsetor mantém seu próprio indicador de progresso, sem misturar os demais subsetores.
3. O indicador do setor principal é exclusivamente a soma consolidada dos subsetores vinculados a ele. Atividades vinculadas diretamente ao setor principal são exibidas separadamente e não alteram o total dos subsetores.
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
- Um setor não pode ser excluído enquanto estiver vinculado a responsabilidades de pessoas ou atividades de modelos ativos; primeiro é necessário remover/revincular essas referências.
- Renomeações preservam nomes anteriores como aliases para resolver atividades históricas e migram responsabilidades legadas para o ID estável, sem sobrescrever listas `sectorIds` já existentes.
- O cadastro de qualquer pessoa permite selecionar múltiplas responsabilidades setoriais, incluindo setores principais e subsetores.
- As responsabilidades são salvas em `team[].sectorIds`; o campo antigo `team[].s` permanece preservado para compatibilidade e não deve ser usado como substituto da atribuição das atividades.
- A interface deixa explícito que as responsabilidades da pessoa não alteram o setor de cada atividade.

## Integração inicial com atividades de Rotina

- O editor de atividades agora exibe um campo para selecionar o setor/subsetor responsável.
- A escolha é gravada em `activity.sectorId` e segue para o snapshot de cada ocorrência.
- O catálogo hierárquico é mantido em `S.sectorHierarchy`; nomes da lista antiga `S.sectors` são apresentados com IDs legados estáveis para compatibilidade.
- Atividades antigas sem setor continuam sem classificação automática; o cadastro não é inferido pelo cargo ou pelo responsável.
- A Gestão, o cadastro de pessoas e os relatórios já estão integrados; as regras e limites atuais estão descritos na seção Estado atual da implementação.

## Exemplo de cálculo

Perecíveis
- Frios: 3/4 concluídas
- Laticínios: 2/3 concluídas
- Hortifruti: 5/5 concluídas
- Total Perecíveis: 10/12 concluídas

A atividade de Frios entra no indicador de Frios e no consolidado de Perecíveis, mas não entra em Laticínios ou Hortifruti. Atividades atribuídas diretamente a Perecíveis, se existirem, aparecem em uma linha separada e não alteram o consolidado dos subsetores. No total geral, cada ocorrência conta uma única vez.

## Regras técnicas e de segurança

- Usar IDs estáveis para setores e subsetores; nomes são rótulos editáveis, não chaves.
- Preservar o campo legado de setor durante a transição e oferecer fallback explícito para registros antigos.
- Impedir ciclos, auto-parentesco, hierarquia além do nível suportado e exclusão de setor que ainda tenha subsetores/atividades sem uma ação explícita de realocação.
- Não inferir setor pela pessoa responsável quando houver mais de uma possibilidade.
- Calcular totais a partir de ocorrências únicas, não somar agregados de pessoas que possam compartilhar atribuições.
- Cobrir criação/edição/exclusão, atribuição individual, progresso por subsetor, consolidação do pai, total geral sem duplicidade, registros legados e sincronização.
- Alterar cadastro, Gestão, avaliações e relatórios como um conjunto coerente.
- A hierarquia é sincronizada pelo módulo `sectorHierarchy`/`r:set`; o cadastro de responsabilidades usa o módulo existente da equipe. A escrita respeita `syncCanWrite` e a permissão `r:set`.
- Nenhuma migração remota de schema ou alteração em funções Supabase nesta etapa sem revisão específica.

## Critérios de aceite

- Pessoas de qualquer função (encarregado, repositor, operador de caixa, auxiliar, comprador etc.) conseguem responder por vários setores principais e/ou subsetores.
- Um repositor responsável por Bazar e Bebidas, subsetores de Mercearia, vê as duas responsabilidades no cadastro sem precisar ter função de encarregado.
- Uma pessoa responsável por Mercearia e Frente de Loja consegue ter atividades distintas atribuídas a cada setor.
- Uma atividade atribuída a Frios aparece em Frios e no total de Perecíveis, não em outros subsetores.
- O total de Perecíveis corresponde à soma das ocorrências únicas de seus subsetores.
- O total geral não duplica ocorrências ao consolidar setores; em caso de duplicatas do mesmo ID, o relatório visual usa a versão com `updatedAt` mais recente.
- Renomear um setor não perde vínculos, pois a referência usa ID estável.
- A exclusão é bloqueada enquanto houver subsetores, pessoas responsáveis ou atividades em modelos ativos. Ocorrências históricas preservam o ID antigo e, se o setor for removido após a realocação das referências ativas, ficam explicitamente sem classificação; nunca são transferidas automaticamente para outro setor.
- Registros legados continuam legíveis e são tratados de forma explícita até sua classificação.

- Comparação por setor de pessoas identifica quem tem responsabilidade naquele setor, podendo a mesma pessoa aparecer em mais de um setor; não deve ser interpretada como soma exclusiva de atividades.
- Cartões individuais de desempenho exibem todas as responsabilidades setoriais, com caminho hierárquico dos subsetores e função profissional separada.

## Integração de avaliações

- Os links externos de avaliação agora consultam o catálogo hierárquico, incluindo subsetores.
- A pesquisa interna de clima também lista setores e subsetores pelo mesmo catálogo.
- A opção apresenta o caminho completo (por exemplo, `Mercearia › Bazar`) para distinguir o subsetor do setor principal.
- O valor gravado continua textual no campo legado da avaliação; registros antigos permanecem legíveis. Uma futura migração para IDs estáveis deve ser planejada separadamente antes de alterar o contrato dos links e das respostas já armazenadas.

## Estado atual da implementação

- A hierarquia de setores e subsetores está integrada à Gestão e sincronizada como catálogo separado, mantendo o catálogo plano legado compatível.
- O cadastro da equipe permite múltiplas responsabilidades para qualquer função e preserva `team[].s` durante a transição.
- Renomeações preservam aliases históricos; responsabilidades antigas sem `sectorIds` são convertidas para o ID estável, enquanto arrays existentes (inclusive vazios) são respeitados.
- A exclusão é bloqueada quando há subsetores, pessoas vinculadas ou atividades em modelos ativos. Registros históricos permanecem preservados.
- O editor de Rotina grava `activity.sectorId` e o snapshot da ocorrência. Ocorrências sem setor explícito permanecem sem classificação automática.
- O relatório de Rotina mostra subsetores separadamente; o total do setor principal é a soma exclusiva dos subsetores. Atividades diretas do setor principal aparecem separadas e entram apenas no total geral, que conta cada ID de ocorrência uma única vez. Duplicatas usam a versão com `updatedAt` mais recente.
- A comparação de pessoas é separada da atribuição das atividades: uma pessoa pode aparecer no setor principal e nos subsetores correspondentes conforme suas responsabilidades; isso não reclassifica ocorrências.
- Avaliações externas e pesquisa de clima usam o catálogo hierárquico, exibindo o caminho completo. O campo persistido de avaliação continua textual por compatibilidade; migração para IDs permanece como etapa futura separada.
- Os testes automatizados cobrem hierarquia, atribuições múltiplas, renomeação, exclusão segura, progresso, duplicatas e contrato de sincronização. A aprovação final depende dos checks da última revisão e de teste real de sincronização entre dispositivos.
- Não houve deploy, merge nem alteração de schema ou funções remotas do Supabase nesta etapa.
