# O que eu entendi sobre Specs (SDD)

## O que é Spec Driven Development?

SDD é uma abordagem onde você **especifica o comportamento esperado do sistema antes de implementá-lo**. A spec funciona como um contrato entre o que foi combinado e o que será construído — ela descreve dados, regras e comportamentos de forma clara e consultável.

## Qual o papel das specs no desenvolvimento?

As specs servem como uma **fonte de verdade compartilhada**. Antes de escrever uma linha de código, você define:

- Quais dados o sistema manipula
- Quais operações são permitidas
- Quais são as restrições e casos de erro

Isso evita que decisões de design fiquem espalhadas só na cabeça do desenvolvedor ou enterradas no código.

## Como foram aplicadas neste projeto?

No TaskFlow, a spec `openspec/specs/task-model.md` foi criada antes da implementação de `taskManager.js`. Ela definiu:

- Os campos obrigatórios de uma tarefa (`id`, `title`, `priority`, `done`, `createdAt`)
- O comportamento de cada função (`addTask`, `listTasks`, `completeTask`, `deleteTask`)
- As restrições de negócio (ex.: priority só aceita 3 valores)

Durante o desenvolvimento com o OpenSpec no Cursor, os comandos `/opsx:propose` e `/opsx:apply` guiaram a criação de cada mudança de forma rastreável.

## Quais benefícios as specs trouxeram?

- **Clareza antes de codar:** soube exatamente o que implementar sem precisar tomar decisões no meio do código
- **Facilidade de revisão:** qualquer pessoa consegue entender o sistema lendo a spec, sem precisar ler o código fonte
- **Base para testes:** os casos descritos na spec viraram diretamente os casos de teste
- **Rastreabilidade:** cada mudança no projeto tem uma proposta documentada

## Quais desafios ou limitações percebi?

- **Custo inicial:** escrever a spec antes de qualquer código parece lento no começo, especialmente em projetos pequenos
- **Manter a spec atualizada:** se o código muda e a spec não é atualizada, ela perde valor e vira documentação mentirosa
- **Granularidade:** é difícil saber o nível certo de detalhe — specs muito abstratas não guiam; specs muito detalhadas ficam frágeis

## Conclusão

A maior virada de mentalidade do SDD é entender que **a spec não é documentação depois do fato — ela é o ponto de partida**. No TaskFlow, isso ficou claro quando implementei `completeTask`: como a spec já dizia que deveria lançar erro para id inexistente, não precisei decidir isso durante o código. A decisão já estava tomada.