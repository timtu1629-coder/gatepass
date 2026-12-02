import React, { useState } from 'react';
import { X, Car, MapPin, Clock, FileText, Printer, ArrowDownLeft, ArrowUpRight, Wrench, CheckCircle2, AlertTriangle } from 'lucide-react';
import { STATUS_STYLES } from '../data/mockData';

export function VehicleDetailModal({ vehicle, onClose, onChangeStatus }) {
  const [printed, setPrinted] = useState(false);
  if (!vehicle) return null;

  const style = STATUS_STYLES[vehicle.status] || STATUS_STYLES.Available;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0d1a2f] border border-[#243c63] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#192c4a] flex items-center justify-between bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-bold text-white">{vehicle.regNo}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10.5px] ${style.pillBg}`}>
                  {vehicle.status}
                </span>
              </div>
              <p className="text-[12px] text-slate-400">
                Pass No: <span className="font-mono text-slate-200">{vehicle.passNo}</span> • {vehicle.vehicleType}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#172947] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-[12.5px]">
            <div className="bg-[#091324] border border-[#1a2e4d] rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Employee / Driver</div>
              <div className="text-white font-semibold mt-0.5">{vehicle.driver}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{vehicle.phone}</div>
            </div>
            <div className="bg-[#091324] border border-[#1a2e4d] rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Department</div>
              <div className="text-white font-semibold mt-0.5">{vehicle.department}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">IGMS Fleet</div>
            </div>
            <div className="bg-[#091324] border border-[#1a2e4d] rounded-xl p-3">
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Gate Out / Expected Return
              </div>
              <div className="text-white font-semibold mt-0.5">
                {vehicle.gateOutTime} → {vehicle.expectedReturn}
              </div>
            </div>
            <div className="bg-[#091324] border border-[#1a2e4d] rounded-xl p-3">
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Destination / Purpose
              </div>
              <div className="text-white font-semibold mt-0.5 truncate">{vehicle.destination}</div>
              <div className="text-[11px] text-slate-400 mt-0.5 truncate">{vehicle.purpose}</div>
            </div>
          </div>

          {/* Quick Status Actions */}
          <div>
            <div className="text-[11.5px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Gate & Fleet Actions
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => {
                  onChangeStatus(vehicle.id, 'Inside Factory', 'Gate IN');
                  onClose();
                }}
                className="px-3 py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/35 border border-blue-500/40 text-blue-300 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowDownLeft className="w-3.5 h-3.5" />
                Gate IN
              </button>
              <button
                onClick={() => {
                  onChangeStatus(vehicle.id, 'In Transit', 'Gate OUT');
                  onClose();
                }}
                className="px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                Gate OUT
              </button>
              <button
                onClick={() => {
                  onChangeStatus(vehicle.id, 'Available', null);
                  onClose();
                }}
                className="px-3 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Available
              </button>
              <button
                onClick={() => {
                  onChangeStatus(vehicle.id, 'Overdue', null);
                  onClose();
                }}
                className="px-3 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Mark Overdue
              </button>
              <button
                onClick={() => {
                  onChangeStatus(vehicle.id, 'Maintenance', null);
                  onClose();
                }}
                className="px-3 py-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/35 border border-violet-500/40 text-violet-300 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5" />
                Maintenance
              </button>
              <button
                onClick={() => setPrinted(true)}
                className="px-3 py-2 rounded-lg bg-[#162845] hover:bg-[#1d355b] border border-[#2a4570] text-slate-200 text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                {printed ? 'Pass Sent!' : 'Print Pass'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewGatePassModal({ isOpen, onClose, onCreatePass }) {
  const [form, setForm] = useState({
    regNo: '',
    vehicleType: 'Car (Sedan)',
    driver: '',
    department: 'Sales',
    expectedReturn: '04:30 PM',
    destination: '',
    purpose: '',
    status: 'In Transit',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.regNo.trim() || !form.driver.trim()) return;
    onCreatePass(form);
    setForm({
      regNo: '',
      vehicleType: 'Car (Sedan)',
      driver: '',
      department: 'Sales',
      expectedReturn: '04:30 PM',
      destination: '',
      purpose: '',
      status: 'In Transit',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0d1a2f] border border-[#243c63] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#192c4a] flex items-center justify-between bg-[#0a1426]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-blue-400" />
            <h3 className="text-[15px] font-bold text-white">Issue New Gate Pass</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#172947] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3 text-[12.5px]">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 mb-1">Reg. No. *</label>
              <input
                required
                value={form.regNo}
                onChange={(e) => setForm({ ...form, regNo: e.target.value.toUpperCase() })}
                placeholder="HR 26 XX 1234"
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Vehicle Type</label>
              <select
                value={form.vehicleType}
                onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none"
              >
                <option>Car (Sedan)</option>
                <option>Car (SUV)</option>
                <option>Car (Hatchback)</option>
                <option>Utility Van</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 mb-1">Employee / Driver *</label>
              <input
                required
                value={form.driver}
                onChange={(e) => setForm({ ...form, driver: e.target.value })}
                placeholder="Driver name"
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none"
              >
                <option>Sales</option>
                <option>HR</option>
                <option>Purchase</option>
                <option>Production</option>
                <option>Finance</option>
                <option>Maintenance</option>
                <option>Admin</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 mb-1">Expected Return</label>
              <input
                value={form.expectedReturn}
                onChange={(e) => setForm({ ...form, expectedReturn: e.target.value })}
                placeholder="04:30 PM"
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Initial Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none"
              >
                <option value="In Transit">In Transit (Gate OUT)</option>
                <option value="Inside Factory">Inside Factory (Gate IN)</option>
                <option value="Available">Available</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Destination / Purpose</label>
            <input
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value, purpose: e.target.value })}
              placeholder="e.g. Client Site / Vendor Pickup"
              className="w-full bg-[#091324] border border-[#1f3557] rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#162845] text-slate-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold cursor-pointer"
            >
              Issue Gate Pass
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
