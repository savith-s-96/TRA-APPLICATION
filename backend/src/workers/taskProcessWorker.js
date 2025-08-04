// src/workers/taskProcessWorker.js
const { Worker } = require('bullmq');
const { connection } = require('../config/redis');
const db = require('../config/db');

// ✅ Export the processor logic as a separate function
const processTask = async (task) => {
  console.log(`Processing task:${task.data.taskId}`);
  const delay = Math.floor(Math.random() * 5000) + 5000;
  await new Promise(r => setTimeout(r, 20000));

  await db('tasks')
    .where('task_id', task.data.taskId)
    .update({ status: 'completed' });
  console.log(global.io)
  if (global.io) {
    global.io.emit('taskUpdated', { taskId: task.data.taskId, status: 'completed' });
  }
};

const taskProcessWorker = new Worker('taskProcess', processTask, { connection });

module.exports = { taskProcessWorker, processTask };
