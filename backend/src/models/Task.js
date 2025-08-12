const pool = require('../database/connection');

class Task {
  static async findAll() {
    try {
      const queryTasks = await pool.query('SELECT * FROM tarefas ORDER BY id DESC');
      const tasks = queryTasks.rows;

      for (let task of tasks) {
        const querySubtasks = await pool.query(
          'SELECT id, titulo, concluida FROM subtarefas WHERE tarefa_id = $1 ORDER BY id',
          [task.id]
        );
        task.subtarefas = querySubtasks.rows;
      }

      return tasks;
    } catch (error) {
      throw new Error(`Erro ao buscar tarefas: ${error.message}`);
    }
  }

  static async findById(id) {
    try {
      const queryTask = await pool.query('SELECT * FROM tarefas WHERE id = $1', [id]);
      if (queryTask.rows.length === 0) {
        return null;
      }

      const task = queryTask.rows[0];
      const querySubtasks = await pool.query(
        'SELECT id, titulo, concluida FROM subtarefas WHERE tarefa_id = $1 ORDER BY id',
        [id]
      );
      task.subtarefas = querySubtasks.rows;

      return task;
    } catch (error) {
      throw new Error(`Erro ao buscar tarefa: ${error.message}`);
    }
  }

  static async create(taskData) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const queryTask = await client.query(
        'INSERT INTO tarefas (titulo, descricao) VALUES ($1, $2) RETURNING *',
        [taskData.titulo, taskData.descricao]
      );
      const task = queryTask.rows[0];

      if (taskData.subtarefas && taskData.subtarefas.length > 0) {
        for (const subtarefa of taskData.subtarefas) {
          await client.query(
            'INSERT INTO subtarefas (tarefa_id, titulo, concluida) VALUES ($1, $2, $3)',
            [task.id, subtarefa.titulo, subtarefa.concluida || false]
          );
        }
      }

      await client.query('COMMIT');
      return await this.findById(task.id);
    } catch (error) {
      await client.query('ROLLBACK');
      throw new Error(`Erro ao criar tarefa: ${error.message}`);
    } finally {
      client.release();
    }
  }

  static async update(id, taskData) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      await client.query(
        'UPDATE tarefas SET titulo = $1, descricao = $2 WHERE id = $3',
        [taskData.titulo, taskData.descricao, id]
      );

      await client.query('DELETE FROM subtarefas WHERE tarefa_id = $1', [id]);

      if (taskData.subtarefas && taskData.subtarefas.length > 0) {
        for (const subtarefa of taskData.subtarefas) {
          await client.query(
            'INSERT INTO subtarefas (tarefa_id, titulo, concluida) VALUES ($1, $2, $3)',
            [id, subtarefa.titulo, subtarefa.concluida || false]
          );
        }
      }

      await client.query('COMMIT');
      return await this.findById(id);
    } catch (error) {
      await client.query('ROLLBACK');
      throw new Error(`Erro ao atualizar tarefa: ${error.message}`);
    } finally {
      client.release();
    }
  }
}

module.exports = Task; 