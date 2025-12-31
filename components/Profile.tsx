
import React, { useState } from 'react';
import { UserProfile, Appointment, MembershipType } from '../types';

interface ProfileProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, setProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);
  
  // Mock appointments history
  const [appointments] = useState<Appointment[]>([
    { id: '1', psychologistName: 'Dra. María Paz González', date: '15/05/2024', time: '16:00', status: 'confirmed' },
    { id: '2', psychologistName: 'Ps. Ricardo Soto', date: '02/05/2024', time: '09:30', status: 'confirmed' },
    { id: '3', psychologistName: 'Ps. Javiera Valdés', date: '20/04/2024', time: '11:00', status: 'cancelled' },
  ]);

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);
  };

  const statusColors = {
    confirmed: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    cancelled: 'bg-rose-100 text-rose-700',
  };

  const handleUpgrade = (type: MembershipType) => {
    setProfile({ ...profile, membership: type });
  };

  return (
    <div className="p-6 pb-24 animate-fade-in space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Mi Perfil</h1>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            isEditing ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {isEditing ? 'Guardar' : 'Editar'}
        </button>
      </header>

      {/* Profile Card */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
        <div className="relative">
          <img src={`https://ui-avatars.com/api/?name=${profile.name}&background=3b82f6&color=fff&size=128`} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-blue-50 shadow-md mb-4" />
          {isEditing && (
             <div className="absolute bottom-4 right-0 bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-white border-2 border-white cursor-pointer">
                <i className="fa-solid fa-camera text-xs"></i>
             </div>
          )}
        </div>
        
        {isEditing ? (
          <div className="w-full space-y-3 mt-4 text-left">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Nombre</label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Email</label>
              <input 
                type="email" 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-slate-800">{profile.name}</h2>
            <p className="text-slate-500 text-sm mt-1">{profile.email}</p>
            <div className="mt-2">
               <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                 profile.membership === MembershipType.PRO ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-500'
               }`}>
                 {profile.membership === MembershipType.PRO ? '✨ Miembro Pro' : 'Plan Gratis'}
               </span>
            </div>
          </>
        )}
      </section>

      {/* Membership Management */}
      {!isEditing && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800 px-1">Gestión de Membresía</h2>
          <div className="grid grid-cols-1 gap-4">
            {/* Plan Gratis */}
            <div className={`p-5 rounded-3xl border-2 transition-all ${
              profile.membership === MembershipType.GRATIS ? 'border-blue-500 bg-white shadow-md' : 'border-slate-100 bg-slate-50 opacity-80'
            }`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-slate-800">Plan Gratis</h3>
                  <p className="text-[11px] text-slate-500">Soporte básico</p>
                </div>
                <span className="text-sm font-bold text-slate-800">$0</span>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2 text-[11px] text-slate-600">
                  <i className="fa-solid fa-check text-blue-500"></i>
                  Consultas limitadas de Chat IA
                </li>
                <li className="flex items-center gap-2 text-[11px] text-slate-600">
                  <i className="fa-solid fa-check text-blue-500"></i>
                  Agendamiento básico
                </li>
              </ul>
              {profile.membership !== MembershipType.GRATIS && (
                <button 
                  onClick={() => handleUpgrade(MembershipType.GRATIS)}
                  className="w-full py-2 bg-slate-200 text-slate-600 text-[11px] font-bold rounded-xl"
                >
                  Bajar a Gratis
                </button>
              )}
            </div>

            {/* Plan Pro */}
            <div className={`p-5 rounded-3xl border-2 relative overflow-hidden transition-all ${
              profile.membership === MembershipType.PRO ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-amber-200 bg-white shadow-sm'
            }`}>
              {profile.membership !== MembershipType.PRO && (
                <div className="absolute top-0 right-0 bg-amber-400 text-white px-4 py-1 rounded-bl-2xl text-[10px] font-bold uppercase tracking-wider">
                  Recomendado
                </div>
              )}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-slate-800">Plan PRO ✨</h3>
                  <p className="text-[11px] text-blue-600 font-medium">Salud mental sin límites</p>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold text-slate-800">$5.990</span>
                  <span className="text-[9px] text-slate-400 font-medium uppercase">/ Mensual</span>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2 text-[11px] text-slate-700">
                  <i className="fa-solid fa-circle-check text-emerald-500"></i>
                  Acceso ILIMITADO a Chat IA GUDI
                </li>
                <li className="flex items-center gap-2 text-[11px] text-slate-700">
                  <i className="fa-solid fa-circle-check text-emerald-500"></i>
                  Hasta 30% OFF en consultas profesionales
                </li>
                <li className="flex items-center gap-2 text-[11px] text-slate-700">
                  <i className="fa-solid fa-circle-check text-emerald-500"></i>
                  Acceso a historial de chat completo
                </li>
              </ul>
              {profile.membership !== MembershipType.PRO ? (
                <button 
                  onClick={() => handleUpgrade(MembershipType.PRO)}
                  className="w-full py-3 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
                >
                  Mejorar a PRO
                </button>
              ) : (
                <div className="w-full py-2 bg-blue-100 text-blue-700 text-[11px] font-bold rounded-xl text-center">
                  Suscripción Activa
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* History Section */}
      {!isEditing && (
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-lg font-bold text-slate-800">Historial de Citas</h2>
            <span className="text-blue-600 text-xs font-bold cursor-pointer">Ver todas</span>
          </div>
          
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${apt.status === 'cancelled' ? 'bg-slate-100 text-slate-400' : 'bg-blue-100 text-blue-600'}`}>
                  <i className="fa-solid fa-calendar-day"></i>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800">{apt.psychologistName}</h4>
                  <p className="text-[11px] text-slate-400">{apt.date} • {apt.time}</p>
                </div>
                <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase ${statusColors[apt.status]}`}>
                  {apt.status === 'confirmed' ? 'Confirmada' : apt.status === 'pending' ? 'Pendiente' : 'Cancelada'}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Account Settings */}
      {!isEditing && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-800 px-1">Ajustes</h2>
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-100">
             <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                      <i className="fa-solid fa-bell text-sm"></i>
                   </div>
                   <span className="text-sm font-medium text-slate-700">Notificaciones</span>
                </div>
                <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
             </button>
             <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                      <i className="fa-solid fa-shield-halved text-sm"></i>
                   </div>
                   <span className="text-sm font-medium text-slate-700">Seguridad y Privacidad</span>
                </div>
                <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
             </button>
             <button className="w-full p-4 flex items-center justify-between hover:bg-rose-50 transition-colors text-rose-600">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center">
                      <i className="fa-solid fa-arrow-right-from-bracket text-sm"></i>
                   </div>
                   <span className="text-sm font-bold">Cerrar Sesión</span>
                </div>
             </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default Profile;
