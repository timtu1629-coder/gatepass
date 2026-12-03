import React, { useState } from 'react';
import { Factory, Car } from 'lucide-react';

function RealisticCar({ id, bodyLight, bodyDark, roofColor, path, dur, begin = '0s' }) {
  const gradId = `carBody-${id}`;
  const glassId = `carGlass-${id}`;
  const beamId = `carBeam-${id}`;

  return (
    <g>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" rotate="auto" path={path} />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.07;0.93;1"
        dur={dur}
        begin={begin}
        repeatCount="indefinite"
      />

      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bodyLight} />
          <stop offset="50%" stopColor={roofColor} />
          <stop offset="100%" stopColor={bodyDark} />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <radialGradient id={beamId} cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground ambient occlusion shadow */}
      <ellipse cx="0" cy="1.8" rx="14.5" ry="6.8" fill="#020617" opacity="0.58" filter="url(#carShadowBlur)" />

      {/* Soft diffused headlight glow */}
      <ellipse cx="20" cy="0" rx="13" ry="6" fill={`url(#${beamId})`} />

      {/* Main sculpted chassis (facing +X) */}
      <rect x="-13" y="-5.6" width="26" height="11.2" rx="4.2" fill={`url(#${gradId})`} />

      {/* Subtle hood highlight */}
      <path d="M 4,-3.8 L 11,-3.2 L 11,3.2 L 4,3.8 Z" fill="#ffffff" opacity="0.16" />

      {/* Tinted wraparound windshield & rear glass */}
      <rect x="-7.5" y="-4.3" width="13.5" height="8.6" rx="2.6" fill={`url(#${glassId})`} />

      {/* Painted roof panel */}
      <rect x="-4.5" y="-3.4" width="6.5" height="6.8" rx="1.6" fill={`url(#${gradId})`} />

      {/* Side mirrors */}
      <ellipse cx="3.2" cy="-6.1" rx="1.2" ry="0.7" fill={bodyDark} />
      <ellipse cx="3.2" cy="6.1" rx="1.2" ry="0.7" fill={bodyDark} />

      {/* Crisp warm LED headlights */}
      <ellipse cx="12.2" cy="-3.5" rx="0.9" ry="1.2" fill="#fefce8" />
      <ellipse cx="12.2" cy="3.5" rx="0.9" ry="1.2" fill="#fefce8" />

      {/* Subtle red brake/tail lights */}
      <ellipse cx="-12.3" cy="-3.4" rx="0.7" ry="1.1" fill="#dc2626" opacity="0.9" />
      <ellipse cx="-12.3" cy="3.4" rx="0.7" ry="1.1" fill="#dc2626" opacity="0.9" />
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
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl overflow-hidden flex flex-col flex-1 shadow-lg">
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

      {/* Full-Bleed Real Factory Scene + Realistic 3D-Shaded Motion Cars + Crisp HD HUD Cards */}
      <div className="relative w-full flex-1 min-h-[310px] bg-[#0a1d24] overflow-hidden select-none">
        <img
          src="/images/factory-scene.jpg"
          alt="IGMS Vehicle Movement Live Factory Scene"
          className="absolute inset-0 w-full h-full object-fill scale-y-[1.11] origin-bottom pointer-events-none"
        />

        {/* SVG Overlay locked 1:1 to scene dimensions */}
        <svg
          viewBox="0 0 1000 408"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        >
          <defs>
            <filter id="carShadowBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>

          {/* 1. Main Horizontal Road (Right -> Left, smooth natural speed) */}
          <RealisticCar
            id="yellow-main"
            bodyLight="#facc15"
            roofColor="#eab308"
            bodyDark="#a16207"
            path="M 655,244 L 175,244"
            dur="11.5s"
            begin="0s"
          />

          {/* 2. Gate IN Entry Lane (Under Gate IN -> curving strictly on asphalt driveway) */}
          <RealisticCar
            id="green-in"
            bodyLight="#22c55e"
            roofColor="#16a34a"
            bodyDark="#14532d"
            path="M 55,274 L 145,266 Q 178,258 190,214 L 210,162 Q 220,142 246,134"
            dur="12s"
            begin="1s"
          />

          {/* 3. Right Factory Service Road -> Main Road */}
          <RealisticCar
            id="blue-service"
            bodyLight="#3b82f6"
            roofColor="#2563eb"
            bodyDark="#1e3a8a"
            path="M 668,78 L 708,204 Q 714,238 674,244 L 450,244"
            dur="13s"
            begin="2.5s"
          />

          {/* 4. Outside / On Road Highway Inner Lane */}
          <RealisticCar
            id="amber-hwy"
            bodyLight="#f59e0b"
            roofColor="#d97706"
            bodyDark="#78350f"
            path="M 760,92 L 975,315"
            dur="9.5s"
            begin="0s"
          />

          {/* 5. Outside / On Road Highway Outer Lane */}
          <RealisticCar
            id="silver-hwy"
            bodyLight="#94a3b8"
            roofColor="#64748b"
            bodyDark="#334155"
            path="M 800,90 L 995,292"
            dur="10.5s"
            begin="4.5s"
          />
        </svg>

        {/* Live Gate Trigger Pulse Rings */}
        {gatePulse === 'in' && (
          <div className="absolute left-[11%] top-[62%] w-10 h-10 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none z-20" />
        )}
        {gatePulse === 'out' && (
          <div className="absolute left-[71%] top-[62%] w-10 h-10 rounded-full border-2 border-amber-400 animate-ping pointer-events-none z-20" />
        )}

        {/* Seamless feathered patches to hide the 5 baked-in image cards */}
        <div
          className="absolute top-[1.5%] left-[1.5%] w-[23%] h-[19%] pointer-events-none z-10"
          style={{ background: 'radial-gradient(ellipse at center, #143325 58%, rgba(20,51,37,0.85) 78%, transparent 100%)' }}
        />
        <div
          className="absolute top-[1.5%] right-[1.5%] w-[24%] h-[19%] pointer-events-none z-10"
          style={{ background: 'radial-gradient(ellipse at center, #143325 58%, rgba(20,51,37,0.85) 78%, transparent 100%)' }}
        />
        <div
          className="absolute bottom-[7%] left-[4.5%] w-[23%] h-[19%] pointer-events-none z-10"
          style={{ background: 'radial-gradient(ellipse at center, #153826 58%, rgba(21,56,38,0.85) 78%, transparent 100%)' }}
        />
        <div
          className="absolute bottom-[10%] left-[33.5%] w-[20.5%] h-[19%] pointer-events-none z-10"
          style={{ background: 'radial-gradient(ellipse at center, #153826 58%, rgba(21,56,38,0.85) 78%, transparent 100%)' }}
        />
        <div
          className="absolute bottom-[7%] right-[20.5%] w-[23%] h-[19%] pointer-events-none z-10"
          style={{ background: 'radial-gradient(ellipse at center, #153826 58%, rgba(21,56,38,0.85) 78%, transparent 100%)' }}
        />

        {/* Crisp High-DPI HUD Overlay Cards — Cleanly Aligned */}
        {/* 1. Top-Left: Factory */}
        <button
          onClick={() => onFilterStatus('Inside Factory')}
          className="absolute top-3.5 left-3.5 min-w-[184px] bg-[#0b1528]/95 hover:bg-[#10203d] backdrop-blur-md border border-[#243c63] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/35 flex items-center justify-center text-blue-400 shrink-0">
            <Factory className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white leading-tight">Factory</div>
            <div className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5 truncate">
              <span>{insideFactoryCount} vehicles inside</span>
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block shrink-0" />
            </div>
          </div>
        </button>

        {/* 2. Top-Right: Outside / On Road */}
        <button
          onClick={() => onFilterStatus('In Transit')}
          className="absolute top-3.5 right-3.5 min-w-[196px] bg-[#0b1528]/95 hover:bg-[#10203d] backdrop-blur-md border border-[#243c63] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-500 flex items-center justify-center text-white shrink-0">
            <Car className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white leading-tight truncate">Outside / On Road</div>
            <div className="text-[11px] text-slate-300 mt-0.5">{inTransitCount} vehicles</div>
          </div>
        </button>

        {/* 3. Bottom-Left: Gate IN */}
        <button
          onClick={handleGateInClick}
          title="Click to simulate Gate IN"
          className="absolute bottom-3.5 left-3.5 min-w-[178px] bg-[#092420]/95 hover:bg-[#0d332d] backdrop-blur-md border border-emerald-500/45 rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.5)]">
            <Car className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white leading-tight">Gate IN</div>
            <div className="text-[11px] text-emerald-200/95 mt-0.5 truncate">{gateInToday} vehicles (today)</div>
          </div>
        </button>

        {/* 4. Bottom-Center: In Transit */}
        <button
          onClick={() => onFilterStatus('In Transit')}
          className="absolute bottom-3.5 left-1/2 -translate-x-1/2 min-w-[162px] bg-[#1e1a12]/95 hover:bg-[#2c2516] backdrop-blur-md border border-amber-500/45 rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M4 19L8 5h8l4 14H4zm7-11v3h2V8h-2zm0 5v4h2v-4h-2z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white leading-tight">In Transit</div>
            <div className="text-[11px] text-amber-200/95 mt-0.5">{inTransitCount} vehicles</div>
          </div>
        </button>

        {/* 5. Bottom-Right: Gate OUT */}
        <button
          onClick={handleGateOutClick}
          title="Click to simulate Gate OUT"
          className="absolute bottom-3.5 right-3.5 min-w-[178px] bg-[#0b1528]/95 hover:bg-[#122240] backdrop-blur-md border border-[#2a4269] rounded-xl px-3.5 py-2 flex items-center gap-3 shadow-xl transition-all cursor-pointer text-left z-30"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-500 flex items-center justify-center text-white shrink-0">
            <Car className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white leading-tight">Gate OUT</div>
            <div className="text-[11px] text-slate-300 mt-0.5 truncate">{gateOutToday} vehicles (today)</div>
          </div>
        </button>
      </div>
    </div>
  );
}
