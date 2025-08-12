import api from "./api";

export const tarefasService = {
  getTarefas: async () => {
    const response = await api.get('/');
    return response.data;
  },

  createTarefa: async (tarefa) => {
    const response = await api.post('/', tarefa);
    return response.data;
  },

  updateTarefa: async (id, tarefa) => {
    const response = await api.put(`/${id}`, tarefa);
    return response.data;
  },
};
