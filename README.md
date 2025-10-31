# 💡 Thoughts

Um projeto CRUD (Create, Read, Update, Delete) de "Pensamentos" construído com Node.js, Express e Handlebars. Os usuários podem se registrar, fazer login e gerenciar suas próprias postagens.

## ✨ Funcionalidades

* **Autenticação de Usuário:**
    * Cadastro de novos usuários (com hash de senha usando `bcrypt`).
    * Login e Logout (usando `express-session` para gerenciar sessões).
* **Gerenciamento de Pensamentos (CRUD):**
    * **Criar:** Usuários logados podem adicionar novos pensamentos.
    * **Ler:**
        * Página inicial pública que exibe os pensamentos de todos os usuários.
        * Dashboard privado onde o usuário vê apenas os seus próprios pensamentos.
    * **Atualizar:** Usuários podem editar seus próprios pensamentos.
    * **Deletar:** Usuários podem remover seus próprios pensamentos.
* **Middleware de Proteção:** Rotas de dashboard e gerenciamento de pensamentos são protegidas, exigindo que o usuário esteja logado.

## 🛠️ Tecnologias Utilizadas

* **Backend:** Node.js, Express.js
* **Banco de Dados:** MySQL
* **ORM:** Sequelize
* **View Engine:** Express Handlebars
* **Autenticação:** `express-session`, `bcrypt.js`
* **Mensagens Flash:** `connect-flash` (para mensagens de feedback como "Login realizado com sucesso!").

## 🚀 Como Executar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/Conehero-Nicolas/THOUGHTS.git](https://github.com/Conehero-Nicolas/THOUGHTS.git)
    cd THOUGHTS
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure o Banco de Dados:**
    * Certifique-se de que você possui o MySQL instalado e rodando.
    * Crie um banco de dados chamado `nodethoughts2` (conforme definido em `db/conn.js`).
    * O projeto está configurado para conectar como `root` sem senha em `localhost`. Se suas credenciais do MySQL forem diferentes, ajuste o arquivo `db/conn.js`.

4.  **Inicie o servidor:**
    (Este comando executa o `nodemon index.js`, com base no `package.json` padrão de projetos assim)
    ```bash
    npm start
    ```

5.  Acesse `http://localhost:3000` (ou a porta que você configurou) no seu navegador.
