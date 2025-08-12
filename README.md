# Gerenciador de Tarefas - Full Stack

Este repositório contém uma aplicação completa de gerenciamento de tarefas com backend em Node.js/Express e frontend em React.

## 📁 Estrutura do Projeto

```
├── backend/          # API REST em Node.js + Express + PostgreSQL
├── frontend/         # Interface React + Vite + Tailwind CSS
└── README.md         # Este arquivo
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- Docker e Docker Compose (para o banco de dados)
- Git

### Inicialização

#### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd teste-nextrack
```

#### 2. Backend

```bash
# Entre na pasta do backend
cd backend

# Configure as variáveis de ambiente
cp env.example .env

# Inicie o banco de dados PostgreSQL
docker-compose up -d

# Instale as dependências
npm install

# Execute o servidor
npm run dev
```

O backend estará rodando em `http://localhost:3001`

#### 3. Frontend

```bash
# Em um novo terminal, entre na pasta do frontend
cd frontend

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 🔧 Tecnologias Utilizadas

### Backend
- **Node.js** com Express
- **PostgreSQL** como banco de dados
- **Docker** para containerização

### Frontend
- **React 18** com Vite
- **Tailwind CSS** para estilização
- **Axios** para requisições HTTP
- **React Icons** para ícones


## 🐳 Docker

O banco de dados PostgreSQL é executado via Docker Compose. Para iniciar:

```bash
cd backend
docker-compose up -d
```

Para parar:

```bash
docker-compose down
```

## 📝 Notas

- Cada projeto pode ser executado independentemente
- O backend deve estar rodando para o frontend funcionar corretamente
- As portas padrão são: Backend (3001) e Frontend (5173) 