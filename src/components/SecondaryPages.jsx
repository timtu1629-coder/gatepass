import React, { useState } from 'react';
import {
  Plus,
  Search,
  FileText,
  Download,
  CheckCircle2,
  ArrowDownLeft,
  ArrowUpRight,
  Route,
  BarChart2,
  Settings as SettingsIcon,
  Save,
} from 'lucide-react';
import { STATUS_STYLES } from '../data/mockData';

export function VehicleRegisterPage({ vehicles, onSelectVehicle, onOpenNewPass }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');

  const filtered = vehicles.filter((v) => {
    const matchStatus = status === 'All' || v.status === status;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      v.regNo.toLowerCase().includes(q) ||
      v.driver.toLowerCase().includes(q) ||
      v.department.toLowerCase().includes(q) ||
      v.passNo.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-white">Vehicle Register</h2>
          <p className="text-[12.5px] text-slate-400">
            Complete fleet directory with live status and quick gate controls
          </p>
        </div>
        <button
          onClick={onOpenNewPass}
          className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[12.5px] font-semibold flex items-center gap-2 cursor-pointer shadow"
        >
          <Plus className="w-4 h-4" />
          Add Vehicle / Pass
        </button>
      </div>

      <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-[#172844] flex flex-wrap items-center justify-between gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search registration, driver, pass..."
              className="w-64 bg-[#091324] border border-[#1f3557] rounded-lg pl-8 pr-3 py-1.5 text-[12.5px] text-white outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Available', 'Inside Factory', 'In Transit', 'Overdue', 'Maintenance'].map(
              (s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-3 py-1 rounded-lg text-[12px] font-medium cursor-pointer transition-colors ${
                    status === s
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#091324] text-slate-300 border border-[#1f3557] hover:bg-[#13233d]'
                  }`}
                >
                  {s}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="bg-[#0b1629] border-b border-[#172844] text-[#7f95b8]">
              <tr>
                <th className="py-3 pl-4 pr-2">#</th>
                <th className="py-3 px-3">Reg. No.</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Employee / Driver</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Destination</th>
                <th className="py-3 px-3">Gate Out</th>
                <th className="py-3 px-3">Expected Return</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 pl-3 pr-4 text-right">Pass No.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14233c]">
              {filtered.map((v, i) => {
                const style = STATUS_STYLES[v.status] || STATUS_STYLES.Available;
                return (
                  <tr
                    key={v.id}
                    onClick={() => onSelectVehicle(v)}
                    className="hover:bg-[#132440]/80 cursor-pointer transition-colors"
                  >
                    <td className="py-3 pl-4 pr-2 text-slate-400">{i + 1}</td>
                    <td className="py-3 px-3 font-semibold text-white">{v.regNo}</td>
                    <td className="py-3 px-3 text-slate-300">{v.vehicleType}</td>
                    <td className="py-3 px-3 text-slate-200">{v.driver}</td>
                    <td className="py-3 px-3 text-slate-300">{v.department}</td>
                    <td className="py-3 px-3 text-slate-400">{v.destination}</td>
                    <td className="py-3 px-3 text-slate-300">{v.gateOutTime}</td>
                    <td className="py-3 px-3 text-slate-300">{v.expectedReturn}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] ${style.pillBg}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right font-mono text-blue-300">{v.passNo}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function GatePassesPage({ vehicles, onSelectVehicle, onOpenNewPass, onChangeStatus }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-white">Gate Passes</h2>
          <p className="text-[12.5px] text-slate-400">
            Issue, inspect, and approve active IGMS vehicle gate passes
          </p>
        </div>
        <button
          onClick={onOpenNewPass}
          className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[12.5px] font-semibold flex items-center gap-2 cursor-pointer shadow"
        >
          <Plus className="w-4 h-4" />
          Issue Gate Pass
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {vehicles.map((v) => {
          const style = STATUS_STYLES[v.status] || STATUS_STYLES.Available;
          return (
            <div
              key={v.id}
              className="bg-[#0d1a2f] border border-[#1a2e4d] hover:border-[#2a4a7a] rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-white">{v.passNo}</div>
                    <div className="text-[12px] text-slate-400">{v.regNo} • {v.vehicleType}</div>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] ${style.pillBg}`}>
                  {v.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[12px] bg-[#091324] rounded-lg p-2.5 border border-[#162844]">
                <div>
                  <span className="text-slate-400 block text-[10.5px]">Driver</span>
                  <span className="text-slate-100 font-medium">{v.driver}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10.5px]">Department</span>
                  <span className="text-slate-100 font-medium">{v.department}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10.5px]">Gate Out</span>
                  <span className="text-slate-200">{v.gateOutTime}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10.5px]">Expected Return</span>
                  <span className="text-slate-200">{v.expectedReturn}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => onSelectVehicle(v)}
                  className="text-[12px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                >
                  View Pass Details
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onChangeStatus(v.id, 'Inside Factory', 'Gate IN')}
                    className="px-2.5 py-1 rounded bg-blue-500/15 hover:bg-blue-500/30 text-blue-300 text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowDownLeft className="w-3 h-3" /> IN
                  </button>
                  <button
                    onClick={() => onChangeStatus(v.id, 'In Transit', 'Gate OUT')}
                    className="px-2.5 py-1 rounded bg-amber-500/15 hover:bg-amber-500/30 text-amber-300 text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowUpRight className="w-3 h-3" /> OUT
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TripsTransitPage({ movements, vehicles, onChangeStatus }) {
  const transitVehicles = vehicles.filter((v) => v.status === 'In Transit' || v.status === 'Overdue');

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[18px] font-bold text-white">Trips / Transit</h2>
        <p className="text-[12.5px] text-slate-400">
          Active outside trips and complete Gate IN / Gate OUT movement timeline
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active Trips */}
        <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Route className="w-4 h-4 text-amber-400" />
            <h3 className="text-[14px] font-semibold text-white">
              Active Outside Trips ({transitVehicles.length})
            </h3>
          </div>
          {transitVehicles.length === 0 ? (
            <p className="text-[12.5px] text-slate-400 py-4">No vehicles currently outside premises.</p>
          ) : (
            <div className="space-y-2.5">
              {transitVehicles.map((v) => (
                <div
                  key={v.id}
                  className="bg-[#091324] border border-[#1c3152] rounded-xl p-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[13px] font-bold text-white">
                      {v.regNo} <span className="text-slate-400 font-normal">({v.driver})</span>
                    </div>
                    <div className="text-[11.5px] text-slate-400 mt-0.5">
                      {v.destination} • Out: {v.gateOutTime} • Return: {v.expectedReturn}
                    </div>
                  </div>
                  <button
                    onClick={() => onChangeStatus(v.id, 'Inside Factory', 'Gate IN')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300 text-[11.5px] font-semibold cursor-pointer shrink-0"
                  >
                    Mark Gate IN
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Full Movement Log */}
        <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 space-y-3">
          <h3 className="text-[14px] font-semibold text-white">
            Complete Gate Movement Log ({movements.length})
          </h3>
          <div className="divide-y divide-[#172844] max-h-[380px] overflow-y-auto">
            {movements.map((m) => (
              <div key={m.id} className="py-2.5 flex items-center justify-between text-[12.5px]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-slate-400 text-[12px]">{m.time}</span>
                  <span className="font-semibold text-white">{m.regNo}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-300">{m.gate}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] ${
                      m.type === 'out'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-blue-500/20 text-blue-300'
                    }`}
                  >
                    {m.statusLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReportsPage({ vehicles, counts }) {
  const handleExportCsv = () => {
    const headers = ['Pass No', 'Reg No', 'Type', 'Driver', 'Department', 'Gate Out', 'Expected Return', 'Status'];
    const rows = vehicles.map((v) => [
      v.passNo,
      v.regNo,
      v.vehicleType,
      v.driver,
      v.department,
      v.gateOutTime,
      v.expectedReturn,
      v.status,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'igms-vehicle-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const departments = Array.from(new Set(vehicles.map((v) => v.department)));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-white">Reports & Analytics</h2>
          <p className="text-[12.5px] text-slate-400">
            Fleet utilization summary and exportable gate pass logs
          </p>
        </div>
        <button
          onClick={handleExportCsv}
          className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[12.5px] font-semibold flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export CSV Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <h3 className="text-[14px] font-semibold text-white">Fleet Status Breakdown</h3>
          </div>
          {[
            { label: 'Available', value: counts.available, color: 'bg-emerald-500' },
            { label: 'Inside Factory', value: counts.insideFactory, color: 'bg-blue-500' },
            { label: 'In Transit', value: counts.inTransit, color: 'bg-amber-500' },
            { label: 'Overdue', value: counts.overdue, color: 'bg-rose-500' },
            { label: 'Maintenance', value: counts.maintenance, color: 'bg-violet-500' },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-[12px]">
                <span className="text-slate-300">{row.label}</span>
                <span className="text-white font-semibold">
                  {row.value} / {counts.total}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#091324] overflow-hidden">
                <div
                  className={`h-full ${row.color}`}
                  style={{ width: `${counts.total ? (row.value / counts.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-4 space-y-3">
          <h3 className="text-[14px] font-semibold text-white">Vehicles by Department</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {departments.map((dept) => {
              const count = vehicles.filter((v) => v.department === dept).length;
              return (
                <div
                  key={dept}
                  className="bg-[#091324] border border-[#1a2e4d] rounded-lg px-3 py-2.5 flex items-center justify-between"
                >
                  <span className="text-[12.5px] text-slate-300">{dept}</span>
                  <span className="text-[14px] font-bold text-white">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SettingsPage({ activeRole, onRoleChange }) {
  const [saved, setSaved] = useState(false);
  const [autoOverdue, setAutoOverdue] = useState(true);
  const [gateAlerts, setGateAlerts] = useState(true);
  const [shiftStart, setShiftStart] = useState('08:30');

  return (
    <div className="space-y-4 max-w-2xl">
      <div>
        <h2 className="text-[18px] font-bold text-white">Settings</h2>
        <p className="text-[12.5px] text-slate-400">
          Configure IGMS (Intelligent Gatepass Management System) rules, alerts, and role permissions
        </p>
      </div>

      <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl p-5 space-y-4 text-[13px]">
        <div className="flex items-center gap-2 pb-2 border-b border-[#172844]">
          <SettingsIcon className="w-4 h-4 text-blue-400" />
          <h3 className="font-semibold text-white">Dashboard & Security Preferences</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-medium">Active Console Role</div>
            <div className="text-[11.5px] text-slate-400">Controls header role indicator</div>
          </div>
          <select
            value={activeRole}
            onChange={(e) => onRoleChange(e.target.value)}
            className="bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-1.5 text-white outline-none"
          >
            <option>HR Team</option>
            <option>Admin</option>
            <option>Security</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-medium">Auto-flag Overdue Vehicles</div>
            <div className="text-[11.5px] text-slate-400">Highlight when expected return time passes</div>
          </div>
          <input
            type="checkbox"
            checked={autoOverdue}
            onChange={(e) => setAutoOverdue(e.target.checked)}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-medium">Live Gate IN/OUT Feed Alerts</div>
            <div className="text-[11.5px] text-slate-400">Push real-time events to movement feed</div>
          </div>
          <input
            type="checkbox"
            checked={gateAlerts}
            onChange={(e) => setGateAlerts(e.target.checked)}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-medium">Morning Gate Shift Start</div>
            <div className="text-[11.5px] text-slate-400">Daily counter reset time</div>
          </div>
          <input
            type="time"
            value={shiftStart}
            onChange={(e) => setShiftStart(e.target.value)}
            className="bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-1.5 text-white outline-none"
          />
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
          {saved && (
            <span className="text-emerald-400 text-[12.5px] flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Saved!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
