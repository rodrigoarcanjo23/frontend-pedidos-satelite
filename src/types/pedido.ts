// Os mesmos status que temos no nosso Enum do Java
export type StatusVenda = 
  | 'RASCUNHO' 
  | 'PAUSADO' 
  | 'EM_ANALISE' 
  | 'ENVIADO_FINANCEIRO' 
  | 'FATURADO' 
  | 'CANCELADO' 
  | 'CANCELADO_POR_REVISAO';

export interface ItemPedido {
  id: string;
  viaproProdutoId: number;
  nomeProdutoSnapshot: string;
  precoUnitarioSnapshot: number;
  quantidade: number;
}

export interface Pedido {
  id: string;
  viaproClienteId: number;
  representanteId: number;
  statusVenda: StatusVenda;
  versao: number;
  pedidoOriginalId: string | null;
  valorTotal: number;
  criadoEm: string;
  atualizadoEm: string;
  bloqueadoParaEdicao: boolean;
  itens?: ItemPedido[];
}


// DTOs que usamos para enviar dados
export interface IniciarPedidoDTO {
  viaproClienteId: number;
  representanteId: number;
}

export interface NovoItemDTO {
  viaproProdutoId: number;
  quantidade: number;
}