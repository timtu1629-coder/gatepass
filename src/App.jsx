import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import KpiCards from './components/KpiCards';
import VehicleMovementScene from './components/VehicleMovementScene';
import VehicleStatusChart from './components/VehicleStatusChart';
import LiveMovementFeed from './components/LiveMovementFeed';
import LiveVehicleRegister from './components/LiveVehicleRegister';
import HrActionPanel from './components/HrActionPanel';
import { VehicleDetailModal, NewGatePassModal } from './components/GatePassModal';
import {
  VehicleRegisterPage,
  GatePassesPage,
  TripsTransitPage,
  ReportsPage,
  SettingsPage,
} from './components/SecondaryPages';
import { INITIAL_VEHICLES, INITIAL_MOVEMENTS } from './data/mockData';

function getCurrentTimeShort() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function getCurrentTime12h() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeRole, setActiveRole] = useState('HR Team');
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [movements, setMovements] = useState(INITIAL_MOVEMENTS);
  const [gateInToday, setGateInToday] = useState(4);
  const [gateOutToday, setGateOutToday] = useState(3);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isNewPassOpen, setIsNewPassOpen] = useState(false);

  const counts = useMemo(() => {
    return {
      total: vehicles.length,
      available: vehicles.filter((v) => v.status === 'Available').length,
      insideFactory: vehicles.filter((v) => v.status === 'Inside Factory').length,
      inTransit: vehicles.filter((v) => v.status === 'In Transit').length,
      overdue: vehicles.filter((v) => v.status === 'Overdue').length,
      maintenance: vehicles.filter((v) => v.status === 'Maintenance').length,
    };
  }, [vehicles]);

  const handleChangeStatus = (vehicleId, newStatus, gateAction) => {
    const target = vehicles.find((v) => v.id === vehicleId);
    if (!target) return;

    setVehicles((prev) =>
      prev.map((v) =>
        v.id === vehicleId
          ? {
              ...v,
              status: newStatus,
              gateOutTime: gateAction === 'Gate OUT' ? getCurrentTime12h() : v.gateOutTime,
            }
          : v
      )
    );

    if (gateAction) {
      const isOut = gateAction === 'Gate OUT';
      setMovements((prev) => [
        {
          id: `m-${Date.now()}`,
          time: getCurrentTimeShort(),
          regNo: target.regNo,
          gate: gateAction,
          statusLabel: newStatus,
          type: isOut ? 'out' : 'in',
        },
        ...prev,
      ]);
      if (isOut) setGateOutToday((c) => c + 1);
      else setGateInToday((c) => c + 1);
    }
  };

  const handleTriggerGateIn = () => {
    const candidate =
      vehicles.find((v) => v.status === 'In Transit') ||
      vehicles.find((v) => v.status === 'Available') ||
      vehicles[0];
    if (candidate) {
      handleChangeStatus(candidate.id, 'Inside Factory', 'Gate IN');
    }
  };

  const handleTriggerGateOut = () => {
    const candidate =
      vehicles.find((v) => v.status === 'Inside Factory') ||
      vehicles.find((v) => v.status === 'Available') ||
      vehicles[0];
    if (candidate) {
      handleChangeStatus(candidate.id, 'In Transit', 'Gate OUT');
    }
  };

  const handleCreatePass = (form) => {
    const nextNum = 154 + vehicles.length;
    const newVehicle = {
      id: Date.now(),
      regNo: form.regNo,
      vehicleType: form.vehicleType,
      driver: form.driver,
      department: form.department,
      gateOutTime: getCurrentTime12h(),
      expectedReturn: form.expectedReturn || '05:00 PM',
      status: form.status,
      passNo: `GP-0${nextNum}`,
      phone: '+91 98112 34599',
      destination: form.destination || 'Client Site',
      purpose: form.purpose || 'Official Trip',
    };
    setVehicles((prev) => [newVehicle, ...prev]);

    if (form.status === 'In Transit' || form.status === 'Inside Factory') {
      const isOut = form.status === 'In Transit';
      setMovements((prev) => [
        {
          id: `m-${Date.now()}`,
          time: getCurrentTimeShort(),
          regNo: newVehicle.regNo,
          gate: isOut ? 'Gate OUT' : 'Gate IN',
          statusLabel: form.status,
          type: isOut ? 'out' : 'in',
        },
        ...prev,
      ]);
      if (isOut) setGateOutToday((c) => c + 1);
      else setGateInToday((c) => c + 1);
    }
  };

  const handleResetData = () => {
    setVehicles(INITIAL_VEHICLES);
    setMovements(INITIAL_MOVEMENTS);
    setGateInToday(4);
    setGateOutToday(3);
    setStatusFilter('All');
    setSearchQuery('');
  };

  const handleFilterFromPanel = (status) => {
    setStatusFilter(status);
    setActiveTab('overview');
  };

  return (
    <div className="h-screen overflow-hidden bg-[#070f1e] text-slate-100 flex flex-col">
      <Header
        activeRole={activeRole}
        onRoleChange={setActiveRole}
        onOpenNewPass={() => setIsNewPassOpen(true)}
        onResetData={handleResetData}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main className="flex-1 flex flex-col min-h-0 bg-[#08101f] overflow-hidden">
          {activeTab === 'overview' && (
            <div className="flex flex-col flex-1 min-h-0 max-w-[1600px] w-full mx-auto">
              {/* Fixed Top 6 KPI Cards — never scrolls, solid opaque background */}
              <div className="shrink-0 bg-[#08101f] px-3.5 sm:px-4 pt-3.5 sm:pt-4 pb-3.5 z-20">
                <KpiCards
                  counts={counts}
                  activeFilter={statusFilter}
                  onFilterChange={setStatusFilter}
                />
              </div>

              {/* Scrollable Dashboard Content below KPI Cards */}
              <div className="flex-1 overflow-y-auto px-3.5 sm:px-4 pb-4 space-y-3.5">
                {/* Middle Section: 3D Animation Scene (Left) + Status Donut & Live Feed (Right) */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-stretch">
                  <div className="xl:col-span-8 flex flex-col">
                    <VehicleMovementScene
                      insideFactoryCount={counts.insideFactory}
                      inTransitCount={counts.inTransit}
                      gateInToday={gateInToday}
                      gateOutToday={gateOutToday}
                      onTriggerGateIn={handleTriggerGateIn}
                      onTriggerGateOut={handleTriggerGateOut}
                      onFilterStatus={setStatusFilter}
                    />
                  </div>
                  <div className="xl:col-span-4 flex flex-col gap-3.5">
                    <VehicleStatusChart
                      counts={counts}
                      activeFilter={statusFilter}
                      onFilterChange={setStatusFilter}
                    />
                    <LiveMovementFeed
                      movements={movements}
                      onViewAll={() => setActiveTab('trips-transit')}
                    />
                  </div>
                </div>

                {/* Bottom Section: Live Vehicle Register (Left) + HR Action Panel (Right) */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-stretch">
                  <div className="xl:col-span-8">
                    <LiveVehicleRegister
                      vehicles={vehicles}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                      statusFilter={statusFilter}
                      onStatusFilterChange={setStatusFilter}
                      onSelectVehicle={setSelectedVehicle}
                    />
                  </div>
                  <div className="xl:col-span-4 flex flex-col">
                    <HrActionPanel
                      counts={counts}
                      onFilterStatus={handleFilterFromPanel}
                      onViewAll={() => setActiveTab('vehicle-register')}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'overview' && (
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4">
              {activeTab === 'vehicle-register' && (
                <VehicleRegisterPage
                  vehicles={vehicles}
                  onSelectVehicle={setSelectedVehicle}
                  onOpenNewPass={() => setIsNewPassOpen(true)}
                />
              )}

              {activeTab === 'gate-passes' && (
                <GatePassesPage
                  vehicles={vehicles}
                  onSelectVehicle={setSelectedVehicle}
                  onOpenNewPass={() => setIsNewPassOpen(true)}
                  onChangeStatus={handleChangeStatus}
                />
              )}

              {activeTab === 'trips-transit' && (
                <TripsTransitPage
                  movements={movements}
                  vehicles={vehicles}
                  onChangeStatus={handleChangeStatus}
                />
              )}

              {activeTab === 'reports' && <ReportsPage vehicles={vehicles} counts={counts} />}

              {activeTab === 'settings' && (
                <SettingsPage activeRole={activeRole} onRoleChange={setActiveRole} />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onChangeStatus={handleChangeStatus}
      />
      <NewGatePassModal
        isOpen={isNewPassOpen}
        onClose={() => setIsNewPassOpen(false)}
        onCreatePass={handleCreatePass}
      />
    </div>
  );
}
