
import React, { useState } from 'react';
import { Reminder, ReminderType } from '../types';
import { SAMPLE_REMINDERS } from '../constants.tsx';

const TIMEZONES = [
  { label: 'Local Time', value: 'Local' },
  { label: 'UTC (GMT)', value: 'UTC' },
  { label: 'PST (Pacific)', value: 'PST' },
  { label: 'EST (Eastern)', value: 'EST' },
  { label: 'CET (Central Europe)', value: 'CET' },
  { label: 'IST (India)', value: 'IST' },
  { label: 'JST (Japan)', value: 'JST' },
];

const ReminderList: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>(SAMPLE_REMINDERS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState<Partial<Reminder>>({
    type: ReminderType.MEDICATION,
    recurrence: 'Daily',
    completed: false,
    time: '',
    timezone: 'Local'
  });

  // Helper to format 24h time string (from input) to 12h AM/PM for the UI
  const formatTime = (time24: string) => {
    if (!time24) return '';
    const [hours, minutes] = time24.split(':');
    let h = parseInt(hours, 10);
    const m = minutes;
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; // the hour '0' should be '12'
    return `${h.toString().padStart(2, '0')}:${m} ${ampm}`;
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const addReminder = () => {
    if (!newReminder.title || !newReminder.time) return;
    
    const reminder: Reminder = {
      id: Math.random().toString(36).substr(2, 9),
      type: newReminder.type as ReminderType,
      title: newReminder.title as string,
      time: formatTime(newReminder.time as string),
      recurrence: newReminder.recurrence as string,
      dependentName: newReminder.dependentName,
      completed: false,
      timezone: newReminder.timezone
    };

    setReminders(prev => [reminder, ...prev]);
    setShowAddForm(false);
    setNewReminder({ type: ReminderType.MEDICATION, recurrence: 'Daily', completed: false, time: '', timezone: 'Local' });
  };

  const getReminderConfig = (type: ReminderType) => {
    switch(type) {
      case ReminderType.MEDICATION:
        return {
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2V7a2 2 0 012-2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11h10" />
            </svg>
          ),
          bg: 'bg-teal-50',
          text: 'text-teal-600',
          activeBg: 'bg-teal-600',
          activeBorder: 'border-teal-600',
          placeholder: 'e.g., Vitamin D3 (2000 IU)',
          color: 'teal',
          label: 'Medication'
        };
      case ReminderType.APPOINTMENT:
        return {
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          ),
          bg: 'bg-amber-50',
          text: 'text-amber-600',
          activeBg: 'bg-amber-600',
          activeBorder: 'border-amber-600',
          placeholder: 'e.g., Annual Physical Exam',
          color: 'amber',
          label: 'Appointment'
        };
      case ReminderType.VACCINATION:
        return {
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5l-4.5 4.5m0 0l-4.5 4.5m4.5-4.5l4.5 4.5m-4.5-4.5L15 5M9 7L5 11m10 2l-4 4M21 3l-6 6" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21l6-6" />
            </svg>
          ),
          bg: 'bg-indigo-50',
          text: 'text-indigo-600',
          activeBg: 'bg-indigo-600',
          activeBorder: 'border-indigo-600',
          placeholder: 'e.g., Booster Shot',
          color: 'indigo',
          label: 'Vaccination'
        };
      case ReminderType.ROUTINE:
        return {
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          ),
          bg: 'bg-rose-50',
          text: 'text-rose-600',
          activeBg: 'bg-rose-600',
          activeBorder: 'border-rose-600',
          placeholder: 'e.g., Morning Walk or Nap',
          color: 'rose',
          label: 'Routine'
        };
      default:
        return {
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          bg: 'bg-slate-50',
          text: 'text-slate-600',
          activeBg: 'bg-slate-600',
          activeBorder: 'border-slate-600',
          placeholder: 'e.g., General task',
          color: 'slate',
          label: 'Task'
        };
    }
  };

  return (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-900 font-jakarta">Health Reminders</h3>
          <p className="text-slate-500 text-sm">Stay on track with wellness routines</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="group flex items-center space-x-2 px-5 py-2.5 bg-teal-600 text-white rounded-2xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-100 active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/></svg>
          <span className="font-bold text-sm">Add New</span>
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
        {reminders.map((r) => {
          const config = getReminderConfig(r.type);
          return (
            <div 
              key={r.id} 
              className={`group flex items-center p-4 rounded-2xl border transition-all duration-300 ${
                r.completed 
                  ? 'bg-slate-50/50 border-slate-100 opacity-60' 
                  : 'bg-white border-slate-100 hover:border-teal-200 hover:shadow-md hover:translate-x-1'
              }`}
            >
              <button 
                onClick={() => toggleReminder(r.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mr-4 shrink-0 ${
                  r.completed 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'border-slate-200 bg-white group-hover:border-teal-400'
                }`}
              >
                {r.completed && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7"/></svg>}
              </button>
              
              <div className={`w-11 h-11 rounded-2xl ${config.bg} ${config.text} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                {config.icon}
              </div>
              
              <div className="ml-4 flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                   <h4 className={`font-bold text-sm truncate font-jakarta ${r.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{r.title}</h4>
                   {!r.completed && (
                     <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-tighter ${config.bg} ${config.text}`}>
                       {config.label}
                     </span>
                   )}
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex items-center text-xs text-slate-400 font-medium">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    {r.time}
                    {r.timezone && r.timezone !== 'Local' && <span className="ml-1 opacity-70 font-bold text-[10px]">({r.timezone})</span>}
                  </div>
                  <span className="text-slate-200">•</span>
                  <div className="flex items-center text-xs text-slate-400 font-medium">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                    {r.recurrence}
                  </div>
                  {r.dependentName && (
                    <>
                      <span className="text-slate-200">•</span>
                      <span className="text-[10px] font-bold text-teal-600 bg-teal-50/50 px-1.5 py-0.5 rounded-md truncate max-w-[80px]">
                        {r.dependentName}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white rounded-[40px] w-full max-w-lg p-10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] animate-in fade-in zoom-in duration-300 border border-slate-100 my-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 font-jakarta">Schedule Reminder</h3>
                <p className="text-slate-500 text-sm">Defaulting to Local Time Zone</p>
              </div>
              <button 
                onClick={() => setShowAddForm(false)}
                className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Care Action Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.values(ReminderType).map(type => {
                    const cfg = getReminderConfig(type);
                    const isActive = newReminder.type === type;
                    return (
                      <button
                        key={type}
                        onClick={() => setNewReminder({...newReminder, type})}
                        className={`flex items-center space-x-3 p-4 rounded-2xl border transition-all text-left group ${
                          isActive 
                            ? `border-${cfg.color}-500 ring-4 ring-${cfg.color}-500/10 ${cfg.bg} shadow-sm` 
                            : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'
                        }`}
                        style={{
                          borderColor: isActive ? 'rgb(13, 148, 136)' : undefined,
                          boxShadow: isActive ? '0 0 0 4px rgba(13, 148, 136, 0.1)' : undefined
                        }}
                      >
                        <div className={`p-2.5 rounded-xl transition-all ${isActive ? `${cfg.activeBg} text-white scale-110 shadow-lg` : `${cfg.bg} ${cfg.text} group-hover:scale-105`}`}>
                          {cfg.icon}
                        </div>
                        <span className={`text-xs font-bold font-jakarta ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                          {type.charAt(0) + type.slice(1).toLowerCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Reminder Title</label>
                <input 
                  type="text" 
                  value={newReminder.title || ''}
                  onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                  placeholder={getReminderConfig(newReminder.type as ReminderType).placeholder}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Select Time</label>
                  <div className="relative group/input">
                    <input 
                      type="time" 
                      value={newReminder.time || ''}
                      onChange={(e) => setNewReminder({...newReminder, time: e.target.value})}
                      className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-700"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300 transition-colors group-focus-within/input:text-teal-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Time Zone</label>
                  <div className="relative group/input">
                    <select 
                      value={newReminder.timezone}
                      onChange={(e) => setNewReminder({...newReminder, timezone: e.target.value})}
                      className="w-full pl-12 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-700 appearance-none"
                    >
                      {TIMEZONES.map(tz => (
                        <option key={tz.value} value={tz.value}>{tz.label}</option>
                      ))}
                    </select>
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300 group-focus-within/input:text-teal-500 transition-colors">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                    </div>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Recurrence</label>
                  <div className="relative">
                    <select 
                      value={newReminder.recurrence}
                      onChange={(e) => setNewReminder({...newReminder, recurrence: e.target.value})}
                      className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-700 appearance-none"
                    >
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                      <option>Once</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Family Member (Optional)</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={newReminder.dependentName || ''}
                      onChange={(e) => setNewReminder({...newReminder, dependentName: e.target.value})}
                      placeholder="Who is this for?"
                      className="w-full pl-10 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-300 font-bold text-sm text-slate-700"
                    />
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex space-x-4">
              <button 
                onClick={() => setShowAddForm(false)}
                className="flex-1 py-4.5 bg-slate-50 text-slate-600 font-bold rounded-[20px] hover:bg-slate-100 transition-all active:scale-[0.98] font-jakarta"
              >
                Cancel
              </button>
              <button 
                onClick={addReminder}
                disabled={!newReminder.title || !newReminder.time}
                className="flex-1 py-4.5 bg-teal-600 text-white font-bold rounded-[20px] hover:bg-teal-700 transition-all shadow-xl shadow-teal-100 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] font-jakarta"
              >
                Create Reminder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReminderList;
