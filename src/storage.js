// src/storage.js
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(process.cwd(), 'tasks.json');

function load() {
  if (!fs.existsSync(DB_PATH)) return [];
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function save(tasks) {
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2));
}

module.exports = { load, save };