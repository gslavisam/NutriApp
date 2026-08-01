import React, { useState } from 'react';
import { CustomPlan } from '../types';
import { Plus, X, Trash2, CheckCircle2 } from 'lucide-react';

interface CustomPlanManagerProps {
  onClose: () => void;
  activePlanId: string;
  setActivePlanId: (id: string) => void;
  customPlans: CustomPlan[];
  onUpdatePlans: (plans: CustomPlan[]) => void;
}

export default function CustomPlanManager({ 
  onClose, 
  activePlanId, 
  setActivePlanId, 
  customPlans, 
  onUpdatePlans 
}: CustomPlanManagerProps) {
  const [newPlanName, setNewPlanName] = useState('');

  const addPlan = () => {
    if (!newPlanName.trim()) return;
    const newPlan: CustomPlan = {
      id: Math.random().toString(36).substring(2, 9),
      name: newPlanName.trim(),
      weeks: [
        {
          weekName: 'Nedelja 1',
          days: []
        }
      ]
    };
    onUpdatePlans([...customPlans, newPlan]);
    setNewPlanName('');
  };

  const deletePlan = (id: string) => {
    const updated = customPlans.filter(p => p.id !== id);
    onUpdatePlans(updated);
    if (activePlanId === id) {
      setActivePlanId('official');
    }
  };

  const activatePlan = (id: string) => {
    setActivePlanId(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-[2rem] border border-stone-100 max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
          <h3 className="font-display font-extrabold text-lg text-stone-900">Moji Planovi</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-stone-100 rounded-xl transition">
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          {/* Create New Plan Form */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Kreiraj novi plan ishrane</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newPlanName} 
                onChange={(e) => setNewPlanName(e.target.value)} 
                placeholder="npr. Moj Letnji Plan, Plan za Definiciju..." 
                className="flex-grow p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald-600 text-sm" 
              />
              <button 
                onClick={addPlan} 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs transition shrink-0"
              >
                Dodaj Plan
              </button>
            </div>
          </div>

          {/* List of Plans */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Izaberi aktivni plan</label>
            
            {/* Official Plan Entry */}
            <div className={`p-4 rounded-2xl border transition-all flex justify-between items-center ${
              activePlanId === 'official' 
                ? 'border-emerald-500 bg-emerald-50/40 shadow-xs' 
                : 'border-stone-200/60 bg-white hover:bg-stone-50'
            }`}>
              <div>
                <h4 className="font-bold text-stone-900 text-sm">Zvanični Program Ishrane (12 Nedelja)</h4>
                <p className="text-stone-500 text-xs mt-0.5">Kompletan i strukturiran nutricionistički plan</p>
              </div>
              {activePlanId === 'official' ? (
                <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100/60 px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Aktivan
                </span>
              ) : (
                <button 
                  onClick={() => activatePlan('official')}
                  className="bg-white border border-stone-200 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-stone-50 transition"
                >
                  Aktiviraj
                </button>
              )}
            </div>

            {/* Custom Plans List */}
            {customPlans.length === 0 ? (
              <div className="text-center py-6 text-stone-400 text-xs border border-dashed border-stone-200 rounded-2xl">
                Nema kreiranih prilagođenih planova. Kreirajte svoj prvi plan iznad!
              </div>
            ) : (
              customPlans.map(plan => {
                const isActive = activePlanId === plan.id;
                const isMMPlan = plan.id === 'mm-14-weeks';
                return (
                  <div 
                    key={plan.id} 
                    className={`p-4 rounded-2xl border transition-all flex justify-between items-center ${
                      isActive 
                        ? 'border-emerald-500 bg-emerald-50/40 shadow-xs' 
                        : isMMPlan
                        ? 'border-emerald-200 bg-emerald-50/20 hover:bg-emerald-50/40'
                        : 'border-stone-200/60 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-stone-900 text-sm">{plan.name}</h4>
                        {isMMPlan && (
                          <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Za sina (14 Nedelja)
                          </span>
                        )}
                      </div>
                      <p className="text-stone-500 text-xs mt-0.5">
                        {plan.weeks.length} {plan.weeks.length === 1 ? 'nedelja' : plan.weeks.length < 5 ? 'nedelje' : 'nedelja'}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {isActive ? (
                        <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100/60 px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Aktivan
                        </span>
                      ) : (
                        <button 
                          onClick={() => activatePlan(plan.id)}
                          className="bg-white border border-stone-200 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-stone-50 transition"
                        >
                          Aktiviraj
                        </button>
                      )}
                      
                      {!isMMPlan && (
                        <button 
                          onClick={() => deletePlan(plan.id)} 
                          className="text-stone-400 hover:text-red-500 p-1.5 hover:bg-stone-100 rounded-xl transition"
                          title="Obriši plan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        
        <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end">
          <button 
            onClick={onClose} 
            className="bg-theme-primary text-white font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-theme-primary/90 transition"
          >
            Zatvori
          </button>
        </div>
      </div>
    </div>
  );
}
