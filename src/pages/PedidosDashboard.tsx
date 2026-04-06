import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pedidoService } from '../services/pedidoService';
import type { Pedido } from '../types/pedido';

export default function PedidosDashboard() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  // Assim que a tela carregar, ele vai buscar os pedidos no banco!
  useEffect(() => {
    carregarPedidos();
  }, []);

  const carregarPedidos = async () => {
    try {
      const dados = await pedidoService.listarPedidos();
      // Inverte a lista para o pedido mais novo aparecer no topo
      setPedidos(dados.reverse());
    } catch (err: any) {
      setErro('Falha ao carregar os pedidos do banco de dados.');
    }
  };

  const handleNovoPedido = async () => {
    setLoading(true);
    setErro(null);
    try {
      const novoPedido = await pedidoService.iniciarPedido({
        viaproClienteId: 1050,
        representanteId: 7,
      });
      // Adiciona o novo pedido no topo da lista visual
      setPedidos([novoPedido, ...pedidos]);
    } catch (err: any) {
      setErro(err.message || 'Erro ao comunicar com o servidor satélite.');
    } finally {
      setLoading(false);
    }
  };

  // Função auxiliar de design: define a cor da "etiqueta" baseada no status
  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'RASCUNHO': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'ENVIADO_FINANCEIRO': return 'bg-yellow-50 text-yellow-700 border-yellow-300';
      case 'CANCELADO_POR_REVISAO': return 'bg-red-50 text-red-700 border-red-300';
      default: return 'bg-blue-50 text-blue-700 border-blue-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Cabeçalho da Tela */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Meus Pedidos</h1>
            <p className="text-slate-500 mt-1">Gerencie suas vendas e acompanhe os status.</p>
          </div>
          <button 
            onClick={handleNovoPedido}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50"
          >
            {loading ? 'Criando...' : '+ Novo Pedido'}
          </button>
        </header>

        {/* Alerta de Erro */}
        {erro && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
            <p className="font-medium">Atenção</p>
            <p className="text-sm">{erro}</p>
          </div>
        )}

        {/* Grid de Cards de Pedidos */}
        {pedidos.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500">Nenhum pedido encontrado.</p>
            <p className="text-sm text-slate-400 mt-1">Clique em "Novo Pedido" para começar.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pedidos.map((pedido) => (
              <div key={pedido.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getBadgeColor(pedido.statusVenda)}`}>
                    {pedido.statusVenda.replace(/_/g, ' ')}
                  </span>
                  <span className="text-sm font-medium text-slate-400">v{pedido.versao}</span>
                </div>
                
                <div className="mb-4 flex-grow">
                  <p className="text-sm text-slate-500 mb-1">ID do Pedido</p>
                  <p className="text-xs font-mono bg-slate-100 p-1.5 rounded text-slate-600 truncate">
                    {pedido.id}
                  </p>
                </div>

                <div className="flex justify-between items-end mt-6 pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">Valor Total</p>
                    <p className="text-lg font-bold text-slate-800">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pedido.valorTotal)}
                    </p>
                  </div>
                  
                  {/* O Link do React Router que leva para a nova tela de detalhes */}
                  <Link 
                    to={`/pedido/${pedido.id}`} 
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Detalhes &rarr;
                  </Link>
                </div>
                
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}