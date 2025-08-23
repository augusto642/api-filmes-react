# Filmes React 🎬

Este projeto feito para curso fullstack da Codifica +prati construído em React e Vite, consumindo a API do [The Movie Database (TMDb)](https://www.themoviedb.org/), onde mostra uma lista dos melhores filmes e o usuario pode buscar um filme pelo nome e escolher seus filmes favoritos


## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido com as seguintes tecnologias:

-   **[React](https://reactjs.org/)**: Biblioteca para construir interfaces de utilizador.
-   **[Vite](https://vitejs.dev/)**: Ferramenta de build moderna para desenvolvimento frontend.
  
## 🛠️ Como Executar o Projeto Localmente

Para executar este projeto no seu ambiente de desenvolvimento, siga os passos abaixo.

### Pré-requisitos

-   [Node.js](https://nodejs.org/en/) 
-   [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
-   Uma chave de API do [The Movie Database (TMDb)](https://www.themoviedb.org/settings/api).
### Instalação e Configuração

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/filmes-react.git](https://github.com/seu-usuario/filmes-react.git)
    cd filmes-react
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    -   Na raiz do projeto, renomeie o ficheiro `.env.example` para `.env`. Se o ficheiro não existir, crie um novo chamado `.env`.
    -   Abra o ficheiro `.env` e adicione a sua chave da API do TMDb, como no exemplo abaixo:

    ```env
    VITE_API_KEY=api_key=SUA_CHAVE_DA_API_AQUI
    VITE_API=[https://api.themoviedb.org/3/movie/](https://api.themoviedb.org/3/movie/)
    VITE_SEARCH=[https://api.themoviedb.org/3/search/movie](https://api.themoviedb.org/3/search/movie)
    VITE_IMG=[https://image.tmdb.org/t/p/w500/](https://image.tmdb.org/t/p/w500/)
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

5.  Abra o seu navegador e aceda a `http://localhost:5173` (ou o endereço indicado no seu terminal).

