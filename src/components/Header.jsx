import React, { useState, useRef, useEffect } from 'react';
import { Car, Calendar, ChevronDown, User, Shield, FilePlus2, RotateCcw, Check } from 'lucide-react';

export default function Header({ activeRole, onRoleChange, onOpenNewPass, onResetData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const menuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formattedDate = now.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const roles = ['HR Team', 'Admin', 'Security'];

  return (
    <header className="h-[60px] bg-[#0a1426] border-b border-[#182945] flex items-center justify-between px-4 select-none shrink-0 z-30">
      {/* Left: Brand Logo + Dashboard Title */}
      <div className="flex items-center">
        {/* Real PG Logo */}
        <div className="w-[196px] flex items-center gap-2.5 pr-4">
          <div className="h-9 px-2 rounded-md bg-white flex items-center justify-center shadow-sm overflow-hidden shrink-0 border border-white/30">
            <img
              src="/images/pg-logo.jpg"
              alt="PG Logo"
              className="h-7 w-auto object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold tracking-wide text-white">IGMS</span>
            <span className="text-[9.5px] font-medium text-[#7c92b4] tracking-wider uppercase mt-0.5">
              Gatepass
            </span>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="h-7 w-[1px] bg-[#1e3150] mr-4 hidden sm:block" />

        {/* Application Name & Subtitle */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#11223d] border border-[#1f375e] flex items-center justify-center text-slate-200">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-[15px] font-semibold text-white leading-tight tracking-tight">
              IGMS — Intelligent Gatepass Management System
            </h1>
            <p className="text-[11px] text-[#7c92b4] leading-tight mt-0.5 flex items-center gap-1.5">
              <span className={activeRole === 'HR Team' ? 'text-blue-400 font-medium' : ''}>HR</span>
              <span className="text-[#354c70]">|</span>
              <span className={activeRole === 'Admin' ? 'text-blue-400 font-medium' : ''}>Admin</span>
              <span className="text-[#354c70]">|</span>
              <span className={activeRole === 'Security' ? 'text-blue-400 font-medium' : ''}>Security</span>
            </p>
          </div>
        </div>
      </div>

      {/* Right: Date/Time + Profile Dropdown */}
      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-2.5 text-[12.5px] text-slate-300 font-medium bg-[#0e1b31] border border-[#1c3052] rounded-lg px-3 py-1.5">
          <Calendar className="w-3.5 h-3.5 text-blue-400" />
          <span>{formattedDate}</span>
          <span className="text-[#354c70]">|</span>
          <span className="text-slate-100 font-semibold tabular-nums">{formattedTime}</span>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-[#13223b] transition-colors cursor-pointer border border-transparent hover:border-[#21385c]"
          >
            <div className="w-7 h-7 rounded-full bg-[#334663] border border-[#4c648a] flex items-center justify-center text-slate-200">
              <User className="w-4 h-4" />
            </div>
            <span className="text-[13px] font-medium text-slate-100">{activeRole}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl bg-[#0e1b31] border border-[#1f3557] shadow-2xl py-1.5 z-50">
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Switch Active Role
              </div>
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    onRoleChange(role);
                    setMenuOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-[12.5px] text-slate-200 hover:bg-[#162947] flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-blue-400" />
                    {role}
                  </span>
                  {activeRole === role && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
              ))}
              <div className="my-1 border-t border-[#1b2e4d]" />
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenNewPass();
                }}
                className="w-full px-3 py-2 text-left text-[12.5px] text-blue-300 hover:bg-[#162947] flex items-center gap-2 cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                Issue New Gate Pass
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onResetData();
                }}
                className="w-full px-3 py-2 text-left text-[12.5px] text-slate-300 hover:bg-[#162947] flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                Reset Demo Data
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
