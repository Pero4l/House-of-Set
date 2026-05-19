'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Shield, BarChart3, Home, CreditCard, MessageSquare, Compass, LogOut, Menu, X } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [admin, setAdmin] = useState<{ name: string; role: string; email: string } | null>(null);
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
        if (parsed.role !== 'Admin') {
          // Security gate: Redirect standard users away from administration space!
          router.push('/dashboard/properties');
        } else {
          setAdmin(parsed);
        }
      } catch (e) {
        localStorage.clear();
        router.push('/login');
      }
    }
    setLoading(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/');
    router.refresh();
  };

  const adminMenu = [
    { name: 'Analytics Overview', href: '/admin/overview', icon: BarChart3 },
    { name: 'Property Listings', href: '/admin/properties', icon: Home },
    { name: 'Transaction Auditing', href: '/admin/transactions', icon: CreditCard },
    { name: 'Direct Chats', href: '/admin/chats', icon: MessageSquare },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian-950 flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-gold-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!admin) return null;

  return (
    <div className="min-h-screen bg-obsidian-950 flex flex-col md:flex-row">
      
      {/* Mobile Top Header */}
      <header className="md:hidden glass-panel border-x-0 border-t-0 h-16 px-4 flex items-center justify-between z-40">
        <div 
          onClick={() => router.push('/')} 
          className="flex items-center space-x-1.5 cursor-pointer"
        >
          <span className="font-serif font-extrabold tracking-wider text-gold-500 text-sm">SET ADMIN</span>
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500"></span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-400 hover:text-gold-500 p-2"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Admin Sidebar */}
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
              <span className="text-base font-serif font-extrabold tracking-widest text-gold-700">
                HOUSE OF SET
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500"></span>
            </div>
          </div>

          {/* Admin badge */}
          <div className="p-3 bg-obsidian-900 border border-gold-500/10 rounded-xl flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 font-bold uppercase text-xs">
              <Shield className="h-4 w-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{admin.name}</div>
              <div className="text-[9px] text-gold-500 uppercase font-extrabold tracking-widest">Platform Admin</div>
            </div>
          </div>

          {/* Admin Menu Links */}
          <nav className="space-y-1.5">
            {adminMenu.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <div
                  key={item.name}
                  onClick={() => {
                    setSidebarOpen(false);
                    router.push(item.href);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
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

      {/* Main Admin Workspace Container */}
      <main className="flex-1 min-h-[calc(100vh-4rem)] md:min-h-screen p-4 sm:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto animate-fadeIn">
          {children}
        </div>
      </main>

    </div>
  );
}
