import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types';

export const Navbar: React.FC = () => {
  const { activePage, navigate, cartCount, setSearchModalOpen, t, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'menu', label: t.nav.menu },
    { id: 'reservation', label: t.nav.reservations },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (page: PageId) => {
    navigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#171717]/10 dark:border-white/10 bg-[#F8F3EA]/95 dark:bg-[#171717]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F8F3EA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745] rounded-sm"
        >
          ZESTORA
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const active =
              activePage === link.id || (link.id === 'menu' && activePage === 'details');
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745] rounded-sm ${
                  active
                    ? 'text-[#D97745]'
                    : 'text-[#171717]/75 dark:text-[#F8F3EA]/75 hover:text-[#171717] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D97745]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Essential actions (Search, Cart, Account / Reserve) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            aria-label="Search dishes"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#171717]/80 dark:text-[#F8F3EA]/80 hover:bg-[#171717]/5 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745]"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => handleNav('profile')}
            aria-label="Account profile"
            className={`hidden sm:inline-flex items-center gap-2 px-3 h-10 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745] ${
              activePage === 'profile'
                ? 'text-[#D97745] bg-[#D97745]/10'
                : 'text-[#171717]/80 dark:text-[#F8F3EA]/80 hover:bg-[#171717]/5 dark:hover:bg-white/10'
            }`}
          >
            <User className="w-[18px] h-[18px]" />
            <span>{user.isAuthenticated ? user.name.split(' ')[0] : 'Sign In'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('cart')}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center gap-2 px-3.5 h-10 rounded-lg bg-[#171717] dark:bg-[#D97745] text-white text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#2c2c2c] dark:hover:bg-[#c56737] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="font-mono-num text-xs px-1.5 py-0.5 rounded bg-white/15">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#171717] dark:text-[#F8F3EA] hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#171717]/10 dark:border-white/10 bg-[#F8F3EA] dark:bg-[#171717] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activePage === link.id
                  ? 'bg-[#D97745]/12 text-[#D97745]'
                  : 'text-[#171717] dark:text-[#F8F3EA] hover:bg-[#171717]/5 dark:hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-[#171717]/10 dark:border-white/10 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNav('tracking')}
              className="px-3 py-2.5 rounded-lg text-left text-sm font-medium text-[#171717] dark:text-[#F8F3EA] hover:bg-[#171717]/5 dark:hover:bg-white/5 cursor-pointer"
            >
              {t.nav.tracking}
            </button>
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className="px-3 py-2.5 rounded-lg text-left text-sm font-medium text-[#171717] dark:text-[#F8F3EA] hover:bg-[#171717]/5 dark:hover:bg-white/5 cursor-pointer"
            >
              {t.nav.profile}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="px-3 py-2.5 rounded-lg text-left text-sm font-medium text-[#344D3B] dark:text-[#D97745] hover:bg-[#171717]/5 dark:hover:bg-white/5 cursor-pointer col-span-2"
            >
              Admin Dashboard (Demo)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
