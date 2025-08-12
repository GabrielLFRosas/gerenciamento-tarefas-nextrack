const Task = require('../models/Task');

class TaskService {
  static async listTasks() {
    try {
      return await Task.findAll();
    } catch (error) {
      throw new Error(`Erro no serviço ao listar tarefas: ${error.message}`);
    }
  }

  static async searchTaskById(id) {
    try {
      const task = await Task.findById(id);
      if (!task) {
        throw new Error('Tarefa não encontrada');
      }
      return task;
    } catch (error) {
      throw new Error(`Erro no serviço ao buscar tarefa: ${error.message}`);
    }
  }

  static async createTask(taskData) {
    try {
      if (!taskData.titulo || taskData.titulo.trim() === '') {
        throw new Error('Título da tarefa é obrigatório');
      }

      const taskNormalized = {
        titulo: taskData.titulo.trim(),
        descricao: taskData.descricao ? taskData.descricao.trim() : '',
        subtarefas: taskData.subtarefas || []
      };

      return await Task.create(taskNormalized);
    } catch (error) {
      throw new Error(`Erro no serviço ao criar tarefa: ${error.message}`);
    }
  }

  static async updateTask(id, taskData) {
    try {
      const taskExists = await Task.findById(id);
      if (!taskExists) {
        throw new Error('Tarefa não encontrada');
      }

      if (!taskData.titulo || taskData.titulo.trim() === '') {
        throw new Error('Título da tarefa é obrigatório');
      }

      const taskNormalized = {
        titulo: taskData.titulo.trim(),
        descricao: taskData.descricao ? taskData.descricao.trim() : '',
        subtarefas: taskData.subtarefas || []
      };

      return await Task.update(id, taskNormalized);
    } catch (error) {
      throw new Error(`Erro no serviço ao atualizar tarefa: ${error.message}`);
    }
  }
}

module.exports = TaskService; 