import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Jan', value: 40000 },
  { name: 'Fev', value: 30000 },
  { name: 'Mar', value: 60000 },
  { name: 'Abr', value: 95000 },
  { name: 'Mai', value: 80000 },
  { name: 'Jun', value: 120000 },
  { name: 'Jul', value: 150000 },
];

export const Dashboard: React.FC = () => {
  return (
    <section id="cases" className="py-16 md:py-24 bg-brand-dark text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute -left-20 top-20 w-96 h-96 bg-brand-green rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-16 gap-8">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-2 text-brand-blue">Nossos Números</h2>
            <p className="text-gray-400 font-sans text-sm md:text-base">Transparência total em cada etapa.</p>
          </div>
          
          <div className="w-full md:w-auto bg-white/5 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-4">
             <div className="bg-brand-green p-2 rounded-lg shrink-0">
                <span className="text-brand-blue font-bold text-xl">R$</span>
             </div>
             <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Intermediado</p>
                <p className="text-xl md:text-2xl font-display font-bold text-white">500.000,00</p>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
          
          {/* Active Process List */}
          <div className="space-y-4 md:space-y-6">
             <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="font-display font-semibold text-lg md:text-xl">Processos Ativos</h3>
                <span className="text-xs md:text-sm text-brand-orange font-bold flex items-center gap-1">
                   3 em andamento <ArrowUpRight size={14} className="md:w-4 md:h-4" />
                </span>
             </div>

             {/* Process Item 1 */}
             <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                <div className="flex justify-between mb-2">
                   <span className="font-semibold text-sm md:text-base text-brand-blue">Lote #8821 - Eletrônicos</span>
                   <span className="text-[10px] md:text-xs bg-brand-green px-2 py-1 rounded text-white">Venda</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                   <div className="bg-brand-orange h-full w-[85%] rounded-full group-hover:w-[87%] transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] md:text-xs text-gray-400">
                   <span>Gestão de Estoque</span>
                   <span>85%</span>
                </div>
             </div>

             {/* Process Item 2 */}
             <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                <div className="flex justify-between mb-2">
                   <span className="font-semibold text-sm md:text-base text-white">Lote #9004 - Mobiliário</span>
                   <span className="text-[10px] md:text-xs bg-yellow-600 px-2 py-1 rounded text-white">Avaliação</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                   <div className="bg-yellow-500 h-full w-[30%] rounded-full group-hover:w-[35%] transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] md:text-xs text-gray-400">
                   <span>Inventário Inicial</span>
                   <span>30%</span>
                </div>
             </div>

             {/* Process Item 3 */}
             <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                <div className="flex justify-between mb-2">
                   <span className="font-semibold text-sm md:text-base text-white">Lote #9102 - Maquinário</span>
                   <span className="text-[10px] md:text-xs bg-blue-600 px-2 py-1 rounded text-white">Retirada</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                   <div className="bg-blue-500 h-full w-[60%] rounded-full group-hover:w-[65%] transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] md:text-xs text-gray-400">
                   <span>Logística</span>
                   <span>60%</span>
                </div>
             </div>
          </div>

          {/* Chart */}
          <div className="h-[300px] md:h-[350px] w-full bg-white/5 rounded-3xl p-4 md:p-6 border border-white/5 backdrop-blur-sm shadow-xl">
             <h4 className="text-xs md:text-sm font-semibold text-gray-400 mb-6">Performance de Vendas (YTD)</h4>
             <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D9793D" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#D9793D" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#6B7280" fontSize={12} interval="preserveStartEnd" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#3A3A3A', border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{ stroke: '#FFFFFF', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#D9793D" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
             </ResponsiveContainer>
          </div>

        </div>
      </div>
    </section>
  );
};