import React from 'react';
import { Search, Plus } from 'lucide-react';

const Navbar = ({ onAddClick, searchTerm, setSearchTerm }) => (
  <header className="sticky top-0 z-40 bg-[#010409]/80 backdrop-blur-xl border-b border-white/5 px-8 py-5 flex items-center justify-between">
    <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/5 focus-within:border-blue-500/50 transition-all">
      <Search size={16} className="text-slate-500" />
      <input 
        type="text" 
        placeholder="Procurar produtos..." 
        className="bg-transparent border-none outline-none text-sm w-64 text-slate-300"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
    <button onClick={onAddClick} className="bg-blue-600 hover:bg-blue-500 p-2.5 rounded-xl text-white transition-all shadow-lg shadow-blue-600/20 active:scale-95">
      <Plus size={20} />
    </button>
  </header>
);

export default Navbar;