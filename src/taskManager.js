// src/taskManager.js
const { load, save } = require('./storage');

function addTask(title, priority = 'medium') {
  const tasks = load();
  const task = {
    id: Date.now(),
    title,
    priority,
    done: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  save(tasks);
  return task;
}

function listTasks(filter = 'all') {
  const tasks = load();
  if (filter === 'done') return tasks.filter(t => t.done);
  if (filter === 'pending') return tasks.filter(t => !t.done);
  return tasks;
}

function completeTask(id) {
  const tasks = load();
  const task = tasks.find(t => t.id === Number(id));
  if (!task) throw new Error(`Tarefa ${id} não encontrada`);
  task.done = true;
  save(tasks);
  return task;
}

function deleteTask(id) {
  const tasks = load();
  const filtered = tasks.filter(t => t.id !== Number(id));
  if (filtered.length === tasks.length) throw new Error(`Tarefa ${id} não encontrada`);
  save(filtered);
}

module.exports = { addTask, listTasks, completeTask, deleteTask };