import React from 'react';
import { ChevronRight } from 'lucide-react';
import { LOGO_URL, getWhatsAppLink } from '../constants';

const Products: React.FC = () => {
  return (
    <section id="produtos" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <img src={LOGO_URL} alt="FS Moda Pet" className="h-20 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-4">Nossos Produtos</h2>
          <p className="text-slate-500 max-w-2xl mx-auto italic text-lg">
            Roupas pós-cirúrgicas com grades completas para clínicas e pet shops.
          </p>
        </div>

        <div className="flex flex-col gap-8 items-center">
          <img 
            src="https://i.postimg.cc/8cRxp8h7/Captura_de_tela_2026_02_23_205750.png" 
            alt="Produto FS Moda Pet 1" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/Zn8Xbkry/Captura_de_tela_2026_02_23_205829.png" 
            alt="Produto FS Moda Pet 2" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/kGQLJrxb/Captura_de_tela_2026_02_23_205847.png" 
            alt="Produto FS Moda Pet 3" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/MH7g6kyB/Captura_de_tela_2026_02_23_205905.png" 
            alt="Produto FS Moda Pet 4" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/SR6HS0WC/Captura_de_tela_2026_02_23_205923.png" 
            alt="Produto FS Moda Pet 5" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
        </div>
      </div>
    </section>
  );
};

export default Products;