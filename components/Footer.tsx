import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-10 md:py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center text-white font-display font-bold text-lg">
            V
          </div>
          <span className="font-display font-bold text-brand-dark tracking-tight">Venda de Bens & Co.</span>
        </div>

        <p className="text-gray-400 text-sm font-sans text-center md:text-left order-3 md:order-2">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </p>

        <div className="flex gap-4 order-2 md:order-3">
          <a 
            href="https://www.instagram.com/vendadebens.co?igsh=dDRjcXlsNmoyNGZz&utm_source=qr" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 bg-gray-50 rounded-full text-brand-dark hover:bg-brand-orange hover:text-white transition-colors"
          >
            <Instagram size={18} />
          </a>
          <a href="#" className="p-2 bg-gray-50 rounded-full text-brand-dark hover:bg-brand-orange hover:text-white transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="#" className="p-2 bg-gray-50 rounded-full text-brand-dark hover:bg-brand-orange hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
};