import React from 'react';
import { Package, DollarSign, AlertCircle, Edit3, Trash2, Power } from 'lucide-react';
import StatCard from '../components/StatCard';

const StockManager = ({ products, onEdit, onToggleStatus, onDelete, filterLowStock, setFilterLowStock, searchTerm }) => {
  const LOW_STOCK_LIMIT = 5;
  const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.stock)), 0);
  const alertCount = products.filter(p => p.stock <= LOW_STOCK_LIMIT).length;

  const filtered = products
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(p => filterLowStock ? p.stock <= LOW_STOCK_LIMIT : true);

  return (
    <div className="space-y-10">
      <h2 className="text-4xl font-black uppercase italic tracking-tighter text-white">Gestão de <span className={filterLowStock ? 'text-rose-500' : 'text-blue-500'}>Stock</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Valor Total" value={`R$ ${totalValue.toFixed(2)}`} sub="Capital" icon={DollarSign} color="text-emerald-500" onClick={() => setFilterLowStock(false)} active={!filterLowStock} />
        <StatCard title="Alertas" value={alertCount} sub="Críticos" icon={AlertCircle} color="text-rose-500" onClick={() => setFilterLowStock(true)} active={filterLowStock} />
        <StatCard title="Itens" value={products.length} sub="Total" icon={Package} color="text-blue-500" />
      </div>
      <div className="bg-[#0d1117] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-black/20 text-[10px] font-black uppercase text-slate-600 border-b border-white/5">
            <tr>
              <th className="px-8 py-6">Status</th>
              <th className="px-8 py-6">Produto</th>
              <th className="px-8 py-6 text-center">Stock</th>
              <th className="px-8 py-6">Preço</th>
              <th className="px-8 py-6 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02]">
                <td className="px-8 py-6"><button onClick={() => onToggleStatus(p.id)} className={`p-2 rounded-lg ${p.status ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-600 bg-slate-800'}`}><Power size={16} /></button></td>
                <td className="px-8 py-6 font-bold text-white text-sm">{p.name}</td>
                <td className="px-8 py-6 text-center"><span className={`px-3 py-1 rounded-full text-xs font-black ${p.stock <= LOW_STOCK_LIMIT ? 'bg-rose-500/10 text-rose-500' : 'bg-white/5 text-slate-400'}`}>{p.stock} un.</span></td>
                <td className="px-8 py-6 font-black text-blue-400 italic">R$ {Number(p.price).toFixed(2)}</td>
                <td className="px-8 py-6 text-right space-x-2"><button onClick={() => onEdit(p)} className="p-3 bg-white/5 rounded-xl hover:text-blue-500"><Edit3 size={16} /></button><button onClick={() => onDelete(p.id)} className="p-3 bg-white/5 rounded-xl hover:text-rose-500"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockManager;