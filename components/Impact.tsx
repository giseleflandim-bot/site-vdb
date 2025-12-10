import React from 'react';
import { HelpCircle, Clock, Users, DollarSign, Leaf, ShieldCheck, ArrowRight, Zap } from 'lucide-react';

export const Impact: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark mb-4">
            Identificou sua empresa <span className="text-brand-orange">aqui</span>?
          </h2>
          <p className="font-sans text-gray-500 text-lg">
            Muitos gestores enfrentam os mesmos desafios ao lidar com infraestrutura e mudanças.
          </p>
        </div>

        {/* The Comparison Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Column 1: The Pain Points (Perguntas de Conexão) */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all duration-300">
            <div className="absolute top-0 left-0 w-2 h-full bg-brand-orange/80"></div>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-orange-50 rounded-xl text-brand-orange">
                <HelpCircle size={28} strokeWidth={2.5} />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-800">Sua realidade atual</h3>
            </div>

            <div className="space-y-6">
              {/* Pain Point 1 */}
              <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-default">
                <HelpCircle className="text-brand-orange w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Não sabe o que fazer com o material antigo?</h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    Móveis, eletrônicos e itens acumulados em depósitos que você não usa mais, mas não sabe como descartar corretamente ou vender.
                  </p>
                </div>
              </div>

              {/* Pain Point 2 */}
              <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-default">
                <Clock className="text-brand-orange w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Precisa desocupar o imóvel com urgência?</h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    O prazo de entrega das chaves está acabando, o aluguel é caro e você precisa do espaço limpo e vazio "para ontem".
                  </p>
                </div>
              </div>

              {/* Pain Point 3 */}
              <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-default">
                <Users className="text-brand-orange w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Sem equipe para resolver essa "dor de cabeça"?</h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    Sua equipe de Facilities ou Compras já está sobrecarregada e não tem tempo para catalogar, desmontar e negociar itens usados.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: The Solution (A Resposta) */}
          <div className="bg-brand-dark rounded-3xl p-8 shadow-xl relative overflow-hidden transform lg:-translate-y-4 border border-gray-700 flex flex-col justify-between">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green opacity-20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-8 relative z-10">
                <div className="p-3 bg-brand-green rounded-xl text-white">
                  <Zap size={28} strokeWidth={2.5} />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">Nós resolvemos para você</h3>
              </div>

              <div className="space-y-6 relative z-10">
                {/* Solution Item 1 */}
                <div className="group/item flex gap-4 items-start p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-green/50 transition-all duration-300">
                  <div className="bg-brand-green/20 p-2 rounded-lg text-brand-blue group-hover/item:text-brand-green transition-colors">
                      <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg group-hover/item:text-brand-green transition-colors">Transformamos o problema em Receita</h4>
                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                      Vendemos o que está parado e colocamos dinheiro no seu caixa.
                    </p>
                  </div>
                </div>

                {/* Solution Item 2 */}
                <div className="group/item flex gap-4 items-start p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-green/50 transition-all duration-300">
                  <div className="bg-brand-green/20 p-2 rounded-lg text-brand-blue group-hover/item:text-brand-green transition-colors">
                      <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg group-hover/item:text-brand-green transition-colors">Gestão Total (End-to-End)</h4>
                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                      Assumimos a desmontagem, logística, armazenamento e a venda final. Você não se preocupa com nada.
                    </p>
                  </div>
                </div>

                {/* Solution Item 3 */}
                <div className="group/item flex gap-4 items-start p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-green/50 transition-all duration-300">
                  <div className="bg-brand-green/20 p-2 rounded-lg text-brand-blue group-hover/item:text-brand-green transition-colors">
                      <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg group-hover/item:text-brand-green transition-colors">Destinação Consciente</h4>
                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                      O que não for vendido é doado ou reciclado com certificação, garantindo compliance ESG.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end relative z-10">
                <button 
                  onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 text-sm font-bold text-brand-green bg-white px-6 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
                >
                    QUERO UMA AVALIAÇÃO AGORA <ArrowRight size={16} />
                </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};