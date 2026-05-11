# Spec: Task Model

## Propósito
Define a estrutura de dados e os comportamentos esperados de uma tarefa no TaskFlow.

## Campos

| Campo       | Tipo    | Obrigatório | Descrição                          |
|-------------|---------|-------------|------------------------------------|
| id          | number  | sim         | Timestamp de criação (único)       |
| title       | string  | sim         | Título da tarefa (não vazio)       |
| priority    | string  | sim         | `high`, `medium` ou `low`          |
| done        | boolean | sim         | `false` por padrão                 |
| createdAt   | string  | sim         | ISO 8601                           |

## Comportamentos esperados

### addTask(title, priority)
- Deve retornar um objeto com todos os campos acima
- `priority` padrão é `"medium"` se não informado
- Deve persistir a tarefa no storage

### listTasks(filter)
- `"all"` retorna todas as tarefas
- `"done"` retorna apenas concluídas
- `"pending"` retorna apenas não concluídas

### completeTask(id)
- Deve setar `done: true`
- Deve lançar erro se id não existir

### deleteTask(id)
- Deve remover a tarefa do storage
- Deve lançar erro se id não existir

## Restrições
- `title` não pode ser string vazia
- `priority` deve ser um dos três valores válidos
- Duas tarefas não podem ter o mesmo `id`