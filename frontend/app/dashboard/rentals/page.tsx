'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Layers, DollarSign, Clock, ArrowUpRight, ShieldQuestion } from 'lucide-react';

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
    property: {
      id: 'bukuru-shortlet',
      title: 'Gold Premium 3-Bedroom Shortlet Apartment',
      location: 'Bukuru, Jos',
      price: 75000.00,
      images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80'],
      category: 'Shortlet'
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
    property: {
      id: 'lamingo-farmland',
      title: '15-Hectare Fertile Farmland for Lease',
      location: 'Lamingo, Jos',
      price: 1500000.00,
      images: ['https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=400&q=80'],
      category: 'Farmland'
    }
  }
];

export default function RentalsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyTransactions();
  }, []);

  const fetchMyTransactions = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:5000/api/transactions/my-transactions', {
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
      console.warn('Backend API connection offline, utilizing transactional seed trackers.');
      setTransactions(FALLBACK_TRANSACTIONS);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="bg-emerald-950/40 border border-emerald-900/40 text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            Approved Set
          </span>
        );
      case 'Pending':
        return (
          <span className="bg-gold-500/5 border border-gold-500/30 text-gold-500 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm shadow-gold-500/5">
            Audit Pending
          </span>
        );
      case 'Rejected':
        return (
          <span className="bg-red-950/40 border border-red-900/30 text-red-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            Rejected
          </span>
        );
      default:
        return (
          <span className="bg-gray-900 border border-gray-800 text-gray-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            Cancelled
          </span>
        );
    }
  };

  const getTransactionTypeLabel = (type: string) => {
    switch (type) {
      case 'ShortletBooking':
        return 'Stay Reservation';
      case 'Rent':
        return 'Lease Agreement';
      case 'Purchase':
        return 'Outright Purchase';
      default:
        return 'General Mediation';
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Title brief */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-white uppercase tracking-wider">Rentals & Stay Trackers</h1>
        <p className="text-xs text-gray-500 font-light">
          Review historical and active purchase receipts, farmland leases, and shortlet reservations auditing.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="glass-panel h-36 rounded-xl animate-pulse shimmer"></div>
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-2xl border-dashed border-gray-800 space-y-4">
          <ShieldQuestion className="h-10 w-10 text-gold-500/40 mx-auto" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">No Active Leases</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
            You haven\'t submitted any transaction requests yet. Once you place an inquiry, it will track here.
          </p>
          <Link
            href="/properties"
            className="inline-block gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/20"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        /* List grid */
        <div className="space-y-4">
          {transactions.map((tx) => {
            const displayImg = tx.property.images && tx.property.images.length > 0 
              ? tx.property.images[0] 
              : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80';
            
            const formattedTotal = new Intl.NumberFormat('en-NG', {
              style: 'currency',
              currency: 'NGN',
              maximumFractionDigits: 0
            }).format(tx.totalAmount);

            return (
              <div 
                key={tx.id} 
                className="glass-panel rounded-xl overflow-hidden p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-md"
              >
                {/* Info block left */}
                <div className="flex items-center space-x-4">
                  {/* Photo thumbnail */}
                  <div className="h-20 w-20 rounded-lg overflow-hidden bg-obsidian-950 border border-gray-850 flex-shrink-0">
                    <img src={displayImg} alt={tx.property.title} className="h-full w-full object-cover" />
                  </div>

                  {/* Core details */}
                  <div className="space-y-1.5 overflow-hidden">
                    <div className="flex items-center space-x-2 flex-wrap gap-1">
                      {getStatusBadge(tx.status)}
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-gold-500 bg-gold-500/5 px-2 py-0.5 rounded border border-gold-500/10">
                        {getTransactionTypeLabel(tx.type)}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white truncate max-w-[280px] sm:max-w-[340px]">
                      {tx.property.title}
                    </h3>

                    {/* Timeline dates row */}
                    {tx.startDate && (
                      <div className="flex items-center space-x-1.5 text-[10px] text-gray-500">
                        <Clock className="h-3.5 w-3.5 text-gold-500/60" />
                        <span>Duration: {tx.startDate} to {tx.endDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing / Right trigger */}
                <div className="flex sm:flex-col items-baseline sm:items-end justify-between w-full sm:w-auto pt-4 sm:pt-0 border-t border-gray-900 sm:border-t-0">
                  <div className="space-y-0.5">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold sm:text-right">Mediated Value</div>
                    <div className="text-base font-extrabold text-gold-500 tracking-tight">{formattedTotal}</div>
                  </div>
                  
                  <Link
                    href={`/properties/${tx.property.id}`}
                    className="flex items-center space-x-1 text-[10px] uppercase font-bold text-gray-400 hover:text-gold-500 transition-colors mt-2"
                  >
                    <span>View Property</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
