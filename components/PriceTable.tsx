import React from 'react';
import { LOGO_URL } from '../constants';

const PriceTable: React.FC = () => {
  return (
    <section id="precos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <img src={LOGO_URL} alt="FS Moda Pet" className="h-20 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-4 uppercase">Tabela De Preços</h2>
          <p className="text-slate-500 max-w-2xl mx-auto italic text-lg mb-12">
            Confira nossos valores especiais para atacado e clínicas parceiras.
          </p>
          
          <div className="flex justify-center">
            <img 
              src="https://i.postimg.cc/brx4yXQQ/Captura_de_tela_2026_02_23_205946.png" 
              alt="Tabela de Preços FS Moda Pet" 
              className="w-full max-w-5xl rounded-2xl shadow-lg border border-slate-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceTable;
