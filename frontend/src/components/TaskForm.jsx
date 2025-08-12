import React, { useState, useEffect } from 'react';
import { CiCircleRemove } from "react-icons/ci";

const TaskForm = ({ tarefa, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    subtarefas: []
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (tarefa) {
      setFormData({
        titulo: tarefa.titulo || '',
        descricao: tarefa.descricao || '',
        subtarefas: tarefa.subtarefas || []
      });
      setIsEditing(true);
    }
  }, [tarefa]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addSubtarefa = () => {
    setFormData(prev => ({
      ...prev,
      subtarefas: [...prev.subtarefas, { titulo: '', concluida: false }]
    }));
  };

  const removeSubtarefa = (index) => {
    setFormData(prev => ({
      ...prev,
      subtarefas: prev.subtarefas.filter((_, i) => i !== index)
    }));
  };

  const updateSubtarefa = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      subtarefas: prev.subtarefas.map((subtarefa, i) => 
        i === index ? { ...subtarefa, [field]: value } : subtarefa
      )
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.titulo.trim()) {
      alert('O título da tarefa é obrigatório!');
      return;
    }

    const subtarefasValidas = formData.subtarefas.filter(sub => sub.titulo.trim() !== '');
    
    const tarefaData = {
      ...formData,
      subtarefas: subtarefasValidas
    };

    onSave(tarefaData);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {isEditing ? 'Editar Tarefa' : 'Nova Tarefa'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
            Título *
          </label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Digite o título da tarefa"
            required
          />
        </div>

        <div>
          <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
            Descrição
          </label>
          <textarea
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleInputChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Digite a descrição da tarefa"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Subtarefas
            </label>
            <button
              type="button"
              onClick={addSubtarefa}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              + Adicionar Subtarefa
            </button>
          </div>

          <div className="space-y-3">
            {formData.subtarefas.map((subtarefa, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                <input
                  type="text"
                  value={subtarefa.titulo}
                  onChange={(e) => updateSubtarefa(index, 'titulo', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Título da subtarefa"
                />
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={subtarefa.concluida}
                    onChange={(e) => updateSubtarefa(index, 'concluida', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Concluída</span>
                </label>
                <button
                  type="button"
                  onClick={() => removeSubtarefa(index)}
                  className="px-3 py-2 text-red-500 rounded-md focus:outline-none "
                >
                  <CiCircleRemove />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isEditing ? 'Atualizar' : 'Criar'} Tarefa
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm; 