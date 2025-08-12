# API - Gerenciador de Tarefas

## 📡 Endpoints da API

**Base URL:** `http://localhost:3001/api/tarefas`

### 📋 Listar Todas as Tarefas
```http
GET /api/tarefas
```

**Resposta:**
```json
[
  {
    "id": 1,
    "titulo": "Estudar React",
    "descricao": "Aprender hooks e componentes",
    "subtarefas": [
      {
        "id": 1,
        "titulo": "useState",
        "concluida": true
      },
      {
        "id": 2,
        "titulo": "useEffect",
        "concluida": false
      }
    ]
  }
]
```

### 🔍 Buscar Tarefa por ID
```http
GET /api/tarefas/:id
```

**Parâmetros:**
- `id` (number): ID da tarefa

**Resposta:**
```json
{
  "id": 1,
  "titulo": "Estudar React",
  "descricao": "Aprender hooks e componentes",
  "subtarefas": [
    {
      "id": 1,
      "titulo": "useState",
      "concluida": true
    }
  ]
}
```

**Erro 404:**
```json
{
  "error": "Tarefa não encontrada"
}
```

### ➕ Criar Nova Tarefa
```http
POST /api/tarefas
```

**Body:**
```json
{
  "titulo": "Nova Tarefa",
  "descricao": "Descrição da tarefa",
  "subtarefas": [
    {
      "titulo": "Subtarefa 1",
      "concluida": false
    }
  ]
}
```

**Campos obrigatórios:**
- `titulo` (string): Título da tarefa

**Campos opcionais:**
- `descricao` (string): Descrição da tarefa
- `subtarefas` (array): Lista de subtarefas

**Resposta (201):**
```json
{
  "id": 2,
  "titulo": "Nova Tarefa",
  "descricao": "Descrição da tarefa",
  "subtarefas": [
    {
      "id": 3,
      "titulo": "Subtarefa 1",
      "concluida": false
    }
  ]
}
```

**Erro 400:**
```json
{
  "error": "Título da tarefa é obrigatório"
}
```

### ✏️ Atualizar Tarefa
```http
PUT /api/tarefas/:id
```

**Parâmetros:**
- `id` (number): ID da tarefa

**Body:**
```json
{
  "titulo": "Tarefa Atualizada",
  "descricao": "Nova descrição",
  "subtarefas": [
    {
      "titulo": "Subtarefa Atualizada",
      "concluida": true
    }
  ]
}
```

**Campos obrigatórios:**
- `titulo` (string): Título da tarefa

**Campos opcionais:**
- `descricao` (string): Descrição da tarefa
- `subtarefas` (array): Lista de subtarefas (substitui todas as existentes)

**Resposta:**
```json
{
  "id": 1,
  "titulo": "Tarefa Atualizada",
  "descricao": "Nova descrição",
  "subtarefas": [
    {
      "id": 4,
      "titulo": "Subtarefa Atualizada",
      "concluida": true
    }
  ]
}
```

**Erro 404:**
```json
{
  "error": "Tarefa não encontrada"
}
```

**Erro 400:**
```json
{
  "error": "Título da tarefa é obrigatório"
}
```

## 📊 Estrutura dos Dados

### Tarefa
```json
{
  "id": "number",
  "titulo": "string",
  "descricao": "string",
  "subtarefas": "array"
}
```

### Subtarefa
```json
{
  "id": "number",
  "titulo": "string",
  "concluida": "boolean"
}
```

## 🔧 Códigos de Status

- **200**: Sucesso
- **201**: Criado com sucesso
- **400**: Erro de validação
- **404**: Recurso não encontrado
- **500**: Erro interno do servidor

