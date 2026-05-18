'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Compass, Clock, Send, Check } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call to administrative inbox
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-obsidian-900 border-b border-gold-500/5 py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-tight">
            Administrative Inquiry Desk
          </h1>
          <p className="text-gray-500 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Have private investment questions or custom property mandates? Message our central administrative panel directly for audited escrow and listing contracts.
          </p>
        </div>
      </section>

      {/* Form split */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left panel contacts */}
          <div className="lg:col-span-1 glass-panel rounded-xl p-8 space-y-8">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500">Office Details</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                Our main brokerage administrative office is fully operational in the diplomatic quarters of Rayfield, Jos.
              </p>
            </div>

            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-3.5">
                <MapPin className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Administrative HQ</h4>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                    14 Set Close, off Rayfield-Bukuru Road, Jos, Plateau State, Nigeria
                  </p>
                </div>
              </li>
              
              <li className="flex items-start space-x-3.5">
                <Phone className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Hotlines</h4>
                  <p className="text-gray-400 text-xs mt-1">+234 803 123 4567</p>
                  <p className="text-gray-400 text-xs">+234 809 987 6543</p>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <Mail className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Direct Emails</h4>
                  <p className="text-gray-400 text-xs mt-1">admin@houseofset.com</p>
                  <p className="text-gray-400 text-xs">brokerage@houseofset.com</p>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <Clock className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Desk Hours</h4>
                  <p className="text-gray-400 text-xs mt-1">Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-400 text-xs">Saturday (Site tours): 9:00 AM - 1:00 PM</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-gray-900 flex items-center space-x-2 text-xs text-gray-500">
              <Compass className="h-4.5 w-4.5 text-gold-500/70" />
              <span>CAC Registered RC-12948192</span>
            </div>
          </div>

          {/* Right panel Form */}
          <div className="lg:col-span-2 glass-panel border-gold-500/20 rounded-xl p-8 shadow-2xl">
            
            {success ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <div className="h-12 w-12 rounded-full gold-gradient-bg flex items-center justify-center text-obsidian-950 mx-auto">
                  <Check className="h-6 w-6 stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Message Received</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed font-light">
                  Thank you for reaching out to the House of Set Administration. Our central brokerage officers will review your inquiry and reply via email or phone within 24 hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/25"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-lg font-serif font-bold text-white uppercase tracking-wider">Administrative Mandate Request</h3>
                  <p className="text-xs text-gray-500 font-light">
                    Submit this form to schedule a private listing viewing, request agricultural leases, or order a custom property search.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 uppercase font-bold">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Set"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-obsidian-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 uppercase font-bold">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. user@set.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-obsidian-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-bold">Subject Inquiry</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rayfield Mansion Site Tour Request"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-obsidian-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-bold">Message details</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Provide deep details of your request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-obsidian-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs py-3.5 rounded-lg shadow shadow-gold-500/15 hover:shadow-gold-500/35 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>{loading ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
