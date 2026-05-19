'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Compass, Shield, Bell } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<{ token: string | null; user: { name: string; role: string; email: string } | null }>({
    token: null,
    user: null,
  });

  useEffect(() => {
    // Read session from localStorage on client-side mount
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try {
        setSession({ token, user: JSON.parse(userStr) });
      } catch (e) {
        console.error('Error parsing session user', e);
      }
    }
  }, [pathname]); // Refresh active status on page navigation

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setSession({ token: null, user: null });
    setIsOpen(false);
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore Properties', href: '/properties' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-x-0 border-t-0 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div 
              onClick={() => router.push('/')} 
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="text-2xl font-serif font-extrabold tracking-wider text-gold-700">
                HOUSE OF SET
              </span>
              <span className="h-2 w-2 rounded-full bg-gold-500 shadow-sm shadow-gold-500"></span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <div
                  key={link.name}
                  onClick={() => router.push(link.href)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 hover:text-gold-500 relative py-1 cursor-pointer ${
                    isActive ? 'text-gold-500' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full"></span>
                  )}
                </div>
              );
            })}
          </div>

          {/* User Auth CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            {session.token && session.user ? (
              <div className="flex items-center space-x-4">
                {/* Admin Access Panel Guard */}
                {session.user.role === 'Admin' ? (
                  <div
                    onClick={() => router.push('/admin/overview')}
                    className="flex items-center space-x-1.5 px-4 py-2 rounded border border-gold-500/30 text-xs font-semibold uppercase tracking-wider text-gold-500 hover:bg-gold-500/10 transition-all duration-300 cursor-pointer"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    <span>Admin Panel</span>
                  </div>
                ) : (
                  <div
                    onClick={() => router.push('/dashboard/properties')}
                    className="flex items-center space-x-1.5 px-4 py-2 rounded border border-gray-700 hover:border-gold-500/30 text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-500 transition-all duration-300 cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>My Dashboard</span>
                  </div>
                )}
                
                {/* Profile Circle */}
                <div className="flex items-center space-x-2 pl-2 border-l border-gray-800">
                  <div className="h-8 w-8 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold uppercase text-xs">
                    {session.user.name.substring(0, 2)}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-red-500 transition-colors duration-300"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div
                  onClick={() => router.push('/login')}
                  className="text-sm font-semibold tracking-wide text-gray-300 hover:text-gold-500 transition-all duration-300 cursor-pointer"
                >
                  Log In
                </div>
                <div
                  onClick={() => router.push('/register')}
                  className="bg-gold-500 text-obsidian-950 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded shadow shadow-gold-500/20 hover:scale-[1.03] transition-all duration-300 hover:shadow-gold-500/40 cursor-pointer"
                >
                  Join Us
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-gold-500 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden glass-panel border-x-0 border-b-0 animate-fadeIn py-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <div
                  key={link.name}
                  onClick={() => {
                    setIsOpen(false);
                    router.push(link.href);
                  }}
                  className={`block px-3 py-3 rounded text-base font-medium tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'text-gold-500 bg-gold-500/5 border-l-2 border-gold-500'
                      : 'text-gray-300 hover:text-gold-500 hover:bg-obsidian-800'
                  }`}
                >
                  {link.name}
                </div>
              );
            })}
          </div>

          <div className="pt-4 pb-2 border-t border-gray-800 px-4">
            {session.token && session.user ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold uppercase">
                    {session.user.name.substring(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{session.user.name}</div>
                    <div className="text-xs text-gray-400">{session.user.role} Account</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {session.user.role === 'Admin' ? (
                    <div
                      onClick={() => {
                        setIsOpen(false);
                        router.push('/admin/overview');
                      }}
                      className="flex items-center justify-center space-x-1.5 py-2.5 rounded border border-gold-500/30 text-xs font-semibold text-gold-500 cursor-pointer"
                    >
                      <Shield className="h-3.5 w-3.5" />
                      <span>Admin Panel</span>
                    </div>
                  ) : (
                    <div
                      onClick={() => {
                        setIsOpen(false);
                        router.push('/dashboard/properties');
                      }}
                      className="flex items-center justify-center space-x-1.5 py-2.5 rounded border border-gray-800 text-xs font-semibold text-gray-300 cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Dashboard</span>
                    </div>
                  )}
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center space-x-1.5 py-2.5 rounded bg-red-950/20 border border-red-900/30 text-xs font-semibold text-red-400"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div
                  onClick={() => {
                    setIsOpen(false);
                    router.push('/login');
                  }}
                  className="flex items-center justify-center py-2.5 rounded border border-gray-700 text-sm font-semibold text-gray-300 cursor-pointer"
                >
                  Log In
                </div>
                <div
                  onClick={() => {
                    setIsOpen(false);
                    router.push('/register');
                  }}
                  className="flex items-center justify-center py-2.5 rounded bg-gold-500 text-obsidian-950 text-sm font-semibold shadow cursor-pointer"
                >
                  Register
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
