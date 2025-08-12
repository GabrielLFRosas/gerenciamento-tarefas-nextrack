const TaskService = require('../services/TaskService');

class TaskController {
  static async listTasks(req, res) {
    try {
      const tasks = await TaskService.listTasks();
      res.json(tasks);
    } catch (error) {
      console.error('Erro ao listar tarefas:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async searchTaskById(req, res) {
    try {
      const { id } = req.params;
      const task = await TaskService.searchTaskById(id);
      res.json(task);
    } catch (error) {
      console.error('Erro ao buscar tarefa:', error);
      if (error.message === 'Tarefa não encontrada') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  static async createTask(req, res) {
    try {
      const taskData = req.body;
      const newTask = await TaskService.createTask(taskData);
      res.status(201).json(newTask);
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
      if (error.message.includes('obrigatório')) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  static async updateTask(req, res) {
    try {
      const { id } = req.params;
      const taskData = req.body;
      const taskUpdated = await TaskService.updateTask(id, taskData);
      res.json(taskUpdated);
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
      if (error.message === 'Tarefa não encontrada') {
        res.status(404).json({ error: error.message });
      } else if (error.message.includes('obrigatório')) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

module.exports = TaskController; 