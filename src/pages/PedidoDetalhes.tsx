import { useState, useEffect, FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { pedidoService } from '../services/pedidoService';
import type { Pedido } from '../types/pedido';

export default function PedidoDetalhes() {
  const { id } = useParams<{ id: string }>(); // Pega o ID da URL
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Estados do formulário de novo item
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('1');
  const [adicionando, setAdicionando] = useState(false);

  useEffect(() => {
    if (id) carregarPedido();
  }, [id]);

  const carregarPedido = async () => {
    try {
      const dados = await pedidoService.buscarPorId(id!);
      setPedido(dados);
    } catch (err: any) {
      setErro('Falha ao carregar os detalhes do pedido.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdicionarItem = async (e: FormEvent) => {
    e.preventDefault();
    if (!pedido) return;
    setAdicionando(true);
    setErro(null);

    try {
      await pedidoService.adicionarItem(pedido.id, {
        viaproProdutoId: Number(produtoId),
        quantidade: Number(quantidade)
      });
      setProdutoId(''); // Limpa o form
      setQuantidade('1');
      await carregarPedido(); // Recarrega o pedido para atualizar a lista e o Valor Total
    } catch (err: any) {
      setErro(err.message || 'Erro ao adicionar item. Verifique se o produto existe.');
    } finally {
      setAdicionando(false);
    }
  };

  const handleEnviarFinanceiro = async () => {
    if (!pedido) return;
    setLoading(true);
    try {
      await pedidoService.enviarParaFinanceiro(pedido.id);
      await carregarPedido(); // Recarrega para vermos o status mudar para bloqueado!
    } catch (err: any) {
      setErro(err.message || 'Erro ao enviar para o financeiro.');
      setLoading(false);
    }
  };

  if (loading && !pedido) return <div className="p-8 text-center">Carregando pedido...</div>;
  if (!pedido) return <div className="p-8 text-center text-red-500">Pedido não encontrado!</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Botão Voltar */}
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium text-sm mb-6 inline-block">
          &larr; Voltar para o Dashboard
        </Link>

        {/* Cabeçalho do Pedido */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Pedido <span className="text-slate-400 font-mono text-lg">#{pedido.id.substring(0,8)}</span></h1>
            <p className="text-sm text-slate-500 mt-1">
              Status atual: <strong className="text-slate-700">{pedido.statusVenda.replace(/_/g, ' ')}</strong>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Valor Total</p>
            <p className="text-3xl font-bold text-blue-600">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pedido.valorTotal)}
            </p>
          </div>
        </div>

        {erro && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
            <p className="text-sm">{erro}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Coluna da Esquerda: Itens do Pedido */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Formulário de Adicionar Item (Só aparece se NÃO estiver bloqueado) */}
            {pedido.statusVenda === 'RASCUNHO' && (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4">Adicionar Produto</h3>
                <form onSubmit={handleAdicionarItem} className="flex gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-xs text-slate-500 mb-1">ID Produto (Viapro)</label>
                    <input 
                      type="number" required value={produtoId} onChange={e => setProdutoId(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
                      placeholder="Ex: 15"
                    />
                  </div>
                  <div className="w-24">
                    <label className="block text-xs text-slate-500 mb-1">Qtd.</label>
                    <input 
                      type="number" min="1" required value={quantidade} onChange={e => setQuantidade(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                  <button 
                    type="submit" disabled={adicionando}
                    className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 h-[38px]"
                  >
                    {adicionando ? '...' : 'Adicionar'}
                  </button>
                </form>
              </div>
            )}

            {/* Lista de Itens */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Itens no Carrinho ({pedido.itens?.length || 0})</h3>
              {pedido.itens && pedido.itens.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                  {pedido.itens.map((item) => (
                    <li key={item.id} className="py-3 flex justify-between items-center">
                      <div>
                        <p className="font-medium text-slate-700">{item.nomeProdutoSnapshot}</p>
                        <p className="text-xs text-slate-500">ID: {item.viaproProdutoId} &bull; Qtd: {item.quantidade}x</p>
                      </div>
                      <p className="font-bold text-slate-800">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.precoUnitarioSnapshot * item.quantidade)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500 text-center py-4">Nenhum item adicionado ainda.</p>
              )}
            </div>
          </div>

          {/* Coluna da Direita: Ações da Máquina de Estados */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Ações</h3>
              
              {!pedido.bloqueadoParaEdicao ? (
                <button 
                  onClick={handleEnviarFinanceiro}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold shadow-sm transition-colors"
                >
                  Confirmar Venda 
                </button>
              ) : (
                <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800 font-medium mb-2">Pedido Bloqueado</p>
                  <button className="w-full bg-white border border-yellow-300 text-yellow-700 hover:bg-yellow-100 py-2 rounded-lg font-bold transition-colors">
                    Solicitar Revisão
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}