# TaskFlow

Gerenciador de tarefas por linha de comando, desenvolvido com a metodologia **SDD (Spec Driven Development)** usando OpenSpec.

## Pré-requisitos

- Node.js 20.19+
- npm

## Instalação

```bash
git clone https://github.com/SEU_USUARIO/taskflow-sdd.git
cd taskflow-sdd
npm install
```

## Como usar

```bash
# Adicionar tarefa
node src/index.js add "Estudar SDD" --priority high

# Listar todas as tarefas
node src/index.js list

# Listar apenas pendentes
node src/index.js list --filter pending

# Marcar como concluída (use o id exibido no list)
node src/index.js done 1234567890

# Remover tarefa
node src/index.js delete 1234567890
```

## Estrutura do projeto