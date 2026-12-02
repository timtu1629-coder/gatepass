import React from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { STATUS_STYLES } from '../data/mockData';

export default function LiveVehicleRegister({
  vehicles,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onSelectVehicle,
}) {
  const filtered = vehicles.filter((v) => {
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      v.regNo.toLowerCase().includes(q) ||
      v.driver.toLowerCase().includes(q) ||
      v.department.toLowerCase().includes(q) ||
      v.passNo.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-[#0d1a2f] border border-[#1a2e4d] rounded-xl shadow-lg flex flex-col overflow-hidden">
      {/* Header & Controls */}
      <div className="px-4 py-3 border-b border-[#172844] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[14px] font-semibold text-white">Live Vehicle Register</h2>
          {statusFilter !== 'All' && (
            <button
              onClick={() => onStatusFilterChange('All')}
              className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:bg-blue-500/30 cursor-pointer"
            >
              {statusFilter} ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by Reg. No / Employee / Driver"
              className="w-[235px] bg-[#091324] border border-[#1f3557] focus:border-blue-500 rounded-lg pl-8 pr-3 py-1.5 text-[12px] text-slate-200 placeholder-[#6e84a6] outline-none transition-colors"
            />
          </div>

          {/* Status Dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="appearance-none bg-[#091324] border border-[#1f3557] hover:border-[#2d4d7d] rounded-lg pl-3 pr-8 py-1.5 text-[12px] text-slate-200 outline-none cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Inside Factory">Inside Factory</option>
              <option value="In Transit">In Transit</option>
              <option value="Overdue">Overdue</option>
              <option value="Maintenance">Maintenance</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto max-h-[255px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-[#0b1629] border-b border-[#172844] z-10">
            <tr className="text-[11.5px] font-medium text-[#7f95b8]">
              <th className="py-2.5 pl-4 pr-2 w-8">#</th>
              <th className="py-2.5 px-2.5">Reg. No.</th>
              <th className="py-2.5 px-2.5">Vehicle Type</th>
              <th className="py-2.5 px-2.5">Employee / Driver</th>
              <th className="py-2.5 px-2.5">Department</th>
              <th className="py-2.5 px-2.5">Gate Out Time</th>
              <th className="py-2.5 px-2.5">Expected Return</th>
              <th className="py-2.5 px-2.5">Status</th>
              <th className="py-2.5 pl-2.5 pr-4 text-right">Pass No.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#14233c] text-[12.5px]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-8 text-center text-slate-400 text-[13px]">
                  No vehicles match your search or status filter.
                </td>
              </tr>
            ) : (
              filtered.map((v, idx) => {
                const style = STATUS_STYLES[v.status] || STATUS_STYLES.Available;
                return (
                  <tr
                    key={v.id}
                    onClick={() => onSelectVehicle(v)}
                    className="hover:bg-[#132440]/80 transition-colors cursor-pointer"
                  >
                    <td className="py-2.5 pl-4 pr-2 text-slate-400">{idx + 1}</td>
                    <td className="py-2.5 px-2.5 font-semibold text-slate-100 whitespace-nowrap">
                      {v.regNo}
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-300 whitespace-nowrap">
                      {v.vehicleType}
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-200 whitespace-nowrap">{v.driver}</td>
                    <td className="py-2.5 px-2.5 text-slate-300 whitespace-nowrap">
                      {v.department}
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-300 whitespace-nowrap">
                      {v.gateOutTime}
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-300 whitespace-nowrap">
                      {v.expectedReturn}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] leading-tight ${style.pillBg}`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="py-2.5 pl-2.5 pr-4 text-right font-mono text-slate-300 whitespace-nowrap">
                      {v.passNo}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
