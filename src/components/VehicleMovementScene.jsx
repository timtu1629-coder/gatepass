import React, { useState, useEffect, useRef } from 'react';
import { Car } from 'lucide-react';

const CAR_PALETTES = [
  { bodyLight: '#facc15', roofColor: '#eab308', bodyDark: '#a16207' }, // Pearl Yellow
  { bodyLight: '#22c55e', roofColor: '#16a34a', bodyDark: '#14532d' }, // Emerald Green
  { bodyLight: '#3b82f6', roofColor: '#2563eb', bodyDark: '#1e3a8a' }, // Sapphire Blue
  { bodyLight: '#f59e0b', roofColor: '#d97706', bodyDark: '#78350f' }, // Sunset Amber
  { bodyLight: '#94a3b8', roofColor: '#64748b', bodyDark: '#334155' }, // Metallic Silver
  { bodyLight: '#ef4444', roofColor: '#dc2626', bodyDark: '#7f1d1d' }, // Crimson Red
  { bodyLight: '#06b6d4', roofColor: '#0891b2', bodyDark: '#164e63' }, // Midnight Cyan
];

function RealisticCar({ id, initialColorIdx = 0, path, dur, begin = '0s' }) {
  const [colorIdx, setColorIdx] = useState(initialColorIdx);
  const motionRef = useRef(null);

  useEffect(() => {
    const el = motionRef.current;
    if (!el) return;
    const handleRepeat = () => {
      setColorIdx((prev) => {
        let next = Math.floor(Math.random() * CAR_PALETTES.length);
        if (next === prev) next = (prev + 1) % CAR_PALETTES.length;
        return next;
      });
    };
    el.addEventListener('repeatEvent', handleRepeat);
    return () => el.removeEventListener('repeatEvent', handleRepeat);
  }, []);

  const { bodyLight, bodyDark, roofColor } = CAR_PALETTES[colorIdx];
  const gradId = `carBody-${id}`;
  const glassId = `carGlass-${id}`;
  const beamId = `carBeam-${id}`;

  return (
    <g>
      <animateMotion ref={motionRef} dur={dur} begin={begin} repeatCount="indefinite" rotate="auto" path={path} />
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
            title="Trigger Gate IN"
          >
            Gate IN
          </button>
          <button
            onClick={handleGateOutClick}
            className="px-2.5 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 transition-colors cursor-pointer"
            title="Trigger Gate OUT"
          >
            Gate OUT
          </button>
        </div>
      </div>

      {/* Full-Bleed Clean Factory Scene + Realistic 3D-Shaded Motion Cars + Crisp HD HUD Cards */}
      <div className="relative w-full flex-1 min-h-[310px] bg-[#0a1d24] overflow-hidden select-none">
        <img
          src="/images/factory-scene.jpg"
          alt="IGMS Vehicle Movement Live Factory Scene"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none"
        />

        {/* SVG Overlay locked 1:1 to 16:9 image (1000x562) so cars never drift onto grass or objects */}
        <svg
          viewBox="0 0 1000 562"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        >
          <defs>
            <filter id="carShadowBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>

          {/* 1. Main Horizontal Road Upper Lane (Right -> Left, full track) */}
          <RealisticCar
            id="yellow-main"
            initialColorIdx={0}
            path="M 645,342 L 205,342"
            dur="11.5s"
            begin="0s"
          />

          {/* 2. Gate IN Entry Road -> Lower Main Road -> Outer Right Service Lane UP (strictly right of blue-service) */}
          <RealisticCar
            id="green-in"
            initialColorIdx={1}
            path="M 122,555 L 154,395 Q 162,360 205,360 L 680,360 Q 714,360 714,250 L 682,100 Q 676,88 645,88 L 590,88"
            dur="16.5s"
            begin="1s"
          />

          {/* 3. Inner Right Service Lane DOWN -> Gate OUT Exit Road (shifted +10px right off garden, still left of green-in) */}
          <RealisticCar
            id="blue-service"
            initialColorIdx={2}
            path="M 654,95 L 684,250 Q 690,300 696,360 L 728,555"
            dur="13s"
            begin="2.5s"
          />

          {/* 4. Outside / On Road Highway Inner Lane (shifted right onto asphalt) */}
          <RealisticCar
            id="amber-hwy"
            initialColorIdx={3}
            path="M 786,175 L 974,555"
            dur="9.5s"
            begin="0s"
          />

          {/* 5. Outside / On Road Highway Outer Lane (shifted right onto asphalt) */}
          <RealisticCar
            id="silver-hwy"
            initialColorIdx={4}
            path="M 820,170 L 998,535"
            dur="10.5s"
            begin="4.5s"
          />

          {/* Animated Gate IN Barrier Arm (lifts early at 6% before green-in reaches y=365) */}
          <g transform="translate(148, 365)">
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0;0;-62;-62;0;0"
                keyTimes="0;0.06;0.10;0.26;0.32;1"
                dur="16.5s"
                begin="1s"
                repeatCount="indefinite"
              />
              <rect x="0" y="-3" width="58" height="6" rx="2" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.6" />
              <rect x="8" y="-3" width="9" height="6" fill="#ffffff" />
              <rect x="26" y="-3" width="9" height="6" fill="#ffffff" />
              <rect x="44" y="-3" width="9" height="6" fill="#ffffff" />
              <circle cx="0" cy="0" r="4" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
            </g>
          </g>

          {/* Animated Gate OUT Barrier Arm (100% synced to blue-service dur=13s begin=2.5s) */}
          <g transform="translate(744, 365)">
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0;0;62;62;0;0"
                keyTimes="0;0.44;0.50;0.64;0.70;1"
                dur="13s"
                begin="2.5s"
                repeatCount="indefinite"
              />
              <rect x="-58" y="-3" width="58" height="6" rx="2" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.6" />
              <rect x="-52" y="-3" width="9" height="6" fill="#ffffff" />
              <rect x="-34" y="-3" width="9" height="6" fill="#ffffff" />
              <rect x="-16" y="-3" width="9" height="6" fill="#ffffff" />
              <circle cx="0" cy="0" r="4" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
            </g>
          </g>
        </svg>

        {/* Live Gate Trigger Pulse Rings */}
        {gatePulse === 'in' && (
          <div className="absolute left-[11%] top-[62%] w-10 h-10 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none z-20" />
        )}
        {gatePulse === 'out' && (
          <div className="absolute left-[71%] top-[62%] w-10 h-10 rounded-full border-2 border-amber-400 animate-ping pointer-events-none z-20" />
        )}

        {/* Crisp High-DPI HUD Overlay Cards — Gate IN & Gate OUT only */}
        {/* Bottom-Left: Gate IN */}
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

        {/* Bottom-Right: Gate OUT */}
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
