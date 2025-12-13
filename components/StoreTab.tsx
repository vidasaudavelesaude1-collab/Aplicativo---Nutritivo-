import React from 'react';

export const StoreTab: React.FC = () => {
  const whatsappCatalogLink = "https://wa.me/c/5511994783930";

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-4 animate-fade-in flex flex-col items-center justify-center min-h-[70vh]">
      
      {/* Ícone de Destaque Sutil */}
      <div className="w-24 h-24 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-inner border border-emerald-100/50">
         <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
         </svg>
      </div>

      {/* Conteúdo de Texto Centralizado */}
      <div className="text-center mb-12 max-w-xs">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-4 tracking-tight">Nosso Catálogo</h2>
        <p className="text-slate-500 leading-relaxed text-base font-medium">
          Explore todos os nossos produtos, mentorias e guias exclusivos diretamente em nosso catálogo oficial.
        </p>
      </div>

      {/* Botão Único de Conversão */}
      <button 
        onClick={() => window.open(whatsappCatalogLink, '_blank')}
        className="w-full max-w-sm bg-emerald-600 text-white font-bold text-xl py-6 rounded-3xl shadow-2xl shadow-emerald-200 hover:bg-emerald-700 hover:scale-[1.03] transition-all flex items-center justify-center group border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1"
      >
         <span className="mr-3">Ver Catálogo no WhatsApp</span>
         <svg className="w-7 h-7 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
         </svg>
      </button>

      {/* Rodapé de Confiança */}
      <div className="mt-8 flex items-center text-slate-400 text-xs font-semibold uppercase tracking-widest">
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        Ambiente Seguro & Oficial
      </div>

    </div>
  );
};