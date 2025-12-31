
import React, { useState } from 'react';
import { Psychologist } from '../types';
import { PSYCHOLOGISTS } from '../constants';

const Booking: React.FC = () => {
  const [selectedSpec, setSelectedSpec] = useState<Psychologist | null>(null);

  return (
    <div className="p-6 pb-24 animate-fade-in">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Especialistas</h1>
        <p className="text-slate-500 text-sm">Reserva una sesión online en minutos</p>
      </header>

      <div className="space-y-4">
        {PSYCHOLOGISTS.map((spec) => (
          <div
            key={spec.id}
            className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex gap-4 hover:border-blue-300 transition-colors"
          >
            <img src={spec.image} alt={spec.name} className="w-20 h-20 rounded-2xl object-cover" />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 text-sm">{spec.name}</h3>
                <div className="flex items-center text-yellow-500 text-xs">
                  <i className="fa-solid fa-star mr-1"></i>
                  <span className="font-bold text-slate-700">{spec.rating}</span>
                </div>
              </div>
              <p className="text-blue-600 text-[11px] font-medium">{spec.specialty}</p>
              <div className="flex items-center gap-3 mt-2 text-slate-400 text-[10px]">
                <span><i className="fa-solid fa-briefcase mr-1"></i> {spec.experience}</span>
                <span><i className="fa-solid fa-tag mr-1"></i> {spec.price}</span>
              </div>
              <button
                onClick={() => setSelectedSpec(spec)}
                className="mt-3 w-full py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all"
              >
                Ver Perfil / Agendar
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedSpec && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedSpec(null)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 animate-fade-in overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedSpec(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
            
            <div className="flex flex-col items-center text-center mt-4">
              <img src={selectedSpec.image} alt={selectedSpec.name} className="w-24 h-24 rounded-full border-4 border-blue-50 object-cover shadow-lg" />
              <h2 className="text-xl font-bold text-slate-800 mt-4">{selectedSpec.name}</h2>
              <p className="text-blue-600 text-xs font-semibold uppercase">{selectedSpec.specialty}</p>
              <p className="mt-4 text-slate-500 text-sm leading-relaxed">
                {selectedSpec.description}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <h4 className="font-bold text-slate-800 text-sm">Próximas disponibilidades:</h4>
              <div className="grid grid-cols-3 gap-2">
                {['Hoy 16:00', 'Mañ. 09:30', 'Mañ. 15:00'].map((slot, i) => (
                  <button key={i} className="py-2 border border-blue-100 rounded-xl text-[10px] font-bold text-blue-600 hover:bg-blue-50 transition-colors">
                    {slot}
                  </button>
                ))}
              </div>
              <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-colors">
                Confirmar Reserva Online
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
