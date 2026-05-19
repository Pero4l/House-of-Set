'use client';

import { useState, useEffect } from 'react';
import { CreditCard, Check, X, ShieldCheck, Clock, ArrowUpRight, HelpCircle, Loader2 } from 'lucide-react';

const FALLBACK_TRANSACTIONS = [
  {
    id: 'tx-1',
    type: 'ShortletBooking',
    status: 'Approved',
    startDate: '2026-06-10',
    endDate: '2026-06-15',
    totalAmount: 375000.00,
    notes: 'Holiday staycation for family.',
    createdAt: '2026-05-18T12:00:00.000Z',
    user: {
      name: 'Jane Client',
      email: 'client@houseofset.com',
      phoneNumber: '+234 803 123 4567'
    },
    property: {
      id: 'bukuru-shortlet',
      title: 'Gold Premium 3-Bedroom Shortlet Apartment',
      location: 'Bukuru, Jos',
      price: 75000.00,
      category: 'Shortlet',
      status: 'Available'
    }
  },
  {
    id: 'tx-2',
    type: 'Rent',
    status: 'Pending',
    startDate: null,
    endDate: null,
    totalAmount: 1500000.00,
    notes: 'Request for yearly agricultural crop cycle.',
    createdAt: '2026-05-18T10:30:00.000Z',
    user: {
      name: 'Ezekiel Farmer',
      email: 'ezekiel@farm.com',
      phoneNumber: '+234 809 987 6543'
    },
    property: {
      id: 'lamingo-farmland',
      title: '15-Hectare Fertile Farmland for Lease',
      location: 'Lamingo, Jos',
      price: 1500000.00,
      category: 'Farmland',
      status: 'Available'
    }
  },
  {
    id: 'tx-3',
    type: 'Purchase',
    status: 'Approved',
    startDate: null,
    endDate: null,
    totalAmount: 185000000.00,
    notes: 'Outright purchasing timelines ready.',
    createdAt: '2026-05-17T15:20:00.000Z',
    user: {
      name: 'Alhaji Bukar',
      email: 'bukar@nigeria.com',
      phoneNumber: '+234 812 345 6789'
    },
    property: {
      id: 'rayfield-mansion',
      title: 'Luxurious 5-Bedroom Mansion with Pool',
      location: 'Rayfield, Jos',
      price: 185000000.00,
      category: 'House',
      status: 'Sold'
    }
  }
];

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:5000/api/transactions', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok && data.length > 0) {
        setTransactions(data);
      } else {
        setTransactions(FALLBACK_TRANSACTIONS);
      }
    } catch (err) {
      console.warn('Backend API connection offline, utilizing administrative transaction fallbacks.');
      setTransactions(FALLBACK_TRANSACTIONS);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    setActionLoadingId(id);
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`http://localhost:5000/api/transactions/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (res.ok) {
        fetchTransactions();
      } else {
        const data = await res.json();
        alert(data.message || 'Status update failed.');
      }
    } catch (err) {
      console.warn('Backend API connection offline. Performing simulated local status cascade...');
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status } : t))
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="bg-emerald-950/40 border border-emerald-900/40 text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Approved Set
          </span>
        );
      case 'Pending':
        return (
          <span className="bg-gold-500/5 border border-gold-500/30 text-gold-500 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm shadow-gold-500/5">
            Audit Pending
          </span>
        );
      case 'Rejected':
        return (
          <span className="bg-red-950/40 border border-red-900/30 text-red-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Rejected
          </span>
        );
      default:
        return (
          <span className="bg-gray-900 border border-gray-800 text-gray-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Cancelled
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Title brief */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-gold-700 uppercase tracking-wider">Transaction Auditing</h1>
        <p className="text-sm text-gray-500 font-light">
          Audit pending rental bookings, purchase inquiries, and farmland leases. Toggle approvals to cascade listing updates.
        </p>
      </div>

      {/* Grid List table panel */}
      <div className="glass-panel rounded-xl overflow-hidden shadow-2xl border border-gold-500/5 hover:border-gold-500/10 transition-all">
        {loading ? (
          <div className="p-8 text-center">
            <div className="h-6 w-6 rounded-full border-2 border-gold-500 border-t-transparent animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-obsidian-900 border-b border-gray-900/60 text-gold-500 uppercase font-bold tracking-wider">
                  <th className="p-4">Client Member</th>
                  <th className="p-4">Target Property</th>
                  <th className="p-4">Mediate Type</th>
                  <th className="p-4">Escrow Value</th>
                  <th className="p-4">Audit Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-950">
                {transactions.map((tx) => {
                  const formattedTotal = new Intl.NumberFormat('en-NG', {
                    style: 'currency',
                    currency: 'NGN',
                    maximumFractionDigits: 0
                  }).format(tx.totalAmount);

                  return (
                    <tr key={tx.id} className="hover:bg-obsidian-900/30 transition-colors">
                      
                      {/* User Client info */}
                      <td className="p-4">
                        <div>
                          <div className="font-bold text-white">{tx.user.name}</div>
                          <div className="text-[10px] text-gray-500">{tx.user.phoneNumber}</div>
                        </div>
                      </td>

                      {/* Target Property */}
                      <td className="p-4 max-w-[260px]">
                        <div className="truncate font-semibold text-gray-300" title={tx.property.title}>
                          {tx.property.title}
                        </div>
                        {tx.startDate && (
                          <div className="text-[9px] text-gray-500">
                            Stay: {tx.startDate} to {tx.endDate}
                          </div>
                        )}
                      </td>

                      {/* Type */}
                      <td className="p-4">
                        <span className="bg-obsidian-900 text-gold-500/80 px-2 py-0.5 rounded font-semibold uppercase text-[9px] border border-gold-500/10">
                          {tx.type}
                        </span>
                      </td>

                      {/* Pricing total */}
                      <td className="p-4 font-bold text-white">{formattedTotal}</td>

                      {/* Status */}
                      <td className="p-4">{getStatusBadge(tx.status)}</td>

                      {/* Actions */}
                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center space-x-2">
                          
                          {actionLoadingId === tx.id ? (
                            <Loader2 className="h-4 w-4 animate-spin text-gold-500" />
                          ) : tx.status === 'Pending' ? (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(tx.id, 'Approved')}
                                className="text-emerald-400 hover:text-white p-1.5 rounded bg-emerald-950/20 border border-emerald-900/20 hover:bg-emerald-500 transition-all cursor-pointer"
                                title="Approve Set"
                              >
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </button>
                              
                              <button
                                onClick={() => handleUpdateStatus(tx.id, 'Rejected')}
                                className="text-red-400 hover:text-white p-1.5 rounded bg-red-950/20 border border-red-900/20 hover:bg-red-500 transition-all cursor-pointer"
                                title="Reject Request"
                              >
                                <X className="h-3.5 w-3.5 stroke-[3]" />
                              </button>
                            </>
                          ) : (
                            <span className="text-[10px] text-gray-655 italic">Audited</span>
                          )}

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
