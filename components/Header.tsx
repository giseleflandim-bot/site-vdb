import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => scrollToSection('home')}
        >
          <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-white font-display font-bold text-xl shadow-lg">
            V
          </div>
          <span className={`font-display font-bold text-lg tracking-tight ${scrolled || isMenuOpen ? 'text-brand-dark' : 'text-brand-dark'}`}>
            Venda de Bens & Co.
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 font-sans text-sm font-medium text-brand-dark/80">
          <button onClick={() => scrollToSection('home')} className="hover:text-brand-orange transition-colors">Início</button>
          <button onClick={() => scrollToSection('services')} className="hover:text-brand-orange transition-colors">Serviços</button>
          <button onClick={() => scrollToSection('cases')} className="hover:text-brand-orange transition-colors">Cases</button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-brand-dark focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`
        fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-300 md:hidden
        ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
      `}>
        <button onClick={() => scrollToSection('home')} className="font-display font-bold text-2xl text-brand-dark hover:text-brand-orange">Início</button>
        <button onClick={() => scrollToSection('services')} className="font-display font-bold text-2xl text-brand-dark hover:text-brand-orange">Serviços</button>
        <button onClick={() => scrollToSection('cases')} className="font-display font-bold text-2xl text-brand-dark hover:text-brand-orange">Cases</button>
        <button 
          onClick={() => scrollToSection('contact-form')}
          className="px-8 py-3 bg-brand-orange text-white rounded-full font-bold text-lg shadow-lg hover:bg-opacity-90"
        >
          Fale Conosco
        </button>
      </div>
    </header>
  );
};