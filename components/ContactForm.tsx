import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

export const ContactForm: React.FC = () => {
  return (
    <section id="contact-form" className="py-16 md:py-24 bg-brand-lightGreen/20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="bg-white rounded-[30px] md:rounded-[40px] shadow-soft p-8 md:p-16 text-center border border-white/50">
          
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-[#25D366]/10 rounded-full text-[#25D366] mb-6 md:mb-8 ring-8 ring-[#25D366]/5">
            <MessageCircle className="w-10 h-10 md:w-12 md:h-12" strokeWidth={1.5} />
          </div>

          <h2 className="font-display font-bold text-2xl md:text-4xl text-brand-dark mb-4 md:mb-6">
            Fale Conosco
          </h2>
          
          <p className="font-sans text-base md:text-lg text-gray-500 mb-8 md:mb-10 max-w-lg mx-auto leading-relaxed">
            Tem ativos excedentes para avaliar? Fale diretamente com nossa equipe de especialistas pelo WhatsApp para um atendimento ágil.
          </p>

          <a 
            href="https://wa.me/5511940624188"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-6 py-4 md:px-8 md:py-5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-display font-bold text-lg md:text-xl rounded-2xl shadow-xl shadow-green-200/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-200/80 w-full md:w-auto"
          >
            <Phone className="w-5 h-5 md:w-6 md:h-6 fill-current" />
            <span>Chamar no WhatsApp</span>
          </a>

          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-100 flex flex-col items-center gap-3 text-sm text-gray-400 font-medium">
            <span className="flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-xs uppercase tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online agora
            </span>
            <p>Se preferir, adicione: (11) 94062-4188</p>
          </div>

        </div>
      </div>
    </section>
  );
};