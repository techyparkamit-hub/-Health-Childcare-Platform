
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';
import VitalCharts from './components/VitalCharts';
import ReminderList from './components/ReminderList';
import { SAMPLE_EVENTS, SAMPLE_CAREGIVERS, SAMPLE_VITALS } from './constants.tsx';
import { CareType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 pb-12">
            {/* Header section with Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {SAMPLE_VITALS.map((v, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <p className="text-slate-500 text-sm font-medium mb-1">{v.name}</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-slate-900 font-jakarta">{v.value}</span>
                    <span className="text-slate-400 text-xs font-medium uppercase">{v.unit}</span>
                  </div>
                  <div className={`mt-3 flex items-center space-x-1 text-xs font-bold ${v.status === 'normal' ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {v.trend === 'up' && <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>}
                    {v.trend === 'down' && <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>}
                    <span>{v.status === 'normal' ? 'Optimal' : 'Needs Review'}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Grid: Insights & AI */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2 space-y-8">
                <VitalCharts />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Unified Timeline Section */}
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 font-jakarta">Unified Care Timeline</h3>
                        <p className="text-slate-500 text-sm">Synchronized medical & childcare</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {SAMPLE_EVENTS.map((ev) => (
                        <div key={ev.id} className="flex group">
                          <div className="w-16 pt-1 shrink-0">
                            <p className="text-xs font-bold text-slate-900">{ev.time}</p>
                          </div>
                          <div className="flex-1 border-l-2 border-slate-100 pl-4 pb-4 relative">
                            <div className={`absolute -left-[6px] top-2 w-2.5 h-2.5 rounded-full border-2 border-white ${
                              ev.type === CareType.MEDICAL ? 'bg-teal-500' : ev.type === CareType.CHILDCARE ? 'bg-amber-500' : 'bg-indigo-500'
                            }`}></div>
                            <div className={`p-3 rounded-2xl transition-all border ${
                              ev.status === 'in-progress' 
                                ? 'bg-white border-teal-200 shadow-md ring-4 ring-teal-50/50' 
                                : 'bg-slate-50 border-transparent'
                            }`}>
                              <h4 className="font-bold text-slate-900 text-xs">{ev.title}</h4>
                              <p className="text-[10px] text-slate-500">{ev.caregiver}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reminders Section */}
                  <ReminderList />
                </div>
              </div>

              {/* AI Side Panel */}
              <div className="space-y-8">
                 <AIAssistant />
                 
                 <div className="bg-gradient-to-br from-indigo-600 to-blue-500 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100">
                   <h4 className="font-bold text-xl mb-2 font-jakarta">Care Synergy</h4>
                   <p className="text-indigo-100 text-sm mb-6">AI detected a conflict between Leo's nap time and George's physical therapy. Adjustments suggested.</p>
                   <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-indigo-50 transition-colors">
                     View Resolution
                   </button>
                 </div>
              </div>
            </div>
          </div>
        );
      case 'staff':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SAMPLE_CAREGIVERS.map((cg) => (
              <div key={cg.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <img src={cg.avatar} className="w-20 h-20 rounded-2xl object-cover shadow-inner" alt={cg.name} />
                  <div className="flex flex-col items-end">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider mb-2 ${
                      cg.type === CareType.MEDICAL ? 'bg-teal-50 text-teal-700' : 
                      cg.type === CareType.CHILDCARE ? 'bg-amber-50 text-amber-700' : 'bg-indigo-50 text-indigo-700'
                    }`}>
                      {cg.type}
                    </span>
                    <div className="flex items-center space-x-1 text-amber-400">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      <span className="text-slate-900 font-bold">{cg.rating}</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-teal-600 transition-colors">{cg.name}</h3>
                <p className="text-slate-500 text-sm font-medium mb-1">{cg.role}</p>
                <p className="text-slate-400 text-xs mb-6 italic">{cg.specialty}</p>
                <div className="flex space-x-2">
                  <button className="flex-1 py-2.5 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors">Message</button>
                  <button className="flex-1 py-2.5 bg-teal-600 text-white rounded-xl font-bold text-sm hover:bg-teal-700 transition-colors">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return <div className="p-12 text-center text-slate-400 italic">Coming soon: Enhanced {activeTab} modules.</div>;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between z-10 sticky top-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-jakarta flex items-center space-x-2">
              <span>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
              <span className="text-teal-500">.</span>
            </h1>
            <p className="text-slate-500 text-xs font-medium">Monday, May 22, 2025</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
              </button>
            </div>
            
            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
            
            <button className="flex items-center space-x-3 bg-slate-900 text-white px-5 py-2.5 rounded-2xl shadow-lg shadow-slate-200 hover:scale-[1.02] transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
              <span className="font-bold text-sm">New Request</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
