import React, { useState } from 'react';
import { ClipboardCheck, Truck, TrendingUp } from 'lucide-react';
import { ServiceCard } from '../types';

const services: ServiceCard[] = [
  {
    id: 1,
    title: 'Avaliação',
    icon: <ClipboardCheck className="w-8 h-8" />,
    shortDescription: 'Análise técnica precisa.',
    fullDescription: 'Inventário completo e precificação baseada no mercado atual.'
  },
  {
    id: 2,
    title: 'Retirada',
    icon: <Truck className="w-8 h-8" />,
    shortDescription: 'Logística 100% integrada.',
    fullDescription: 'Equipe especializada para desmontagem e transporte seguro.'
  },
  {
    id: 3,
    title: 'Gestão & Venda',
    icon: <TrendingUp className="w-8 h-8" />,
    shortDescription: 'Maximize seu retorno.',
    fullDescription: 'Armazenamento estratégico e canais de venda otimizados.'
  }
];

export const Services: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section id="services" className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark mb-4">
            O que fazemos
          </h2>
          <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className={`
                relative bg-brand-lightGreen/30 rounded-3xl p-6 md:p-8 cursor-pointer transition-all duration-500 ease-out border border-transparent
                ${activeCard === service.id 
                  ? 'bg-brand-green text-brand-white shadow-2xl scale-[1.02] md:scale-105 border-brand-green' 
                  : 'hover:border-brand-green/30 hover:shadow-lg'
                }
              `}
              onClick={() => setActiveCard(activeCard === service.id ? null : service.id)}
            >
              <div className={`
                w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-colors duration-300
                ${activeCard === service.id ? 'bg-white/10 text-brand-blue' : 'bg-brand-white text-brand-green shadow-sm'}
              `}>
                {service.icon}
              </div>

              <h3 className={`font-display font-bold text-lg md:text-xl mb-2 ${activeCard === service.id ? 'text-white' : 'text-brand-dark'}`}>
                {service.title}
              </h3>
              
              <div className="relative overflow-hidden transition-all duration-500">
                <p className={`font-sans text-sm font-medium ${activeCard === service.id ? 'text-white/90' : 'text-brand-dark/60'}`}>
                  {service.shortDescription}
                </p>
                
                <div 
                  className={`
                    grid transition-all duration-500 ease-in-out
                    ${activeCard === service.id ? 'grid-rows-[1fr] opacity-100 mt-3 pt-3 border-t border-white/20' : 'grid-rows-[0fr] opacity-0 mt-0 pt-0 border-t-0'}
                  `}
                >
                  <p className="overflow-hidden font-sans text-sm text-brand-blue/90">
                    {service.fullDescription}
                  </p>
                </div>
              </div>

              {/* Interaction Hint */}
              <div className={`absolute top-6 right-6 transition-opacity duration-300 ${activeCard === service.id ? 'opacity-0' : 'opacity-100'}`}>
                <div className="w-2 h-2 rounded-full bg-brand-orange animate-ping"></div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};