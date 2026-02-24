import React from 'react';
import { getWhatsAppLink } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="revenda" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm block mb-2">Seja nosso parceiro</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Por que escolher a FS Moda Pet para o seu negócio?</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Oferecemos suporte completo para clínicas veterinárias e pet shops que buscam excelência no pós-operatório e rentabilidade no PDV.
          </p>
          <h3 className="text-2xl font-black text-blue-900 mt-8 uppercase tracking-wider">Tabela De Tamanhos</h3>
        </div>

        <div className="flex flex-col gap-8 items-center">
          <img 
            src="https://i.postimg.cc/sXFscT8h/Whats-App-Image-2026-02-23-at-17-50-27.jpg" 
            alt="Diferenciais FS Moda Pet 1" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/28xMBwhn/Whats-App-Image-2026-02-23-at-17-50-39.jpg" 
            alt="Diferenciais FS Moda Pet 2" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
        </div>

        <div className="mt-20 p-10 bg-blue-50 rounded-[40px] flex flex-col md:flex-row items-center justify-center border-2 border-blue-100">
          <a 
            href="#precos"
            className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg text-center"
          >
            Ver Tabela De Preços
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
