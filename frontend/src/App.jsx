import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { tarefasService } from './services/task';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTarefa, setEditingTarefa] = useState(null);

  const loadTarefas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tarefasService.getTarefas();
      setTarefas(data);
    } catch (err) {
      console.error('Erro ao carregar tarefas:', err);
      setError('Erro ao carregar as tarefas. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTarefas();
  }, []);

  const handleSaveTarefa = async (tarefaData) => {
    try {
      if (editingTarefa) {
        await tarefasService.updateTarefa(editingTarefa.id, tarefaData);
        setTarefas(prev => prev.map(tarefa => 
          tarefa.id === editingTarefa.id 
            ? { ...tarefa, ...tarefaData }
            : tarefa
        ));
      } else {
        const novaTarefa = await tarefasService.createTarefa(tarefaData);
        setTarefas(prev => [...prev, novaTarefa]);
      }
      
      setShowForm(false);
      setEditingTarefa(null);
    } catch (err) {
      console.error('Erro ao salvar tarefa:', err);
      alert('Erro ao salvar a tarefa. Tente novamente.');
    }
  };

  const handleEditTarefa = (tarefa) => {
    setEditingTarefa(tarefa);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setShowForm(false);
    setEditingTarefa(null);
  };

  const handleNewTarefa = () => {
    setEditingTarefa(null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando tarefas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Erro</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={loadTarefas}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Gerenciador de Tarefas
              </h1>
              <p className="text-gray-600">
                Organize suas tarefas e subtarefas de forma eficiente
              </p>
            </div>
            <button
              onClick={handleNewTarefa}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
            >
              + Nova Tarefa
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">{tarefas.length}</div>
              <div className="text-sm text-gray-600">Total de Tarefas</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-green-600">
                {tarefas.reduce((total, tarefa) => 
                  total + (tarefa.subtarefas ? tarefa.subtarefas.length : 0), 0
                )}
              </div>
              <div className="text-sm text-gray-600">Total de Subtarefas</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-purple-600">
                {tarefas.reduce((total, tarefa) => 
                  total + (tarefa.subtarefas ? tarefa.subtarefas.filter(sub => sub.concluida).length : 0), 0
                )}
              </div>
              <div className="text-sm text-gray-600">Subtarefas Concluídas</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Suas Tarefas
              </h2>
              <TaskList 
                tarefas={tarefas}
                onEdit={handleEditTarefa}
                onSave={handleSaveTarefa}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            {showForm && (
              <TaskForm
                tarefa={editingTarefa}
                onSave={handleSaveTarefa}
                onCancel={handleCancelEdit}
              />
            )}
            
            {!showForm && (
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-gray-400 text-4xl mb-4">
                  ✏️
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Criar Nova Tarefa
                </h3>
                <p className="text-gray-500 mb-4">
                  Clique no botão "Nova Tarefa" para começar
                </p>
                <button
                  onClick={handleNewTarefa}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Criar Tarefa
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App; 