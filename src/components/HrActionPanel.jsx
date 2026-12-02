import React from 'react';
import { Bell, ArrowRight, Car, Clock, Wrench, ChevronRight } from 'lucide-react';

export default function HrActionPanel({ counts, onFilterStatus, onViewAll }) {
  const alertCount = counts.inTransit + counts.overdue + counts.maintenance;

  const actions = [
    {
      key: 'In Transit',
      title: `${counts.inTransit} Vehicles in Transit`,
      subtitle: 'Expected return time approaching',
      bg: 'from-[#2e2412] to-[#1e180d]',
      border: 'border-[#755617]',
      iconBg: 'bg-[#f59e0b]',
      icon: Car,
    },
    {
      key: 'Overdue',
      title: `${counts.overdue} Overdue Vehicles`,
      subtitle: counts.overdue > 0 ? 'Immediate follow-up required' : 'No action required',
      bg: 'from-[#331420] to-[#211018]',
      border: 'border-[#7f2035]',
      iconBg: 'bg-[#ef4444]',
      icon: Clock,
    },
    {
      key: 'Maintenance',
      title: `${counts.maintenance} Vehicles in Maintenance`,
      subtitle: counts.maintenance > 0 ? 'Service center updates pending' : 'All vehicles are operational',
      bg: 'from-[#22153d] to-[#17102c]',
      border: 'border-[#5a26ab]',
      iconBg: 'bg-[#8b5cf6]',
      icon: Wrench,
    },
  ];

  return (
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 shadow-lg flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-slate-300" />
          <h2 className="text-[14px] font-semibold text-white">HR Action Panel</h2>
          <span className="w-5 h-5 rounded-full bg-[#ef4444] text-white text-[11px] font-bold flex items-center justify-center">
            {alertCount}
          </span>
        </div>
        <button
          onClick={onViewAll}
          className="text-[12px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => onFilterStatus(item.key)}
              className={`w-full bg-gradient-to-r ${item.bg} border ${item.border} rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:brightness-115 transition-all cursor-pointer`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-full ${item.iconBg} flex items-center justify-center text-white shrink-0 shadow`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-white leading-tight truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-300/80 leading-tight mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
