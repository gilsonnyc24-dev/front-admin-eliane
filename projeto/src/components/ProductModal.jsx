import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const ProductModal = ({ isOpen, onClose, onSave, product }) => {
  const [formData, setFormData] = useState({ name: '', price: '', stock: 0, status: true });

  useEffect(() => {
    if (product) setFormData(product);
    else setFormData({ name: '', price: '', stock: 0, status: true });
  }, [product, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="bg-[#0d1117] border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-black/20 text-white">
          <h2 className="text-xl font-black uppercase italic tracking-tighter">{product ? 'Editar Registo' : 'Novo Ativo GS'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-slate-400"><X size={20} /></button>
        </div>
        <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Descrição</label>
            <input required className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 text-sm text-white focus:border-blue-500 outline-none transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Preço (R$)</label>
              <input type="number" step="0.01" required className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 text-sm text-white focus:border-blue-500 outline-none" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-500 ml-2">Stock</label>
              <input type="number" required className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 text-sm text-white focus:border-blue-500 outline-none" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full py-5 bg-blue-600 rounded-2xl text-[10px] font-black uppercase text-white hover:bg-blue-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 mt-4">
            <Save size={16} /> Confirmar Dados
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;