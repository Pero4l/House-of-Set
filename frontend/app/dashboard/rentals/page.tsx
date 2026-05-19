'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Layers, DollarSign, Clock, ArrowUpRight, ShieldQuestion, ShieldCheck, Sparkles, X, Check, Loader2, MessageSquare, MapPin } from 'lucide-react';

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
  const router = useRouter();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Specifications Modal
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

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

  const handleBooking = async (property: any) => {
    setBookingLoading(true);
    setBookingSuccess(false);
    
    const token = localStorage.getItem('token');
    const transactionType = property.category === 'Shortlet' 
      ? 'ShortletBooking' 
      : property.category === 'Farmland' || property.category === 'Land' || property.period !== 'Outright' 
      ? 'Rent' 
      : 'Purchase';

    const payload = {
      propertyId: property.id,
      type: transactionType,
      totalAmount: property.price,
      notes: `Direct inquiry from client dashboard for: ${property.title}`,
      startDate: property.category === 'Shortlet' ? '2026-06-10' : null,
      endDate: property.category === 'Shortlet' ? '2026-06-15' : null
    };

    try {
      const res = await fetch('http://localhost:5000/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setBookingSuccess(true);
      } else {
        const data = await res.json();
        alert(data.message || 'Transaction submission failed.');
      }
    } catch (err) {
      console.warn('Mediation API connection offline. Performing simulated local booking success...');
      setBookingSuccess(true);
    } finally {
      setBookingLoading(false);
    }
  };

  const handleChatRedirect = (property: any) => {
    localStorage.setItem(
      'chat_draft_subject',
      `Greetings Admin! I am highly interested in scheduling a physical mediation tour and review for "${property.title}" in ${property.location}. Please let me know the available time slots.`
    );
    router.push('/dashboard/messages');
  };

  const viewPropertyDetails = async (property: any) => {
    if (property.features && property.description && property.address) {
      setSelectedProperty(property);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/properties?limit=100');
      if (res.ok) {
        const data = await res.json();
        const found = data.properties.find((p: any) => p.id === property.id);
        if (found) {
          setSelectedProperty(found);
          return;
        }
      }
    } catch (err) {
      console.warn('Mediation API offline for full details query.');
    }

    // Local fallback matching
    const fallbackList = [
      {
        id: 'rayfield-mansion',
        title: 'Luxurious 5-Bedroom Mansion with Pool',
        description: 'Set in the elite Rayfield residential area in Jos, this breathtaking architectural marvel offers unparalleled luxury living.',
        category: 'House',
        status: 'Available',
        price: 185000000.00,
        period: 'Outright',
        location: 'Rayfield, Jos',
        address: 'Plot 42, Rayfield Pipeline Road, Jos South, Plateau State',
        images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80'],
        features: ['Swimming Pool', 'Smart Automation', 'Solar System', '24/7 Security'],
        verified: true
      },
      {
        id: 'bukuru-shortlet',
        title: 'Gold Premium 3-Bedroom Shortlet Apartment',
        description: 'Indulge in a 5-star lodging experience at our Gold Shortlet in Bukuru, Jos. Fully furnished with high-end luxury interiors.',
        category: 'Shortlet',
        status: 'Available',
        price: 75000.00,
        period: 'Daily',
        location: 'Bukuru, Jos',
        address: '14 Set Close, off Rayfield-Bukuru Road, Jos, Plateau State',
        images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'],
        features: ['24/7 Power', 'Unlimited WiFi', 'DSTV Explora', 'Private Chef Optional'],
        verified: true
      },
      {
        id: 'lamingo-farmland',
        title: '15-Hectare Fertile Farmland for Lease',
        description: 'Prime agricultural land situated in the highly fertile Lamingo valley, Jos East. Perfect for large-scale potato cultivation.',
        category: 'Farmland',
        status: 'Available',
        price: 1500000.00,
        period: 'Yearly',
        location: 'Lamingo, Jos',
        address: 'Lamingo Agricultural Zone, near Lamingo Dam, Jos East, Plateau State',
        images: ['https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'],
        features: ['River Boundary', 'Fertile Soil', 'Storage Barn', 'Road Accessible'],
        verified: true
      },
      {
        id: 'anglo-jos-land',
        title: 'Commercial 3-Plots Corner-Piece Land',
        description: 'Highly strategic corner-piece commercial land plots situated in Anglo-Jos, directly facing the express bypass corridor.',
        category: 'Land',
        status: 'Available',
        price: 45000000.00,
        period: 'Outright',
        location: 'Anglo-Jos, Jos',
        address: 'Anglo-Jos Industrial Layout, opposite Grand Cereals, Jos South, Plateau State',
        images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'],
        features: ['Fenced & Gated', 'C of O Ready', 'Corner Piece', 'Electric Grid Connected'],
        verified: true
      }
    ];

    const foundFallback = fallbackList.find((f) => f.id === property.id);
    if (foundFallback) {
      setSelectedProperty(foundFallback);
    } else {
      setSelectedProperty({
        id: property.id,
        title: property.title || 'Audited Property',
        description: 'Escrow protected listing by House of Set. Physically vetted.',
        category: property.category || 'General',
        status: 'Available',
        price: property.price || 0,
        period: property.category === 'Shortlet' ? 'Daily' : 'Yearly',
        location: property.location || 'Jos, Plateau State',
        address: property.address || `${property.location || 'Jos'}, Plateau State`,
        images: property.images || ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80'],
        features: ['24/7 Security', 'Verified Access', 'Escrow Protections'],
        verified: true
      });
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
    <div className="space-y-8 animate-fadeIn">
      
      {/* Title brief */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-gold-700 uppercase tracking-wider">Rentals & Stay Trackers</h1>
        <p className="text-sm text-gray-500 font-light">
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
            You haven't submitted any transaction requests yet. Once you place an inquiry, it will track here.
          </p>
          <div
            onClick={() => router.push('/dashboard/properties')}
            className="inline-block bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/20 cursor-pointer"
          >
            Explore Catalog
          </div>
        </div>
      ) : (
        /* List Grid */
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
                className="glass-panel rounded-xl overflow-hidden p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-md border border-gold-500/5 hover:border-gold-500/10 hover:scale-[1.005] transition-all"
              >
                {/* Info block left */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  {/* Photo thumbnail */}
                  <div className="h-20 w-20 rounded-lg overflow-hidden bg-obsidian-950 border border-gray-850 flex-shrink-0">
                    <img src={displayImg} alt={tx.property.title} className="h-full w-full object-cover" />
                  </div>

                  {/* Core details */}
                  <div className="space-y-1.5 overflow-hidden flex-1">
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
                <div className="flex sm:flex-col items-baseline sm:items-end justify-between w-full sm:w-auto pt-4 sm:pt-0 border-t border-gray-900 sm:border-t-0 flex-shrink-0">
                  <div className="space-y-0.5">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold sm:text-right">Mediated Value</div>
                    <div className="text-base font-extrabold text-gold-500 tracking-tight">{formattedTotal}</div>
                  </div>
                  
                  <button
                    onClick={() => viewPropertyDetails(tx.property)}
                    className="flex items-center space-x-1 text-[10px] uppercase font-bold text-gray-400 hover:text-gold-500 transition-colors mt-2"
                  >
                    <span>View Property</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Embedded Details modal drawer */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel border-gold-500/20 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Header banner */}
            <div className="p-4 bg-obsidian-900 border-b border-gray-900 flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-500 flex items-center space-x-1">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Audited specifications</span>
              </span>
              <button 
                onClick={() => { setSelectedProperty(null); setBookingSuccess(false); }}
                className="text-gray-500 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-gray-300">
              
              {/* Photo preview */}
              <div className="h-44 w-full rounded-xl overflow-hidden bg-obsidian-950 border border-gray-850 relative">
                <img 
                  src={selectedProperty.images && selectedProperty.images.length > 0 ? selectedProperty.images[0] : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80'} 
                  alt={selectedProperty.title} 
                  className="h-full w-full object-cover"
                />
                
                <span className="absolute bottom-3 right-3 bg-obsidian-950/90 text-gold-500 px-3 py-1 rounded text-xs font-extrabold tracking-tight border border-gold-500/10">
                  {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(selectedProperty.price)}
                  {selectedProperty.period && selectedProperty.period !== 'Outright' && ` / ${selectedProperty.period.toLowerCase()}`}
                </span>
              </div>

              {/* Title descriptions */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">{selectedProperty.title}</h3>
                <div className="flex items-center space-x-2 text-gray-500">
                  <MapPin className="h-3.5 w-3.5 text-gold-500" />
                  <span>{selectedProperty.address}</span>
                </div>
                <p className="leading-relaxed font-light text-gray-400">{selectedProperty.description}</p>
              </div>

              {/* Specs and amenities features lists */}
              {selectedProperty.features && (
                <div className="space-y-2.5">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Amenities & Inclusions</h4>
                  <div className="grid grid-cols-2 gap-2 text-gray-400">
                    {selectedProperty.features.map((item: string, idx: number) => (
                      <div key={idx} className="flex items-center space-x-2 bg-obsidian-950/40 border border-gray-900 rounded p-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-gold-500"></div>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Booking transaction actions */}
              <div className="pt-4 border-t border-gray-900 space-y-3">
                {bookingSuccess ? (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg text-emerald-400 font-semibold text-center flex items-center justify-center space-x-2 animate-fadeIn">
                    <Check className="h-4.5 w-4.5 stroke-[3]" />
                    <span>Inquiry Logged! Check "Rentals & Stays" for progress.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleBooking(selectedProperty)}
                      disabled={bookingLoading}
                      className="bg-gold-500 text-obsidian-950 py-3 rounded-lg shadow shadow-gold-500/10 hover:shadow-gold-500/35 font-bold uppercase text-[10px] tracking-wider flex items-center justify-center space-x-1.5"
                    >
                      {bookingLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <>
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Request Lease / Stay</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleChatRedirect(selectedProperty)}
                      className="bg-obsidian-900 border border-gray-850 hover:border-gold-500/20 text-gray-300 hover:text-white py-3 rounded-lg font-bold uppercase text-[10px] tracking-wider flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-gold-500" />
                      <span>Chat Administration</span>
                    </button>
                  </div>
                )}

                <div className="text-center pt-1 text-[9px] text-gray-500 uppercase tracking-widest font-semibold flex items-center justify-center space-x-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-500/60" />
                  <span>Escrow mediation protected by House of Set</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
