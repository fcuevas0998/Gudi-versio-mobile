
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  userName: string;
  onNavigate: (tab: AppTab) => void;
}

const Home: React.FC<HomeProps> = ({ userName, onNavigate }) => {
  return (
    <div className="p-6 pb-24 space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Hola, {userName}</h1>
          <p className="text-slate-500 text-sm">¿Cómo te sientes hoy?</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border-2 border-blue-500">
          <i className="fa-solid fa-user"></i>
        </div>
      </header>

      {/* Mood Tracker */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-slate-700 font-semibold mb-4">Registro diario</h2>
        <div className="flex justify-between items-center px-2">
          {['😔', '😐', '🙂', '😊', '🤩'].map((emoji, idx) => (
            <button
              key={idx}
              className="text-3xl hover:scale-125 transition-transform duration-200 grayscale hover:grayscale-0 focus:grayscale-0"
            >
              {emoji}
            </button>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate(AppTab.CHAT)}
          className="bg-blue-600 h-40 rounded-3xl p-5 text-white flex flex-col justify-between shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
        >
          <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-robot text-xl"></i>
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Hablar con GUDI</h3>
            <p className="text-blue-100 text-xs mt-1">Soporte IA 24/7</p>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppTab.BOOKING)}
          className="bg-emerald-500 h-40 rounded-3xl p-5 text-white flex flex-col justify-between shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-colors"
        >
          <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-calendar-plus text-xl"></i>
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Agendar Sesión</h3>
            <p className="text-emerald-100 text-xs mt-1">Con profesionales</p>
          </div>
        </button>
      </div>

      {/* Featured Content */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">Recomendado para ti</h2>
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
          <img src="https://picsum.photos/seed/meditate/600/300" alt="Meditación" className="w-full h-40 object-cover" />
          <div className="p-4">
            <span className="text-blue-600 text-[10px] font-bold uppercase">Ejercicio de respiración</span>
            <h3 className="font-bold text-slate-800 mt-1">Técnica 4-7-8 para la ansiedad</h3>
            <p className="text-slate-500 text-sm mt-2">Aprende a calmar tu sistema nervioso en solo 5 minutos...</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
