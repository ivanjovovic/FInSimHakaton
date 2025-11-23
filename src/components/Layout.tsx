import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wallet, Home, User, Shield, ListChecks, Calculator, Lock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export function Layout({ children, maxWidth = 'xl' }: LayoutProps) {
  const location = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
  
  // Check if profile is selected
  const hasProfile = typeof window !== 'undefined' ? localStorage.getItem('selectedProfile') !== null : false;
  
  const maxWidthClass = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-5xl',
    xl: 'max-w-7xl',
    '2xl': 'max-w-[1400px]',
    full: 'max-w-full'
  }[maxWidth];

  const navItems = [
    { path: '/', icon: Home, label: 'Početna', locked: false },
    { path: '/koraci', icon: ListChecks, label: 'Koraci', locked: false },
    { path: '/profil', icon: User, label: 'Profil', locked: false },
    { path: '/prava', icon: Shield, label: 'Prava', locked: !hasProfile },
    { path: '/simulator', icon: Calculator, label: 'Simulator', locked: !hasProfile },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="w-full">
          <div className="flex items-center justify-between h-16" style={{ paddingLeft: '20px', paddingRight: '20px' }}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FinSim
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                const isLocked = item.locked;
                
                if (isLocked) {
                  return (
                    <div
                      key={item.path}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 cursor-not-allowed opacity-60"
                      title="Odaberite profil prvo"
                    >
                      <Lock className="w-4 h-4" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile - No visible menu button */}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const isLocked = item.locked;
            
            if (isLocked) {
              return (
                <div
                  key={item.path}
                  className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-gray-400 opacity-50 cursor-not-allowed"
                >
                  <Lock className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </div>
              );
            }
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="w-full py-8 pb-24 md:pb-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-16">
        <div className="w-full px-4 sm:px-6 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              FinSim je edukativni alat. Ne unosite prave bankovne podatke ili lične informacije.
            </p>
            <p className="text-xs mt-2 text-gray-500">
              © 2024 FinSim. Sva prava zadržana.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}