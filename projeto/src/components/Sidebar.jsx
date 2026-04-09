import React from 'react';
import { LayoutDashboard, AlertCircle, TrendingUp } from 'lucide-react';

const Sidebar = ({ filterLowStock, setFilterLowStock }) => (
  <aside className="w-72 bg-[#0d1117] border-r border-white/5 hidden lg:flex flex-col p-6">
    <div className="flex items-center gap-3 mb-12 px-2">
      <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center font-black italic text-white shadow-lg">GS</div>
      <div>
        <h1 className="font-black uppercase tracking-tighter text-lg leading-none text-white">GS & IGOR</h1>
        <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">Gestão de Elite</span>
      </div>
    </div>
    <nav className="flex-grow space-y-2">
      <button 
        onClick={() => setFilterLowStock(false)}
        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${!filterLowStock ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white/5'}`}
      >
        <LayoutDashboard size={20} />
        <span className="font-bold text-sm uppercase italic tracking-tighter">Geral</span>
      </button>
      <button 
        onClick={() => setFilterLowStock(true)}
        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${filterLowStock ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white/5'}`}
      >
        <AlertCircle size={20} />
        <span className="font-bold text-sm uppercase italic tracking-tighter">Stock Baixo</span>
      </button>
    </nav>
    <div className="pt-6 border-t border-white/5 flex items-center gap-2 opacity-30">
      <TrendingUp size={12} className="text-blue-500" />
      <span className="text-[8px] font-black uppercase tracking-widest">v1.0.4 - Operacional</span>
    </div>
  </aside>
);

export default Sidebar;