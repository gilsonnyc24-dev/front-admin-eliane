import React from 'react';

const StatCard = ({ title, value, sub, icon: Icon, color, onClick, active }) => (
  <div 
    onClick={onClick}
    className={`p-6 rounded-[2rem] border transition-all cursor-pointer group ${
      active 
      ? 'bg-blue-600/10 border-blue-500 shadow-xl shadow-blue-500/10' 
      : 'bg-[#0d1117] border-white/5 hover:border-white/20'
    }`}
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl bg-black/40 border border-white/5 group-hover:scale-110 transition-transform ${color}`}>
        <Icon size={24} />
      </div>
    </div>
    <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{title}</h3>
    <p className="text-2xl font-black text-white italic tracking-tighter">{value}</p>
    <p className="text-[10px] text-slate-600 font-bold uppercase mt-2">{sub}</p>
  </div>
);

export default StatCard;