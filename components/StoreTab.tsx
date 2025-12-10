import React from 'react';

export const StoreTab: React.FC = () => {
  const whatsappCatalogLink = "https://wa.me/c/5511994783930";

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-4 animate-fade-in flex flex-col items-center justify-center min-h-[60vh]">
      
      {/* Ícone Principal */}
      <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100">
         <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
      </div>

      {/* Títulos e Chamada */}
      <div className="text-center mb-10 max-w-xs">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Catálogo Oficial</h2>
        <p className="text-slate-500 leading-relaxed">
          Acesse nosso catálogo exclusivo no WhatsApp para encontrar consultorias, e-books e materiais para acelerar seus resultados.
        </p>
      </div>

      {/* Botão Principal - O único foco da página */}
      <button 
        onClick={() => window.open(whatsappCatalogLink, '_blank')}
        className="w-full bg-emerald-600 text-white font-bold text-lg py-5 rounded-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:scale-[1.02] transition-all flex items-center justify-center group"
      >
         <span className="mr-2">Ver Catálogo no WhatsApp</span>
         <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
      </button>

      {/* Lista de Categorias (Apenas visual, sem preços) */}
      <div className="mt-12 w-full">
         <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">O que você vai encontrar</p>
         
         <div className="grid grid-cols-2 gap-4">
            <div onClick={() => window.open(whatsappCatalogLink, '_blank')} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-emerald-200 transition-colors">
                <span className="text-2xl mb-2">📚</span>
                <span className="font-bold text-slate-700 text-sm">E-books e Guias</span>
            </div>
            <div onClick={() => window.open(whatsappCatalogLink, '_blank')} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-emerald-200 transition-colors">
                <span className="text-2xl mb-2">👨‍⚕️</span>
                <span className="font-bold text-slate-700 text-sm">Consultoria</span>
            </div>
            <div onClick={() => window.open(whatsappCatalogLink, '_blank')} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-emerald-200 transition-colors">
                <span className="text-2xl mb-2">🏋️</span>
                <span className="font-bold text-slate-700 text-sm">Treinos</span>
            </div>
            <div onClick={() => window.open(whatsappCatalogLink, '_blank')} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center cursor-pointer hover:border-emerald-200 transition-colors">
                <span className="text-2xl mb-2">🥗</span>
                <span className="font-bold text-slate-700 text-sm">Receitas Fit</span>
            </div>
         </div>
      </div>

    </div>
  );
};