
import React from 'react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-teal-600 text-white shadow-lg shadow-teal-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    <span className="shrink-0">{icon}</span>
    <span className="font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<{ activeTab: string; setActiveTab: (t: string) => void }> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 h-full bg-white border-r border-slate-200 flex flex-col p-6 space-y-8">
      <div className="flex items-center space-x-2 px-2">
        <div className="w-10 h-10 bg-gradient-to-tr from-teal-600 to-emerald-400 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          C
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800 font-jakarta">CareLink<span className="text-teal-600">AI</span></span>
      </div>

      <nav className="flex-1 flex flex-col space-y-2">
        <SidebarItem 
          label="Overview" 
          active={activeTab === 'overview'} 
          onClick={() => setActiveTab('overview')}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>} 
        />
        <SidebarItem 
          label="Care Timeline" 
          active={activeTab === 'timeline'} 
          onClick={() => setActiveTab('timeline')}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>} 
        />
        <SidebarItem 
          label="Caregivers" 
          active={activeTab === 'staff'} 
          onClick={() => setActiveTab('staff')}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>} 
        />
        <SidebarItem 
          label="Insights" 
          active={activeTab === 'insights'} 
          onClick={() => setActiveTab('insights')}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2v2m4 10V10a2 2 0 00-2-2h-2a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2v2m4 10V4a2 2 0 00-2-2h-2a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2v2"/></svg>} 
        />
      </nav>

      <div className="pt-6 border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4 flex items-center space-x-3">
          <img src="https://picsum.photos/seed/user/100" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="User" />
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-slate-900 truncate">Jonathan Reed</p>
            <p className="text-xs text-slate-500 truncate">Care Coordinator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
