import React from 'react';
import { Car, CheckCircle2, Building2, AlertTriangle, Wrench } from 'lucide-react';

export default function KpiCards({ counts, activeFilter, onFilterChange }) {
  const cards = [
    {
      key: 'All',
      label: 'Total Vehicles',
      sublabel: null,
      value: counts.total,
      subtitle: 'All registered vehicles',
      bg: 'from-[#0e2447] to-[#0b1b36]',
      border: 'border-[#1d4685]',
      activeBorder: 'ring-2 ring-blue-400/70',
      iconBg: 'bg-[#1d74f5]',
      valueColor: 'text-white',
      icon: Car,
    },
    {
      key: 'Available',
      label: 'Available',
      sublabel: '(Not in Transit)',
      value: counts.available,
      subtitle: 'Ready for assignment',
      bg: 'from-[#092d2d] to-[#082124]',
      border: 'border-[#135c52]',
      activeBorder: 'ring-2 ring-emerald-400/70',
      iconBg: 'bg-[#12b886]',
      valueColor: 'text-[#34d399]',
      icon: CheckCircle2,
    },
    {
      key: 'Inside Factory',
      label: 'Inside Factory',
      sublabel: null,
      value: counts.insideFactory,
      subtitle: 'Currently at site',
      bg: 'from-[#0c234b] to-[#0a1b3a]',
      border: 'border-[#1d4ed8]/60',
      activeBorder: 'ring-2 ring-blue-400/70',
      iconBg: 'bg-[#2563eb]',
      valueColor: 'text-white',
      icon: Building2,
    },
    {
      key: 'In Transit',
      label: 'In Transit',
      sublabel: null,
      value: counts.inTransit,
      subtitle: 'Outside the premises',
      bg: 'from-[#2e230e] to-[#1f190d]',
      border: 'border-[#d99b18]',
      activeBorder: 'ring-2 ring-amber-400/80',
      iconBg: 'bg-[#f59e0b]',
      valueColor: 'text-[#fbbf24]',
      icon: Car,
    },
    {
      key: 'Overdue',
      label: 'Overdue',
      sublabel: null,
      value: counts.overdue,
      subtitle: 'Return time exceeded',
      bg: 'from-[#31131e] to-[#211019]',
      border: 'border-[#8a2135]',
      activeBorder: 'ring-2 ring-rose-400/70',
      iconBg: 'bg-[#ef4444]',
      valueColor: 'text-white',
      icon: AlertTriangle,
    },
    {
      key: 'Maintenance',
      label: 'Under Maintenance',
      sublabel: null,
      value: counts.maintenance,
      subtitle: 'In service / repair',
      bg: 'from-[#231440] to-[#18102e]',
      border: 'border-[#5f26ba]',
      activeBorder: 'ring-2 ring-violet-400/70',
      iconBg: 'bg-[#8b5cf6]',
      valueColor: 'text-white',
      icon: Wrench,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const isSelected = activeFilter === card.key && card.key !== 'All';
        return (
          <button
            key={card.key}
            onClick={() =>
              onFilterChange(activeFilter === card.key || card.key === 'All' ? 'All' : card.key)
            }
            className={`bg-gradient-to-br ${card.bg} border ${card.border} ${
              isSelected ? card.activeBorder : ''
            } rounded-xl px-3.5 py-3 flex items-center gap-3 text-left transition-all hover:brightness-110 cursor-pointer shadow-md`}
          >
            <div
              className={`w-10 h-10 rounded-full ${card.iconBg} flex items-center justify-center text-white shrink-0 shadow-inner`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11.5px] font-medium text-slate-200 leading-tight truncate">
                {card.label}{' '}
                {card.sublabel && (
                  <span className="text-[10px] text-slate-400 font-normal">{card.sublabel}</span>
                )}
              </div>
              <div className={`text-[24px] font-bold leading-tight mt-0.5 ${card.valueColor}`}>
                {card.value}
              </div>
              <div className="text-[10.5px] text-slate-400 leading-tight truncate">
                {card.subtitle}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
