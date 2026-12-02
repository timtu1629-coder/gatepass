import React from 'react';
import { Home, Car, FileText, Route, BarChart2, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'vehicle-register', label: 'Vehicle Register', icon: Car },
  { id: 'gate-passes', label: 'Gate Passes', icon: FileText },
  { id: 'trips-transit', label: 'Trips / Transit', icon: Route },
  { id: 'reports', label: 'Reports', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, onSelectTab }) {
  return (
    <aside className="w-[205px] bg-[#091222] border-r border-[#172842] shrink-0 flex flex-col pt-3 pb-4 select-none">
      <nav className="flex flex-col gap-1 px-2.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium transition-all cursor-pointer text-left ${
                isActive
                  ? 'bg-gradient-to-r from-[#1a62db] to-[#2673f2] text-white shadow-[0_4px_14px_rgba(29,102,235,0.35)]'
                  : 'text-[#9bb0cf] hover:text-white hover:bg-[#111f38]'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#7c94b8]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
