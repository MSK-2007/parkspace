import React, { useState } from 'react';
import Modal from '../components/common/Modal';
import { useParking } from '../context/ParkingContext';
import { useToast } from '../context/ToastContext';
import {
  History,
  Search,
  Filter,
  Download,
  Receipt,
  Printer,
  CheckCircle2,
  Clock,
  Car,
  QrCode,
  ShieldCheck,
  Zap,
  User,
  ArrowUpDown,
  Calendar
} from 'lucide-react';

const ParkingHistory = () => {
  const { history } = useParking();
  const { addToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'Active' | 'Completed'
  const [dateFilter, setDateFilter] = useState('all'); // 'all' | 'today' | 'yesterday' | 'older'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'amount-high' | 'amount-low' | 'duration'
  const [selectedTicketForInvoice, setSelectedTicketForInvoice] = useState(null);

  // Filter & Sort Logic
  const filteredHistory = history
    .filter((item) => {
      // Status Filter
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;

      // Date Filter
      if (dateFilter !== 'all') {
        const itemDate = item.entryTime?.split(' ')[0] || '';
        const todayStr = '2026-11-28';
        const yesterdayStr = '2026-11-27';

        if (dateFilter === 'today' && itemDate !== todayStr) return false;
        if (dateFilter === 'yesterday' && itemDate !== yesterdayStr) return false;
        if (dateFilter === 'older' && (itemDate === todayStr || itemDate === yesterdayStr)) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = item.id.toLowerCase().includes(q);
        const matchPlate = (item.vehicleNumber || item.vehiclePlate || '').toLowerCase().includes(q);
        const matchSlot = item.slotId.toLowerCase().includes(q);
        const matchOwner = (item.ownerName || item.driverName || '').toLowerCase().includes(q);
        return matchId || matchPlate || matchSlot || matchOwner;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.entryTime || 0) - new Date(a.entryTime || 0);
      }
      if (sortBy === 'oldest') {
        return new Date(a.entryTime || 0) - new Date(b.entryTime || 0);
      }
      if (sortBy === 'amount-high') {
        return (b.totalAmount || 0) - (a.totalAmount || 0);
      }
      if (sortBy === 'amount-low') {
        return (a.totalAmount || 0) - (b.totalAmount || 0);
      }
      if (sortBy === 'duration') {
        return (b.duration || '').localeCompare(a.duration || '');
      }
      return 0;
    });

  const totalSpent = history.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
  const activeCount = history.filter((h) => h.status === 'Active').length;

  // CSV Export Functionality
  const exportToCSV = () => {
    if (filteredHistory.length === 0) {
      addToast('No records available to export.', 'warning');
      return;
    }

    const headers = [
      'Ticket Number',
      'Parking Slot ID',
      'Vehicle Registration Number',
      'Owner Name',
      'Vehicle Type',
      'Entry Timestamp',
      'Exit Timestamp',
      'Parking Duration',
      'Total Amount (INR)',
      'Status',
      'Payment Status'
    ];

    const rows = filteredHistory.map((item) => [
      `"${item.id}"`,
      `"${item.slotId}"`,
      `"${item.vehicleNumber || item.vehiclePlate || 'N/A'}"`,
      `"${item.ownerName || item.driverName || 'Driver'}"`,
      `"${item.vehicleType || 'Car'}"`,
      `"${item.entryTime || ''}"`,
      `"${item.exitTime || 'Active'}"`,
      `"${item.duration || 'N/A'}"`,
      `"${item.totalAmount || 0}"`,
      `"${item.status || ''}"`,
      `"${item.paymentStatus || 'Paid'}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `ParkSphere_Parking_History_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast(`Exported ${filteredHistory.length} parking records to CSV!`, 'success');
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-emerald-400" />
            <span>Parking Sessions & Ticket Archive</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Complete audit trail with multi-criteria search, date filters, sorting, and CSV export.
          </p>
        </div>

        {/* Action Controls & Export */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={exportToCSV}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-1.5 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export to CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Billed Volume</span>
          <span className="text-lg font-mono font-extrabold text-emerald-400">₹{totalSpent}</span>
        </div>
        <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Sessions</span>
          <span className="text-lg font-mono font-extrabold text-white">{history.length}</span>
        </div>
        <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Active In Facility</span>
          <span className="text-lg font-mono font-extrabold text-emerald-400">{activeCount} Vehicles</span>
        </div>
        <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Filtered Matches</span>
          <span className="text-lg font-mono font-extrabold text-white">{filteredHistory.length} Records</span>
        </div>
      </div>

      {/* SEARCH, DATE FILTERS & SORTING TOOLBAR */}
      <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 shadow-card-dark">
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search license plate, owner, slot..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Date Filter & Status Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto text-xs">
          {/* Status Pills */}
          <div className="flex items-center bg-navy-950 p-1 rounded-lg border border-slate-800">
            {['all', 'Active', 'Completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  statusFilter === tab
                    ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All' : tab}
              </button>
            ))}
          </div>

          {/* Date Filter Dropdown */}
          <div className="flex items-center gap-1 bg-navy-950 px-2 py-1 rounded-lg border border-slate-800 text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none"
            >
              <option value="all" className="bg-navy-900">All Dates</option>
              <option value="today" className="bg-navy-900">Today (2026-11-28)</option>
              <option value="yesterday" className="bg-navy-900">Yesterday (2026-11-27)</option>
              <option value="older" className="bg-navy-900">Older Records</option>
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-1 bg-navy-950 px-2 py-1 rounded-lg border border-slate-800 text-slate-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none"
            >
              <option value="newest" className="bg-navy-900">Sort: Newest First</option>
              <option value="oldest" className="bg-navy-900">Sort: Oldest First</option>
              <option value="amount-high" className="bg-navy-900">Amount: High to Low</option>
              <option value="amount-low" className="bg-navy-900">Amount: Low to High</option>
              <option value="duration" className="bg-navy-900">Sort: Longest Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-card-dark">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-850 text-slate-400 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Ticket #</th>
                <th className="px-5 py-3.5">Vehicle Reg. No.</th>
                <th className="px-5 py-3.5">Owner Name</th>
                <th className="px-5 py-3.5">Slot ID</th>
                <th className="px-5 py-3.5">Entry Time</th>
                <th className="px-5 py-3.5">Exit Time</th>
                <th className="px-5 py-3.5">Duration</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan="10" className="px-5 py-8 text-center text-slate-500 font-sans">
                    No parking sessions found matching your search or date filter.
                  </td>
                </tr>
              ) : (
                filteredHistory.map((item) => {
                  const vehicleNum = item.vehicleNumber || item.vehiclePlate || 'N/A';
                  const owner = item.ownerName || item.driverName || 'Driver';

                  return (
                    <tr key={item.id} className="hover:bg-navy-850/50 transition-colors">
                      <td className="px-5 py-3.5 font-bold text-emerald-400">
                        {item.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-mono font-bold text-white text-sm">
                          {vehicleNum}
                        </div>
                        <div className="text-[10px] text-slate-500 font-sans">{item.vehicleType || 'Car'}</div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-200 font-medium font-sans">
                        {owner}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-extrabold text-emerald-400 text-sm">
                          Slot {item.slotId}
                        </span>
                        <span className="text-[10px] text-slate-500 block font-sans">{item.zone || item.floor}</span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-300 text-[11px]">
                        {item.entryTime}
                      </td>
                      <td className="px-5 py-3.5 text-slate-300 text-[11px]">
                        {item.exitTime || (item.status === 'Active' ? <span className="text-emerald-400 font-bold">In Progress</span> : 'Completed')}
                      </td>
                      <td className="px-5 py-3.5 text-emerald-300 font-bold">
                        {item.duration}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-white text-sm">
                        ₹{item.totalAmount}
                      </td>
                      <td className="px-5 py-3.5 font-sans">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            item.status === 'Active'
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 animate-pulse'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {item.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
                          {item.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right font-sans">
                        <button
                          onClick={() => setSelectedTicketForInvoice(item)}
                          className="p-1.5 rounded-lg bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                          title="View Tax Invoice"
                        >
                          <Receipt className="w-4 h-4 text-emerald-400" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tax Invoice Modal */}
      {selectedTicketForInvoice && (
        <Modal
          isOpen={!!selectedTicketForInvoice}
          onClose={() => setSelectedTicketForInvoice(null)}
          title="Tax Invoice & Parking Receipt"
          subtitle={`ParkSphere Smart Mobility Hub • Reference: ${selectedTicketForInvoice.id}`}
        >
          <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-4 font-sans">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h4 className="text-base font-extrabold text-white">ParkSphere IoT Gateway</h4>
                <p className="text-[11px] text-slate-400">GSTIN: 29AABCU9603R1ZX</p>
                <p className="text-[10px] text-emerald-400 font-mono mt-0.5">
                  ANPR FASTAG COMPLIANT
                </p>
              </div>
              <div className="w-14 h-14 bg-white p-1 rounded-lg flex items-center justify-center">
                <QrCode className="w-full h-full text-navy-950" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">TICKET NUMBER</span>
                <span className="font-mono font-bold text-white">{selectedTicketForInvoice.id}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ALLOCATED SLOT</span>
                <span className="font-mono font-bold text-emerald-400">
                  Slot {selectedTicketForInvoice.slotId} ({selectedTicketForInvoice.zone || selectedTicketForInvoice.floor})
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">VEHICLE REGISTRATION</span>
                <span className="font-mono font-bold text-white">
                  {selectedTicketForInvoice.vehicleNumber || selectedTicketForInvoice.vehiclePlate}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">OWNER NAME</span>
                <span className="font-medium text-slate-200">
                  {selectedTicketForInvoice.ownerName || selectedTicketForInvoice.driverName || 'Driver'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ENTRY TIMESTAMP</span>
                <span className="font-mono text-slate-300">{selectedTicketForInvoice.entryTime}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">PARKING DURATION</span>
                <span className="font-mono text-emerald-400 font-bold">{selectedTicketForInvoice.duration}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Parking Bay Charges</span>
                <span className="font-mono">₹{selectedTicketForInvoice.totalAmount}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Central GST (9%) & SGST (9%)</span>
                <span className="font-mono text-emerald-400">Included</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline font-bold">
                <span className="text-white uppercase">Net Amount Paid</span>
                <span className="text-lg font-mono text-emerald-400">
                  ₹{selectedTicketForInvoice.totalAmount}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handlePrintReceipt}
                className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-navy-800 hover:bg-navy-750 border border-slate-700 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5 text-emerald-400" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTicketForInvoice(null)}
                className="px-4 py-2 text-xs font-semibold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ParkingHistory;
