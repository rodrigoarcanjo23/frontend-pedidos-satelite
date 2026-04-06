import axios from 'axios';

// Criamos uma instância do Axios apontando para o nosso Spring Boot
export const api = axios.create({
  baseURL: 'http://localhost:8081/api', // A porta onde o seu Java está rodando!
});

// Interceptor de resposta: ajuda a formatar os erros que o GlobalExceptionHandler manda
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se o backend mandou aquela nossa mensagem amigável de erro 400, nós a repassamos
    if (error.response && error.response.data && error.response.data.erro) {
      return Promise.reject(new Error(error.response.data.erro));
    }
    return Promise.reject(error);
  }
);