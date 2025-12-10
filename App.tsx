import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Impact } from './components/Impact';
import { Dashboard } from './components/Dashboard';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-brand-white font-sans text-brand-dark selection:bg-brand-orange selection:text-brand-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Impact />
        <Dashboard />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;