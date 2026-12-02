import React, { useState } from 'react';

export default function VehicleStatusChart({ counts, activeFilter, onFilterChange }) {
  const [hovered, setHovered] = useState(null);

  const items = [
    { key: 'Available', label: 'Available (Not in Transit)', count: counts.available, color: '#10b981' },
    { key: 'Inside Factory', label: 'Inside Factory', count: counts.insideFactory, color: '#3b82f6' },
    { key: 'In Transit', label: 'In Transit', count: counts.inTransit, color: '#f59e0b' },
    { key: 'Overdue', label: 'Overdue', count: counts.overdue, color: '#ef4444' },
    { key: 'Maintenance', label: 'Maintenance', count: counts.maintenance, color: '#8b5cf6' },
  ];

  const total = counts.total || 1;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  // Build segments starting from top (-90deg)
  let cumulative = 0;
  const segments = items
    .filter((item) => item.count > 0)
    .map((item) => {
      const fraction = item.count / total;
      const strokeLength = fraction * circumference;
      const offset = -cumulative * circumference;
      cumulative += fraction;
      return {
        ...item,
        strokeLength,
        offset,
      };
    });

  const activeItem = hovered ? items.find((i) => i.key === hovered) : null;

  return (
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-baseline gap-1.5">
          <h2 className="text-[14px] font-semibold text-white">Vehicle Status</h2>
          <span className="text-[12px] text-slate-400">({counts.total} total)</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* SVG Donut Chart */}
        <div className="relative w-[112px] h-[112px] shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="none"
              stroke="#172844"
              strokeWidth="15"
            />
            {segments.map((seg) => (
              <circle
                key={seg.key}
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={hovered === seg.key || activeFilter === seg.key ? '17' : '15'}
                strokeDasharray={`${seg.strokeLength} ${circumference}`}
                strokeDashoffset={seg.offset}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHovered(seg.key)}
                onMouseLeave={() => setHovered(null)}
                onClick={() =>
                  onFilterChange(activeFilter === seg.key ? 'All' : seg.key)
                }
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[20px] font-bold text-white leading-none">
              {activeItem ? activeItem.count : counts.total}
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5">
              {activeItem ? activeItem.key.split(' ')[0] : 'Total'}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          {items.map((item) => {
            const isSelected = activeFilter === item.key;
            return (
              <button
                key={item.key}
                onMouseEnter={() => setHovered(item.key)}
                onMouseLeave={() => setHovered(null)}
                onClick={() =>
                  onFilterChange(isSelected ? 'All' : item.key)
                }
                className={`flex items-center justify-between text-[12px] px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#172b4d]' : 'hover:bg-[#13233e]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-300 truncate">{item.label}</span>
                </span>
                <span className="font-semibold text-white ml-2 shrink-0">{item.count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
