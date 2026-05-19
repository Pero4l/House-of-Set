'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { User, Heart, Calendar, MessageSquare, Compass, LogOut, Menu, X, ShieldAlert, Home } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (!token || !userStr) {
      localStorage.clear();
      router.push('/login');
    } else {
      try {
        const parsed = JSON.parse(userStr);
        setUser(parsed);
        
        // If an admin mistakenly enters user dashboard, route them to admin panel
        if (parsed.role === 'Admin') {
          router.push('/admin/overview');
        }
      } catch (e) {
        localStorage.clear();
        router.push('/login');
      }
    }
    setLoading(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
    router.refresh();
  };

  const menuItems = [
    { name: 'Browse Portfolios', href: '/dashboard/properties', icon: Home },
    { name: 'My Profile', href: '/dashboard/profile', icon: User },
    { name: 'Rentals & Stays', href: '/dashboard/rentals', icon: Calendar },
    { name: 'Saved Favorites', href: '/dashboard/favorites', icon: Heart },
    { name: 'Administrative Chats', href: '/dashboard/messages', icon: MessageSquare },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian-950 flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-gold-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-obsidian-950 flex flex-col md:flex-row">
      
      {/* Mobile Header Banner */}
      <header className="md:hidden glass-panel border-x-0 border-t-0 h-16 px-4 flex items-center justify-between z-40">
        <div 
          onClick={() => router.push('/')} 
          className="flex items-center space-x-1.5 cursor-pointer"
        >
          <span className="font-serif font-extrabold tracking-wider text-gold-700 text-sm">HOUSE OF SET</span>
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500"></span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-400 hover:text-gold-500 p-2"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed md:sticky top-0 left-0 h-screen w-64 glass-panel border-y-0 border-l-0 flex flex-col justify-between py-8 px-4 z-40 transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-8">
          {/* Logo brand */}
          <div className="flex items-center space-x-2 pl-2">
            <div 
              onClick={() => router.push('/')} 
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="text-lg font-serif font-extrabold tracking-widest text-gold-700">
                HOUSE OF SET
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500"></span>
            </div>
          </div>

          {/* User badge */}
          <div className="p-3 bg-obsidian-900 border border-gold-500/20 rounded-xl flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold uppercase text-xs">
              {user.name.substring(0, 2)}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text truncate">{user.name}</div>
              <div className="text-[10px] text-gold-500 uppercase font-semibold">Client Member</div>
            </div>
          </div>

          {/* Nav links list */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <div
                  key={item.name}
                  onClick={() => {
                    setSidebarOpen(false);
                    router.push(item.href);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                    isActive 
                      ? 'bg-gold-500 text-obsidian-950 border-gold-500 shadow-md shadow-gold-500/5' 
                      : 'bg-transparent text-gray-400 border-transparent hover:text-gold-500 hover:bg-obsidian-900/50'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5 flex-shrink-0" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Action items bottom */}
        <div className="space-y-3 pt-6 border-t border-gray-900">
          <div
            onClick={() => router.push('/')}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <Compass className="h-4.5 w-4.5" />
            <span>Return to Site</span>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-950/15 transition-all"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Workspace */}
      <main className="flex-1 min-h-[calc(100vh-4rem)] md:min-h-screen p-4 sm:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto animate-fadeIn">
          {children}
        </div>
      </main>

    </div>
  );
}
