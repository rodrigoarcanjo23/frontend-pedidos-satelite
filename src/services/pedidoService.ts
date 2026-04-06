import { api } from './api';
import type { Pedido, ItemPedido, IniciarPedidoDTO, NovoItemDTO } from '../types/pedido';

export const pedidoService = {
  // 1. Listar todos os pedidos
  listarPedidos: async (): Promise<Pedido[]> => {
    const response = await api.get<Pedido[]>('/pedidos');
    return response.data;
  },

  // Busca um pedido específico
  buscarPorId: async (id: string): Promise<Pedido> => {
    const response = await api.get<Pedido>(`/pedidos/${id}`);
    return response.data;
  },

  // 2. Iniciar pedido
  iniciarPedido: async (dto: IniciarPedidoDTO): Promise<Pedido> => {
    const response = await api.post<Pedido>('/pedidos', dto);
    return response.data;
  },

  // 3. Adicionar item
  adicionarItem: async (pedidoId: string, dto: NovoItemDTO): Promise<ItemPedido> => {
    const response = await api.post<ItemPedido>(`/pedidos/${pedidoId}/itens`, dto);
    return response.data;
  },

  // 4. Enviar para financeiro
  enviarParaFinanceiro: async (pedidoId: string): Promise<Pedido> => {
    const response = await api.patch<Pedido>(`/pedidos/${pedidoId}/enviar-financeiro`);
    return response.data;
  },

  // 5. Solicitar Revisão
  solicitarRevisao: async (pedidoId: string): Promise<Pedido> => {
    const response = await api.post<Pedido>(`/pedidos/${pedidoId}/revisoes`);
    return response.data;
  }
};