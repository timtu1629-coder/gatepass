import React from 'react';
import { ArrowRight, Car, Building2 } from 'lucide-react';

export default function LiveMovementFeed({ movements, onViewAll }) {
  return (
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 shadow-lg flex-1 flex flex-col">
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-[14px] font-semibold text-white">Live Movement Feed</h2>
        <button
          onClick={onViewAll}
          className="text-[12px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-col divide-y divide-[#172844]">
        {movements.slice(0, 5).map((item) => {
          const isOut = item.type === 'out';
          return (
            <div
              key={item.id}
              className="py-2 flex items-center justify-between gap-2 text-[12px]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                    isOut
                      ? 'bg-amber-500/15 text-amber-400'
                      : 'bg-blue-500/15 text-blue-400'
                  }`}
                >
                  {isOut ? <Car className="w-3.5 h-3.5" /> : <Building2 className="w-3.5 h-3.5" />}
                </div>
                <span className="text-slate-400 font-mono text-[11.5px] shrink-0">{item.time}</span>
                <span className="text-slate-100 font-semibold truncate">{item.regNo}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-slate-400 text-[11.5px]">{item.gate}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium ${
                    isOut
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                  }`}
                >
                  ({item.statusLabel})
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
