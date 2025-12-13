import React, { useState, useMemo } from 'react';
import { User, UserGoal, UserStats, FoodAnalysis, RecipeSearchResult, ActivityLevel } from '../types';
import { FoodAnalysisResult } from './FoodAnalysisResult';

interface ProfileTabProps {
  user: User;
  userStats: UserStats;
  setUserStats: (stats: UserStats) => void;
  favorites: FoodAnalysis[];
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleProfilePicChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleFavorite: (item: FoodAnalysis) => void;
  savedRecipes: RecipeSearchResult[];
  onSelectRecipe: (recipe: RecipeSearchResult) => void;
  onDeleteRecipe: (id: string) => void;
  onShareRecipe: (recipe: RecipeSearchResult) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  user,
  userStats,
  setUserStats,
  favorites,
  onUpdateUser,
  onLogout,
  fileInputRef,
  handleProfilePicChange,
  onToggleFavorite,
  savedRecipes,
  onSelectRecipe,
  onDeleteRecipe,
  onShareRecipe,
}) => {
  const [viewingFavorite, setViewingFavorite] = useState<FoodAnalysis | null>(null);

  const handleStatChange = (field: keyof UserStats, value: string) => {
    setUserStats({ ...userStats, [field]: value });
    if (field === 'weight') {
      onUpdateUser({ ...user, lastWeightUpdate: Date.now() });
    }
  };

  const handleGoalChange = (newGoal: UserGoal) => {
    onUpdateUser({ ...user, goal: newGoal });
  };

  // --- LÓGICA DA CALCULADORA NUTRICIONAL ---
  const nutritionResults = useMemo(() => {
    const { weight, height, age, gender, activityLevel } = userStats;
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a) || w <= 0 || h <= 0 || a <= 0) return null;

    // BMR Mifflin-St Jeor (Padrão Ouro em Nutrição)
    let bmr = (10 * w) + (6.25 * h) - (5 * a);
    bmr = gender === 'Masculino' ? bmr + 5 : bmr - 161;

    // Fator de Atividade
    const activityFactors: Record<string, number> = {
      [ActivityLevel.SEDENTARY]: 1.2,
      [ActivityLevel.LIGHT]: 1.375,
      [ActivityLevel.MODERATE]: 1.55,
      [ActivityLevel.INTENSE]: 1.725,
      [ActivityLevel.ATHLETE]: 1.9
    };
    const factor = activityLevel ? activityFactors[activityLevel] : 1.2;
    const tdee = bmr * factor;

    // Ajuste Fino por Objetivo
    let targetCalories = tdee;
    if (user.goal === UserGoal.LOSE_WEIGHT) targetCalories -= 500;
    if (user.goal === UserGoal.GAIN_MUSCLE) targetCalories += 300;
    if (user.goal === UserGoal.GAIN_WEIGHT) targetCalories += 500;

    // Distribuição Ótima de Macros
    // Proteína: 1.8g a 2.2g por kg dependendo do foco
    const proteinG = (user.goal === UserGoal.GAIN_MUSCLE || user.goal === UserGoal.LOSE_WEIGHT) ? w * 2.0 : w * 1.6;
    // Gordura: 0.8g a 1g por kg (Essencial para hormônios)
    const fatG = w * 0.9;
    // Carboidratos: O restante das calorias
    const carbsG = (targetCalories - (proteinG * 4) - (fatG * 9)) / 4;

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      target: Math.round(targetCalories),
      macros: {
        p: Math.round(proteinG),
        c: Math.round(carbsG),
        f: Math.round(fatG)
      }
    };
  }, [userStats, user.goal]);

  const getGoalTips = () => {
    switch (user.goal) {
      case UserGoal.LOSE_WEIGHT:
        return [
          "Priorize o consumo de fibras (folhas e legumes) antes do prato principal.",
          "Beber 3L de água por dia ajuda na termogênese e saciedade.",
          "Mantenha o sono em dia para controlar os hormônios da fome (Grelina).",
          "Evite calorias líquidas; prefira comer a fruta ao invés do suco."
        ];
      case UserGoal.GAIN_MUSCLE:
        return [
          "Distribua suas proteínas em pelo menos 4 a 5 refeições ao dia.",
          "O carboidrato é seu melhor amigo para o treino render de verdade.",
          "Consistência no treino de força é a chave para o anabolismo.",
          "Considere suplementar Creatina, é o suplemento mais estudado e eficaz."
        ];
      case UserGoal.GAIN_WEIGHT:
        return [
          "Aposte em alimentos densos: azeite, oleaginosas, pasta de amendoim.",
          "Faça refeições líquidas completas se o apetite for baixo.",
          "Tente não pular nenhuma refeição, o superávit precisa ser constante.",
          "Adicione farelo de aveia em iogurtes e frutas para mais calorias limpas."
        ];
      case UserGoal.MAINTAIN:
        return [
          "Equilibre a regra 80/20: 80% natural, 20% flexível.",
          "Continue monitorando seu peso uma vez por semana.",
          "Foque na qualidade dos micronutrientes para longevidade.",
          "Mantenha-se ativo mesmo nos dias de descanso (passos diários)."
        ];
      default:
        return ["Saúde em primeiro lugar: coma limpo e treine sempre."];
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-4 animate-fade-in space-y-8">
      
      {/* 1. Perfil Header */}
      <div className="flex flex-col items-center py-2">
        <div className="relative group cursor-pointer mb-4" onClick={() => fileInputRef.current?.click()}>
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 overflow-hidden border-4 border-white shadow-xl ring-2 ring-emerald-500/20">
            {user.avatar ? (
              <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            )}
          </div>
          <div className="absolute bottom-0 right-0 bg-emerald-500 text-white p-2 rounded-full border-2 border-white shadow-sm">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleProfilePicChange} accept="image/*" className="hidden" />
        </div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">{user.name}</h2>
        <p className="text-slate-400 text-sm font-medium">{user.email}</p>
      </div>

      {/* 2. ENTRADA DE DADOS */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8">
        <h3 className="font-extrabold text-slate-800 mb-6 flex items-center text-lg">
          <span className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 mr-3 shadow-inner">📊</span>
          Seus Dados Biométricos
        </h3>

        <div className="grid grid-cols-2 gap-5 mb-6">
          <div className="space-y-1">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Peso (kg)</label>
            <input
              type="number"
              value={userStats.weight}
              onChange={(e) => handleStatChange('weight', e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
              placeholder="Ex: 75"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Altura (cm)</label>
            <input
              type="number"
              value={userStats.height}
              onChange={(e) => handleStatChange('height', e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
              placeholder="Ex: 175"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Idade</label>
            <input
              type="number"
              value={userStats.age}
              onChange={(e) => handleStatChange('age', e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
              placeholder="Ex: 28"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Sexo</label>
            <select
              value={userStats.gender}
              onChange={(e) => handleStatChange('gender', e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none appearance-none"
            >
              <option value="Feminino">Feminino</option>
              <option value="Masculino">Masculino</option>
            </select>
          </div>
        </div>

        <div className="mb-6 space-y-1">
           <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Nível de Atividade</label>
           <select
              value={userStats.activityLevel || ActivityLevel.SEDENTARY}
              onChange={(e) => handleStatChange('activityLevel', e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none appearance-none"
            >
              {Object.values(ActivityLevel).map(lvl => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
        </div>

        <div className="space-y-3">
          <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Objetivo</label>
          <div className="grid grid-cols-2 gap-3">
            {Object.values(UserGoal).map((g) => (
              <button
                key={g}
                onClick={() => handleGoalChange(g)}
                className={`p-4 rounded-2xl text-xs font-black transition-all border-2 ${user.goal === g ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-100 scale-[1.02]' : 'bg-white text-slate-500 border-slate-100 hover:border-emerald-200'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. RESULTADOS (APARECEM ABAIXO DO FORMULÁRIO) */}
      {nutritionResults ? (
        <div className="space-y-6 animate-slide-up">
          <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden">
             {/* Efeitos Visuais */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-[60px]"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px]"></div>
             
             <div className="relative z-10">
                <div className="flex justify-between items-end mb-8">
                   <div>
                      <h3 className="text-emerald-400 font-black text-[10px] uppercase tracking-widest mb-2 flex items-center">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                        Sua Meta Diária de Calorias
                      </h3>
                      <p className="text-5xl font-black tracking-tighter">
                        {nutritionResults.target} 
                        <span className="text-lg font-medium text-slate-500 ml-2">kcal</span>
                      </p>
                   </div>
                   <div className="text-right pb-1">
                      <span className="block text-[9px] text-slate-400 font-black uppercase tracking-widest">Base Metabólica</span>
                      <span className="text-sm font-bold text-slate-300">{nutritionResults.bmr} kcal</span>
                   </div>
                </div>

                {/* Macros Grid */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                   <div className="bg-white/5 backdrop-blur-md rounded-3xl p-4 border border-white/10 flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center mb-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      </div>
                      <span className="text-[9px] font-black text-blue-400 uppercase tracking-tighter mb-1">Proteínas</span>
                      <span className="text-2xl font-black">{nutritionResults.macros.p}g</span>
                   </div>
                   <div className="bg-white/5 backdrop-blur-md rounded-3xl p-4 border border-white/10 flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center mb-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                      </div>
                      <span className="text-[9px] font-black text-orange-400 uppercase tracking-tighter mb-1">Carbos</span>
                      <span className="text-2xl font-black">{nutritionResults.macros.c}g</span>
                   </div>
                   <div className="bg-white/5 backdrop-blur-md rounded-3xl p-4 border border-white/10 flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      </div>
                      <span className="text-[9px] font-black text-emerald-400 uppercase tracking-tighter mb-1">Gorduras</span>
                      <span className="text-2xl font-black">{nutritionResults.macros.f}g</span>
                   </div>
                </div>

                {/* Estratégia de Dicas */}
                <div className="bg-emerald-500/10 rounded-[2rem] p-6 border border-emerald-500/20">
                   <h4 className="text-emerald-400 text-xs font-black uppercase tracking-widest mb-4 flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 10-2 0v1a1 1 0 102 0zM13 16v-1a1 1 0 10-2 0v1a1 1 0 102 0zM14.95 15.05a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707z" />
                      </svg>
                      Dicas do Nutricionista IA
                   </h4>
                   <ul className="space-y-3">
                      {getGoalTips().map((tip, i) => (
                        <li key={i} className="text-[13px] text-slate-300 flex items-start leading-relaxed">
                           <span className="text-emerald-500 mr-3 mt-1 shrink-0">
                             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                           </span> 
                           {tip}
                        </li>
                      ))}
                   </ul>
                </div>
             </div>
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 border border-amber-100 rounded-[2rem] p-8 text-center animate-pulse">
           <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⏳</span>
           </div>
           <p className="text-amber-700 font-black text-sm uppercase tracking-widest mb-1">Pronto para Calcular</p>
           <p className="text-amber-600/70 text-xs font-medium">Preencha seu peso, altura e idade para que a IA gere sua meta nutricional completa e gratuita agora mesmo!</p>
        </div>
      )}

      {/* 4. Rodapé e Sair */}
      <div className="pt-4 flex flex-col items-center space-y-4">
          <button
            onClick={onLogout}
            className="text-slate-400 font-black hover:text-red-500 transition-colors text-[11px] uppercase tracking-[0.2em] py-2"
          >
            Sair da minha conta
          </button>
          <div className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
            Vida Saudável é Saúde • 100% Gratuito
          </div>
      </div>

      {/* Modal de Detalhes dos Favoritos */}
      {viewingFavorite && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setViewingFavorite(null)}></div>
          <div className="relative bg-white w-full max-w-lg h-[85vh] sm:h-auto sm:max-h-[85vh] rounded-t-[3rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-slide-up">
            <div className="p-6 overflow-y-auto custom-scrollbar">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-black text-slate-800 text-lg">Detalhes Salvos</h3>
                  <button onClick={() => setViewingFavorite(null)} className="p-2 bg-slate-100 rounded-full"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
               </div>
              <FoodAnalysisResult
                data={viewingFavorite}
                history={[]}
                onSelectHistoryItem={() => { }}
                onSave={onToggleFavorite}
                isSaved={true}
                userGoal={user.goal}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};