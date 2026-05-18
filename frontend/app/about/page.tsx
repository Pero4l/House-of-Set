'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Compass, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Cinematic Banner */}
      <section className="relative py-24 px-4 text-center overflow-hidden bg-obsidian-900 border-b border-gold-500/5">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full gold-gradient-bg blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-gold-500 font-bold uppercase tracking-[0.25em] text-xs">
            Our Vision & Core Mandate
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
            The House of Set Standard
          </h1>
          <p className="text-gray-500 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Eliminating transaction risks and matching exceptional diaspora capital with premium properties in Nigeria. Secure, audited, luxury real estate mediation.
          </p>
        </div>
      </section>

      {/* Narrative grid */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 space-y-24">
        
        {/* Row 1: The Anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-white tracking-tight">
              Plateau State: The Ideal Foundation
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Plateau State, particularly its capital Jos, represents one of Nigeria\'s most overlooked real estate gems. With its unique mountain microclimate, rich agricultural volcanic soil, and growing administrative significance, the region is highly sought after by returnees, farmers, and premium vacationers.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              **House of Set** was founded to serve as the elite gateway into this highland ecosystem. By establishing a rigorous physical audit layer and centralized transaction desks, we completely shield our clients from document forgery, land disputes, and contractor fraud.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 shadow-2xl h-80 bg-obsidian-900">
            <img 
              src="https://images.unsplash.com/photo-1599740831114-550a25e2197d?auto=format&fit=crop&w=800&q=80" 
              alt="Highlands rocks Jos" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Row 2: Pillars */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-white tracking-tight">
              Our Operational Pillars
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed">
              Every listing published on House of Set undergoes rigorous checks to maintain the absolute highest premium security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded bg-gold-500/5 border border-gold-500/25 flex items-center justify-center text-gold-500">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">100% Vetted Listings</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                We physically audit every single property, verify the titles at the state lands registry, and cross-check owners before listing.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded bg-gold-500/5 border border-gold-500/25 flex items-center justify-center text-gold-500">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Centralized Mediation</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                Users interact exclusively with our administrative desk. Zero landlord disputes, zero tenant friction, complete security.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded bg-gold-500/5 border border-gold-500/25 flex items-center justify-center text-gold-500">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Luxury Aesthetic</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                We focus strictly on high-end apartments, premium shortlets, fertile industrial farmlands, and elite residential land plots.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-xl space-y-4">
              <div className="h-10 w-10 rounded bg-gold-500/5 border border-gold-500/25 flex items-center justify-center text-gold-500">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Scale-Ready Scope</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                While initially focused on Plateau State, our modular REST APIs and verified brokerage models are engineered to scale country-wide.
              </p>
            </div>
          </div>
        </div>

      </section>

      <Footer />
    </div>
  );
}
