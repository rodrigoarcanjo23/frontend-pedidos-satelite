import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PedidosDashboard from './pages/PedidosDashboard';
import PedidoDetalhes from './pages/PedidoDetalhes'; // Vamos criar este arquivo agora!

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PedidosDashboard />} />
        <Route path="/pedido/:id" element={<PedidoDetalhes />} />
      </Routes>
    </BrowserRouter>
  );
}