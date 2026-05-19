'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { Search, MapPin, ShieldCheck, Landmark, MessageSquare, Compass, ArrowRight } from 'lucide-react';

// Static fallbacks matching database seeder exactly in case backend is offline
const FALLBACK_PROPERTIES = [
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
  }
];

export default function Home() {
  const router = useRouter();
  const [properties, setProperties] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch('http://localhost:5000/api/properties?limit=3');
        const data = await res.json();
        if (data.success && data.properties.length > 0) {
          setProperties(data.properties);
        } else {
          setProperties(FALLBACK_PROPERTIES);
        }
      } catch (err) {
        console.warn('Backend API connection offline, utilizing seed data fallbacks.');
        setProperties(FALLBACK_PROPERTIES);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Cinematic Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Mansion Backdrop" 
            className="w-full h-full object-cover brightness-[0.25]"
          />
          <div className="absolute inset-0  "></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <span className="text-gold-500 font-bold uppercase tracking-[0.25em] text-xs sm:text-sm">
              Plateau State • Nigeria • Scale-Ready
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif font-extrabold tracking-tight text-white leading-tight">
              The Apex of <span className="">Luxury Real Estate</span>
            </h1>
            <p className="text-gray-200 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Discover audited, verified premium residences, gold shortlet apartments, fertile farmlands, and secure commercial spaces in Jos, under absolute administrative protection.
            </p>
          </div>

          {/* Quick Search Panel */}
          <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-4 sm:p-6 shadow-2xl">
            <form action="/properties" className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              
              {/* Search text input */}
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
                <input 
                  type="text" 
                  name="search"
                  placeholder="Rayfield, Bukuru, Lamingo..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-obsidian-950 border border-obsidian-700 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              {/* Category dropdown */}
              <div>
                <select
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-obsidian-950 border border-obsidian-700 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-gold-500 transition-colors"
                >
                  <option value="">All Portfolios</option>
                  <option value="Apartment">Apartment for Rent</option>
                  <option value="Shortlet">Gold Shortlet</option>
                  <option value="Vacation">Vacation Stay</option>
                  <option value="Farmland">Farmland Lease</option>
                  <option value="Land">Land for Sale</option>
                  <option value="House">House for Sale</option>
                </select>
              </div>

              {/* Submit CTA */}
              <button 
                type="submit"
                className="w-full bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider text-xs py-3.5 rounded-lg shadow shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
              >
                <span>Search Properties</span>
                <ArrowRight className="h-4 w-4" />
              </button>

            </form>
          </div>

          {/* Micro Stats */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16 pt-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-extrabold text-gold-500">100%</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-200 font-semibold">Audited Set Listings</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-extrabold text-gold-500">₦2B+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-200 font-semibold">Mediated Transactions</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-extrabold text-gold-500">24/7</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-200 font-semibold">Security Mediation Desk</div>
            </div>
          </div>

        </div>
      </section>

      {/* Plateau State Spotlight Banner */}
      <section className="bg-obsidian-900 border-y border-gold-500/5 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500 to-emerald-800 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative overflow-hidden rounded-2xl border border-obsidian-700 shadow-2xl bg-obsidian-900">
              <img 
                src="https://images.unsplash.com/photo-1599740831114-550a25e2197d?auto=format&fit=crop&w=1200&q=80" 
                alt="Plateau Rocky Landscapes" 
                className="w-full h-[400px] object-cover object-center transition-transform duration-500 group-hover:scale-102"
              />
            </div>
          </div>

          {/* Story telling block */}
          <div className="space-y-6">
            <span className="text-gold-500 font-bold uppercase tracking-wider text-xs px-2.5 py-1 mb-2 rounded bg-gold-500/5 border border-gold-500/20">
              Initial Geographic Anchor
            </span>
            <h2 className="text-3xl mt-4 sm:text-4xl font-serif font-extrabold tracking-tight text-foreground">
              Jos: The Highlands of Plateau State
            </h2>
            <p className="text-gray-400 leading-relaxed font-light">
              Blessed with Nigeria's most temperate microclimate, breathtaking rock formations, and sweeping agricultural valleys, Jos has emerged as an exclusive residential, agricultural, and tourism hotspot. 
            </p>
            <p className="text-gray-400 leading-relaxed font-light">
              From the luxurious, secure estates of <b>Rayfield</b>, to the bustling development of <b>Bukuru</b> and the sweeping commercial potentials of <b>Lamingo</b>, House of Set is the proud gatekeeper to this rich, developing highland region.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-3 bg-black/5 border border-white/10 rounded-lg p-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-950/40 border border-emerald-900/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Fertile Highlands</h4>
                  <p className="text-xs text-gray-500">Perfect soil for high-yield farming.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 bg-black/5 border border-white/10 rounded-lg p-3">
                <div className="h-9 w-9 rounded-lg   flex items-center justify-center text-gold-500 flex-shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Rayfield Elite Status</h4>
                  <p className="text-xs text-gray-500">Top-tier secure residential living.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Grid Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div className="space-y-3">
            <h2 className="text-3xl font-serif font-extrabold tracking-tight text-foreground">
              Featured Set Listings
            </h2>
            <p className="text-gray-500 max-w-lg text-sm font-light leading-relaxed">
              Curated audit portfolios in Plateau State. Exquisitely designed structures, certified farmlands, and secure plots ready for transaction.
            </p>
          </div>
          <div
            onClick={() => router.push('/properties')}
            className="flex items-center space-x-1 text-sm font-semibold text-gold-500 hover:text-gold-400 mt-4 sm:mt-0 group cursor-pointer"
          >
            <span>Browse Portfolios</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Listings Display Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="glass-panel h-[400px] rounded-xl animate-pulse shimmer"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 3).map((property: any) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Direct Administrative Mediation Section */}
      <section className="bg-obsidian-900 border-t border-gold-500/5 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <span className="text-gold-500 font-bold uppercase tracking-widest text-xs">
              Zero Direct Landlord Communication
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-foreground">
              House of Set Centralized Mediation
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
              We stand as the secure buffer protecting your assets, security, and capital. All correspondence, invoicing, and service tasks route strictly through the House of Set Administration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold">1</div>
              <h3 className="text-base font-bold text-foreground uppercase tracking-wider">Audited Listings</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Every property page, block of land, or agricultural tract is audited internally and documents verified before publication. Zero scam risk.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold">2</div>
              <h3 className="text-base font-bold text-foreground uppercase tracking-wider">Audited Financials</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Rent, buying agreements, and shortlet reservations occur over encrypted platform rails. Funds are held secure and disbursed safely.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold">3</div>
              <h3 className="text-base font-bold text-foreground uppercase tracking-wider">24/7 Messaging Shield</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Chat securely with administrative desk managers. Issues, maintenance requests, and transactional updates are resolved inside our secure system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="glass-panel border-gold-500/20 rounded-2xl p-12 text-center space-y-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-gold-500 opacity-5 blur-3xl"></div>

          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl font-serif font-extrabold tracking-tight text-foreground">
              Secure Your Portion of the Highlands Today
            </h2>
            <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed font-light">
              Become a verified House of Set partner. Rent exquisite apartments, secure fertile agricultural lands, or purchase premium estates in Rayfield Jos.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <div
              onClick={() => router.push('/register')}
              className="w-full sm:w-auto bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider text-xs px-8 py-3.5 rounded shadow shadow-gold-500/25 hover:shadow-gold-500/40 hover:scale-[1.03] transition-all cursor-pointer"
            >
              Register Account
            </div>
            <div
              onClick={() => router.push('/properties')}
              className="w-full sm:w-auto border border-obsidian-700 bg-white text-gray-500 hover:text-gold-500 hover:border-gold-500 transition-all font-bold uppercase tracking-wider text-xs px-8 py-3.5 rounded cursor-pointer"
            >
              Explore Listings
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
