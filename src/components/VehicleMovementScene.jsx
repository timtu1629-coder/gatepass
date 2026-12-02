import React, { useState } from 'react';
import { Factory, Car } from 'lucide-react';

function RoadCar({ color, roofColor, path, dur, begin = '0s' }) {
  return (
    <g>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" rotate="auto" path={path} />
      {/* Soft shadow */}
      <ellipse cx="0" cy="2" rx="16" ry="7.5" fill="#000000" opacity="0.38" />
      {/* Headlight glow beams pointing forward (+X) */}
      <polygon points="14,-4 30,-9 30,-1 14,-2" fill="#fef9c3" opacity="0.28" />
      <polygon points="14,4 30,9 30,1 14,2" fill="#fef9c3" opacity="0.28" />
      {/* Car body centered at (0,0), facing +X */}
      <rect x="-15" y="-7" width="30" height="14" rx="4.5" fill={color} stroke="#0f172a" strokeWidth="1.1" />
      {/* Windshield & Cabin */}
      <rect x="-6" y="-5" width="14" height="10" rx="2.5" fill={roofColor} opacity="0.9" />
      {/* Front headlights (+X) */}
      <circle cx="13.5" cy="-4.2" r="1.4" fill="#fef9c3" />
      <circle cx="13.5" cy="4.2" r="1.4" fill="#fef9c3" />
      {/* Rear taillights (-X) */}
      <circle cx="-13.5" cy="-4.2" r="1.3" fill="#ef4444" />
      <circle cx="-13.5" cy="4.2" r="1.3" fill="#ef4444" />
    </g>
  );
}

export default function VehicleMovementScene({
  insideFactoryCount,
  inTransitCount,
  gateInToday,
  gateOutToday,
  onTriggerGateIn,
  onTriggerGateOut,
  onFilterStatus,
}) {
  const [gatePulse, setGatePulse] = useState(null);

  const handleGateInClick = () => {
    setGatePulse('in');
    onTriggerGateIn();
    setTimeout(() => setGatePulse(null), 1200);
  };

  const handleGateOutClick = () => {
    setGatePulse('out');
    onTriggerGateOut();
    setTimeout(() => setGatePulse(null), 1200);
  };

  return (
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl overflow-hidden flex flex-col shadow-lg">
      {/* Header */}
      <div className="px-4 py-2.5 border-b border-[#162844] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-[14px] font-semibold text-white tracking-tight">
            Vehicle Movement (Live Animation)
          </h2>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-dot" />
            Live
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400">
          <button
            onClick={handleGateInClick}
            className="px-2.5 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 transition-colors cursor-pointer"
            title="Simulate a vehicle entering Gate IN"
          >
            + Simulate Gate IN
          </button>
          <button
            onClick={handleGateOutClick}
            className="px-2.5 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 transition-colors cursor-pointer"
            title="Simulate a vehicle exiting Gate OUT"
          >
            + Simulate Gate OUT
          </button>
        </div>
      </div>

      {/* Full-Bleed Real Factory Scene + Smooth SVG Motion-Path Cars + Crisp HD HUD Cards */}
      <div className="relative w-full aspect-[2.45/1] min-h-[290px] bg-[#0a1d24] overflow-hidden select-none">
        <img
          src="/images/factory-scene.jpg"
          alt="IGMS Vehicle Movement Live Factory Scene"
          className="absolute inset-0 w-full h-full object-fill scale-y-[1.11] origin-bottom pointer-events-none"
        />

        {/* SVG Overlay locked 1:1 to scene dimensions with auto-rotating tangent motion */}
        <svg
          viewBox="0 0 1000 408"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        >
          {/* 1. Main Horizontal Road (Right -> Left, strictly on y=244 asphalt) */}
          <RoadCar
            color="#facc15"
            roofColor="#fef08a"
            path="M 655,244 L 175,244"
            dur="7.5s"
            begin="0s"
          />

          {/* 2. Gate IN Entry Lane (Under Gate IN -> curving strictly on asphalt driveway) */}
          <RoadCar
            color="#22c55e"
            roofColor="#bbf7d0"
            path="M 55,274 L 145,266 Q 178,258 190,214 L 210,162 Q 220,142 246,134"
            dur="8s"
            begin="0.5s"
          />

          {/* 3. Right Factory Service Road -> Main Road (strictly on asphalt, no grass) */}
          <RoadCar
            color="#3b82f6"
            roofColor="#bfdbfe"
            path="M 668,78 L 708,204 Q 714,238 674,244 L 450,244"
            dur="8.5s"
            begin="1.5s"
          />

          {/* 4. Outside / On Road Highway Inner Lane (strictly on asphalt) */}
          <RoadCar
            color="#f59e0b"
            roofColor="#fde68a"
            path="M 760,92 L 975,315"
            dur="6.5s"
            begin="0s"
          />

          {/* 5. Outside / On Road Highway Outer Lane (strictly on asphalt) */}
          <RoadCar
            color="#38bdf8"
            roofColor="#e0f2fe"
            path="M 800,90 L 995,292"
            dur="6.5s"
            begin="3.2s"
          />
        </svg>

        {/* Live Gate Trigger Pulse Rings */}
        {gatePulse === 'in' && (
          <div className="absolute left-[11%] top-[62%] w-10 h-10 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none z-20" />
        )}
        {gatePulse === 'out' && (
          <div className="absolute left-[71%] top-[62%] w-10 h-10 rounded-full border-2 border-amber-400 animate-ping pointer-events-none z-20" />
        )}

        {/* Crisp High-DPI HUD Overlay Cards (covering blurry JPEG badges 1:1 with live counts) */}
        {/* 1. Top-Left: Factory */}
        <button
          onClick={() => onFilterStatus('Inside Factory')}
          className="absolute top-[3.5%] left-[2.5%] min-w-[180px] bg-[#0b1528]/95 hover:bg-[#10203d] backdrop-blur-md border border-[#243c63] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/35 flex items-center justify-center text-blue-400 shrink-0">
            <Factory className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-white leading-tight">Factory</div>
            <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
              <span>{insideFactoryCount} vehicles inside</span>
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
            </div>
          </div>
        </button>

        {/* 2. Top-Right: Outside / On Road */}
        <button
          onClick={() => onFilterStatus('In Transit')}
          className="absolute top-[3.5%] right-[2.2%] min-w-[192px] bg-[#0b1528]/95 hover:bg-[#10203d] backdrop-blur-md border border-[#243c63] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-500 flex items-center justify-center text-white shrink-0">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-white leading-tight">Outside / On Road</div>
            <div className="text-[11px] text-slate-300 mt-0.5">{inTransitCount} vehicles</div>
          </div>
        </button>

        {/* 3. Bottom-Left: Gate IN */}
        <button
          onClick={handleGateInClick}
          title="Click to simulate Gate IN"
          className="absolute bottom-[4.5%] left-[4%] min-w-[172px] bg-[#092420]/95 hover:bg-[#0d332d] backdrop-blur-md border border-emerald-500/45 rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.5)]">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-white leading-tight">Gate IN</div>
            <div className="text-[11px] text-emerald-200/95 mt-0.5">{gateInToday} vehicles (today)</div>
          </div>
        </button>

        {/* 4. Bottom-Center: In Transit */}
        <button
          onClick={() => onFilterStatus('In Transit')}
          className="absolute bottom-[5.5%] left-[34.5%] min-w-[148px] bg-[#1e1a12]/95 hover:bg-[#2c2516] backdrop-blur-md border border-amber-500/45 rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M4 19L8 5h8l4 14H4zm7-11v3h2V8h-2zm0 5v4h2v-4h-2z" />
            </svg>
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-white leading-tight">In Transit</div>
            <div className="text-[11px] text-amber-200/95 mt-0.5">{inTransitCount} vehicles</div>
          </div>
        </button>

        {/* 5. Bottom-Right: Gate OUT */}
        <button
          onClick={handleGateOutClick}
          title="Click to simulate Gate OUT"
          className="absolute bottom-[4.5%] right-[21.5%] min-w-[172px] bg-[#0b1528]/95 hover:bg-[#122240] backdrop-blur-md border border-[#2a4269] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-500 flex items-center justify-center text-white shrink-0">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-white leading-tight">Gate OUT</div>
            <div className="text-[11px] text-slate-300 mt-0.5">{gateOutToday} vehicles (today)</div>
          </div>
        </button>
      </div>
    </div>
  );
}
