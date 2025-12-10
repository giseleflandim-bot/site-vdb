import React from 'react';
import { ArrowRight, Box, CheckCircle2, Truck, Star, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact-form');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-white pt-28 pb-12 md:pt-20 md:pb-0">
      {/* Abstract Background Elements */}
      <div className="hidden md:block absolute top-0 right-0 w-1/3 h-full bg-brand-blue opacity-10 rounded-l-[100px] translate-x-10"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 md:w-32 md:h-32 bg-brand-orange opacity-10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Text Content */}
        <div className="space-y-6 md:space-y-8 text-center md:text-left order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/5 rounded-full text-brand-green text-xs md:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
            Solução Corporativa
          </div>
          
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-tight md:leading-tight">
            Transformamos <span className="text-brand-orange">excedentes</span> em dinheiro.
          </h1>
          
          <p className="font-sans text-base md:text-lg text-brand-dark/70 max-w-md mx-auto md:mx-0 leading-relaxed">
            Avaliação, retirada, gestão e venda. Simplificamos o ciclo dos seus ativos físicos para você focar no que importa.
          </p>

          <button 
            onClick={scrollToContact}
            className="group relative inline-flex items-center justify-center px-6 py-3.5 md:px-8 md:py-4 bg-brand-orange text-brand-white font-display font-bold text-base md:text-lg rounded-full shadow-lg hover:bg-opacity-90 transition-all transform hover:-translate-y-1 hover:shadow-xl overflow-hidden w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Iniciar Processo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Visual Composition / Image Frame */}
        <div className="relative h-[400px] md:h-[550px] flex items-center justify-center mt-4 md:mt-0 order-1 md:order-2">
          
          {/* Main Image Container */}
          <div className="relative w-full max-w-sm md:max-w-md aspect-[4/5] md:aspect-square">
            {/* Background Shape */}
            <div className="absolute inset-0 bg-brand-green rounded-[40px] -rotate-3 opacity-10 transform scale-105"></div>
            
            {/* Image Frame */}
            <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl border-[6px] border-white group">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Executiva Venda de Bens & Co." 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              
              {/* Gradient Overlay at bottom */}
              <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-brand-green/60 to-transparent mix-blend-multiply"></div>
            </div>

            {/* Floating Card 1: Expert Badge */}
            <div className="absolute top-8 -left-4 md:-left-12 bg-white p-3 md:p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-[bounce_3s_infinite] border border-gray-100 max-w-[180px]">
              <div className="bg-brand-blue/20 p-2 rounded-xl text-brand-green shrink-0">
                <ShieldCheck size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">Confiança</p>
                <p className="text-xs md:text-sm font-bold text-brand-dark">Processo Seguro</p>
              </div>
            </div>

            {/* Floating Card 2: Value Generated */}
            <div className="absolute bottom-20 -right-4 md:-right-8 bg-white p-3 md:p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-[bounce_4s_infinite] border border-gray-100 max-w-[180px]">
              <div className="bg-brand-orange/20 p-2 rounded-xl text-brand-orange shrink-0">
                <Box size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">Resultado</p>
                <p className="text-xs md:text-sm font-bold text-brand-dark">Liquidez Rápida</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};