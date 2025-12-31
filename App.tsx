
import React, { useState } from 'react';
import { AppTab, UserProfile, MembershipType } from './types';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Chat from './components/Chat';
import Booking from './components/Booking';
import Resources from './components/Resources';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Constanza Silva',
    email: 'constanza.silva@email.com',
    phone: '+56 9 1234 5678',
    bio: 'Buscando equilibrio y bienestar mental.',
    membership: MembershipType.GRATIS
  });

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return <Home userName={userProfile.name.split(' ')[0]} onNavigate={setActiveTab} />;
      case AppTab.CHAT:
        return <Chat />;
      case AppTab.BOOKING:
        return <Booking />;
      case AppTab.RESOURCES:
        return <Resources />;
      case AppTab.PROFILE:
        return <Profile profile={userProfile} setProfile={setUserProfile} />;
      default:
        return <Home userName={userProfile.name.split(' ')[0]} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 shadow-2xl relative overflow-hidden flex flex-col border-x border-slate-200">
      {/* Top Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <button 
          onClick={() => setActiveTab(AppTab.HOME)}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform">
            <i className="fa-solid fa-g"></i>
          </div>
          <span className="font-black text-slate-800 tracking-tight text-lg">GUDI</span>
        </button>
        
        <button 
          onClick={() => setActiveTab(AppTab.PROFILE)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            activeTab === AppTab.PROFILE 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
          }`}
          aria-label="Mi Perfil"
        >
          <i className="fa-solid fa-user-gear text-lg"></i>
        </button>
      </header>

      {/* App Content */}
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>

      {/* Persistent Navigation (Chat, Citas, Ayuda) */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Decorative side branding only on large screens */}
      <div className="hidden lg:block fixed top-1/2 -left-24 -rotate-90 text-slate-200">
        <h1 className="text-6xl font-black italic tracking-tighter opacity-10">GUDI CHILE</h1>
      </div>
    </div>
  );
};

export default App;
