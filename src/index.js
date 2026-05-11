#!/usr/bin/env node
// src/index.js
const { program } = require('commander');
const chalk = require('chalk');
const { addTask, listTasks, completeTask, deleteTask } = require('./taskManager');

const PRIORITY_COLOR = {
  high: chalk.red,
  medium: chalk.yellow,
  low: chalk.green,
};

program
  .name('taskflow')
  .description('Gerenciador de tarefas com SDD')
  .version('1.0.0');

program
  .command('add <title>')
  .description('Adiciona uma nova tarefa')
  .option('-p, --priority <level>', 'Prioridade: high | medium | low', 'medium')
  .action((title, opts) => {
    const task = addTask(title, opts.priority);
    console.log(chalk.green(`✔ Tarefa criada: [${task.id}] ${task.title} (${task.priority})`));
  });

program
  .command('list')
  .description('Lista tarefas')
  .option('-f, --filter <type>', 'Filtro: all | done | pending', 'all')
  .action((opts) => {
    const tasks = listTasks(opts.filter);
    if (tasks.length === 0) {
      console.log(chalk.gray('Nenhuma tarefa encontrada.'));
      return;
    }
    tasks.forEach(t => {
      const status = t.done ? chalk.green('✔') : chalk.gray('○');
      const colorFn = PRIORITY_COLOR[t.priority] || chalk.white;
      console.log(`${status} [${t.id}] ${colorFn(t.title)} — ${t.priority}`);
    });
  });

program
  .command('done <id>')
  .description('Marca uma tarefa como concluída')
  .action((id) => {
    const task = completeTask(id);
    console.log(chalk.green(`✔ Tarefa concluída: ${task.title}`));
  });

program
  .command('delete <id>')
  .description('Remove uma tarefa')
  .action((id) => {
    deleteTask(id);
    console.log(chalk.red(`✖ Tarefa ${id} removida.`));
  });

program.parse(process.argv);