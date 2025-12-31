
import React from 'react';
import { CHILE_EMERGENCY_NUMBERS } from '../constants';

const Resources: React.FC = () => {
  return (
    <div className="p-6 pb-24 animate-fade-in">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Ayuda y Recursos</h1>
        <p className="text-slate-500 text-sm">No estás solo/a. Estamos aquí para ti.</p>
      </header>

      <section className="bg-red-50 border border-red-100 rounded-3xl p-6 mb-8">
        <div className="flex items-center gap-3 text-red-600 mb-4">
          <i className="fa-solid fa-circle-exclamation text-xl"></i>
          <h2 className="font-bold">Líneas de Crisis (Chile)</h2>
        </div>
        <p className="text-red-900/70 text-sm mb-6">
          Si tú o alguien que conoces está en una situación de riesgo inmediato, llama directamente a estos números gratuitos:
        </p>
        <div className="space-y-4">
          {CHILE_EMERGENCY_NUMBERS.map((item, idx) => (
            <a
              key={idx}
              href={`tel:${item.phone.replace(/\s/g, '')}`}
              className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform"
            >
              <div>
                <h3 className="font-bold text-slate-800 text-sm">{item.name}</h3>
                <p className="text-slate-500 text-[10px]">{item.description}</p>
              </div>
              <div className="flex items-center gap-2 text-red-600 font-bold">
                <span>{item.phone}</span>
                <i className="fa-solid fa-phone-flip text-xs"></i>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">Preguntas Frecuentes</h2>
        <div className="space-y-3">
          {[
            { q: '¿Es GUDI confidencial?', a: 'Sí, todas tus conversaciones con la IA y tus sesiones con profesionales están protegidas bajo estrictas normas de privacidad.' },
            { q: '¿Cómo funcionan las sesiones online?', a: 'Se realizan vía videollamada segura integrada en la plataforma, accesible desde tu perfil.' },
            { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos Webpay, tarjetas de crédito y débito chilenas.' }
          ].map((faq, i) => (
            <details key={i} className="bg-white border border-slate-100 rounded-2xl p-4 group">
              <summary className="list-none flex justify-between items-center cursor-pointer font-semibold text-slate-700 text-sm">
                {faq.q}
                <i className="fa-solid fa-chevron-down text-[10px] group-open:rotate-180 transition-transform"></i>
              </summary>
              <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Resources;
