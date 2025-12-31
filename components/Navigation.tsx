
import React from 'react';
import { AppTab } from '../types';

interface NavigationProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: AppTab.BOOKING, icon: 'fa-calendar-check', label: 'Citas' },
    { id: AppTab.CHAT, icon: 'fa-comment-dots', label: 'Chat IA' },
    { id: AppTab.RESOURCES, icon: 'fa-heart-pulse', label: 'Ayuda' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-slate-200 px-8 py-3 flex justify-around items-center z-50 max-w-md mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 relative ${
            activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'
          }`}
        >
          <i className={`fa-solid ${tab.icon} text-xl`}></i>
          <span className="text-[10px] font-bold uppercase tracking-tight">{tab.label}</span>
          {activeTab === tab.id && (
            <div className="absolute -top-3 w-8 h-1 bg-blue-600 rounded-full"></div>
          )}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
