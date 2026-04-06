# 🚀 Sistema de Pedidos Satélite (ViaPro ERP) - Frontend

![React](https://img.shields.io/badge/React-18+-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)
![Vite](https://img.shields.io/badge/Vite-6+-purple.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4+-06B6D4.svg)

Interface de usuário desenvolvida pela **Bonfirecode** para o sistema satélite de captação de pedidos. O frontend foi desenhado para oferecer uma experiência fluida, rápida e responsiva para representantes de vendas externos.

## 🎯 Arquitetura Visual e UX

A interface não é apenas um "CRUD", ela é uma representação visual das regras de negócio do nosso backend:
* **UI Reativa à Máquina de Estados:** Componentes como o formulário de adicionar itens e os botões de envio só são renderizados se o pedido estiver com o status `RASCUNHO`. Qualquer status de bloqueio transforma a tela em "somente leitura" (Read-Only) automaticamente.
* **Componentização com Tailwind:** O design system foi construído utilizando as classes utilitárias do Tailwind CSS v4 (Zero-Config), permitindo estilização rápida e padronizada (badges dinâmicos por status, grids responsivos).
* **Navegação SPA:** Uso do `react-router-dom` para transições instantâneas entre o Dashboard de Pedidos e a Tela de Detalhes, sem recarregar a página.

## 🛠️ Tecnologias Utilizadas

* **Framework Base:** React + Vite (para build ultrarrápido)
* **Linguagem:** TypeScript (garantindo a mesma tipagem de DTOs do Spring Boot)
* **Estilização:** Tailwind CSS (via plugin `@tailwindcss/vite`)
* **Requisições HTTP:** Axios
* **Roteamento:** React Router DOM

## 📁 Estrutura de Pastas

O projeto segue uma arquitetura limpa e escalável:
* `/src/pages`: Contém as telas principais (`PedidosDashboard`, `PedidoDetalhes`).
* `/src/services`: Camada de comunicação com a API (`api.ts`, `pedidoService.ts`).
* `/src/types`: Interfaces TypeScript espelhando os Models/DTOs do Java (`pedido.ts`).

## 🚀 Como executar o projeto localmente

**Pré-requisito:** Certifique-se de que a API do Backend (Spring Boot) está rodando na porta `8081`.

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/rodrigoarcanjo23/frontend-pedidos-satelite.git](https://github.com/rodrigoarcanjo23/frontend-pedidos-satelite.git)
