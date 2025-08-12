import React from 'react';

const TaskList = ({ tarefas, onEdit, onSave }) => {
  const handleEdit = (tarefa) => {
    onEdit(tarefa);
  };

  const handleSave = async (tarefa) => {
    try {
      await onSave(tarefa);
    } catch (error) {
      console.error('Erro ao salvar tarefa:', error);
      alert('Erro ao salvar a tarefa. Tente novamente.');
    }
  };

  if (!tarefas || tarefas.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <div className="text-gray-500 text-lg mb-4">
          📝
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Nenhuma tarefa encontrada
        </h3>
        <p className="text-gray-500">
          Crie sua primeira tarefa para começar!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tarefas.map((tarefa) => (
        <div key={tarefa.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {tarefa.titulo}
              </h3>
              {tarefa.descricao && (
                <p className="text-gray-600 mb-4">
                  {tarefa.descricao}
                </p>
              )}
            </div>
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => handleEdit(tarefa)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Editar
              </button>
              
            </div>
          </div>

          {tarefa.subtarefas && tarefa.subtarefas.length > 0 && (
            <div className="border-t pt-4">
              <h4 className="text-lg font-medium text-gray-700 mb-3">
                Subtarefas ({tarefa.subtarefas.length})
              </h4>
              <div className="space-y-2">
                {tarefa.subtarefas.map((subtarefa, index) => (
                  <div
                    key={index}
                    className={`flex items-center p-3 rounded-md ${
                      subtarefa.concluida 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        subtarefa.concluida 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-gray-300'
                      }`}>
                        {subtarefa.concluida && (
                          <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${
                        subtarefa.concluida 
                          ? 'text-green-700 line-through' 
                          : 'text-gray-700'
                      }`}>
                        {subtarefa.titulo}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      subtarefa.concluida 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {subtarefa.concluida ? 'Concluída' : 'Pendente'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between text-sm text-gray-500">
              <span>
                {tarefa.subtarefas && tarefa.subtarefas.length > 0 ? (
                  `${tarefa.subtarefas.filter(sub => sub.concluida).length} de ${tarefa.subtarefas.length} subtarefas concluídas`
                ) : (
                  'Nenhuma subtarefa'
                )}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList; 