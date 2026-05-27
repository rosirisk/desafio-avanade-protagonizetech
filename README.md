# 📋 Gerenciador de Tarefas — Desafio Técnico Avanade
### Bootcamp Web Front (Angular + ASP.NET Core) — Protagonize-Tech

Este é um sistema completo de gerenciamento de tarefas (To-Do List) desenvolvido para o desafio técnico da Avanade. A aplicação realiza o CRUD completo de tarefas em tempo real, contando com uma interface responsiva e armazenamento em banco de dados local.

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** Angular 17+ (Componentes Standalone, FormsModule, HttpClient)
* **Estilização:** Bootstrap 5 (Layout responsivo com cores ajustadas para alto contraste conforme a WCAG)
* **Backend:** ASP.NET Core API (C#)
* **ORM:** Entity Framework Core
* **Comunicação:** API REST (JSON)
* **Banco de Dados:** SQLite (Armazenamento em arquivo local `.db`)

---

## 🧠 Decisões de Arquitetura e Ambiente

* **Adoção do SQLite (Autorizado):** O escopo inicial do projeto previa a utilização do SQL Server. Contudo, devido a restrições de hardware no ambiente local de desenvolvimento, foi feita a substituição pelo **SQLite** através do Entity Framework Core.

Por ser uma solução *Zero-Configuration* baseada em arquivo, o SQLite garantiu a leveza necessária para a performance da máquina de desenvolvimento. Essa adaptação trouxe o benefício da **portabilidade máxima**, permitindo que a banca execute a aplicação imediatamente via API REST (JSON), mantendo 100% das regras de negócio e a integridade do mapeamento do ORM originalmente proposto.

## 🚀 Como Executar o Projeto

Certifique-se de ter o **.NET SDK** e o **Node.js** instalados em sua máquina.

### 1. Configurando o Backend (.NET)

1. Abra o terminal na pasta do projeto backend:
   ```bash

   cd backend/TaskApi
   ```

Execute as Migrations do Entity Framework para estruturar o banco SQLite:

```Bash
dotnet ef database update
```
Inicie o servidor do backend:


```Bash
dotnet run
```
Nota: A API estará rodando por padrão em http://localhost:5000 ou https://localhost:5001.


2. Configurando o Frontend (Angular)
Abra um novo terminal na pasta do frontend:

```Bash
cd frontend
```
Instale as dependências do projeto:


```Bash
npm install
```
Inicie o servidor de desenvolvimento do Angular:


```Bash
ng serve
```
Abra o seu navegador e acesse a aplicação em: http://localhost:4200