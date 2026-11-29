import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RESTAURANT_INFO } from '../data/initialData';
import { LanguageCode } from '../types';

export const Footer: React.FC = () => {
  const { navigate, theme, toggleTheme, language, setLanguage, t } = useApp();

  return (
    <footer className="border-t border-[#171717]/10 dark:border-white/10 bg-[#171717] text-[#F8F3EA] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="font-display text-2xl font-bold tracking-tight text-white">
              ZESTORA
            </div>
            <p className="text-sm text-[#F8F3EA]/70 leading-relaxed max-w-xs">
              Wood-fired hearth dining, fermented sourdough craft, and seasonal coastal harvests in San Francisco.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/15 text-xs font-medium text-[#F8F3EA] hover:bg-white/10 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>

              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="px-2.5 py-1.5 rounded-lg bg-[#242424] border border-white/15 text-xs font-medium text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745] cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="es">ES</option>
                <option value="fr">FR</option>
              </select>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 font-sans">Dining & Ordering</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3EA]/70">
              <li>
                <button type="button" onClick={() => navigate('menu')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  {t.nav.menu}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('reservation')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  {t.nav.reservations}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('tracking')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  {t.nav.tracking}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('cart')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  Shopping Cart & Offers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('profile')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  Guest Profile & Favorites
                </button>
              </li>
            </ul>
          </div>

          {/* Restaurant Info */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 font-sans">Visit Zestora</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3EA]/70">
              <li>{RESTAURANT_INFO.address}</li>
              <li>{RESTAURANT_INFO.phone}</li>
              <li>{RESTAURANT_INFO.email}</li>
              <li className="pt-1 flex items-center gap-4">
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  About Us
                </button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  Contact
                </button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => navigate('admin')} className="hover:text-[#D97745] transition-colors cursor-pointer">
                  Admin Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 font-sans">Opening Hours</h3>
            <ul className="space-y-2 text-sm text-[#F8F3EA]/70">
              {RESTAURANT_INFO.hours.map((row) => (
                <li key={row.days} className="flex flex-col">
                  <span className="text-white/90 font-medium">{row.days}</span>
                  <span className="text-xs text-[#F8F3EA]/60">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F3EA]/55">
          <p>© {new Date().getFullYear()} ZESTORA Dining Group. All rights reserved.</p>
          <p>
            Frontend Demonstration Mode · Cart, bookings, orders, and admin state persist locally in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
};
