import React, { useState } from 'react';
import {
  Heart,
  LogOut,
  MapPin,
  Moon,
  Plus,
  ShieldCheck,
  Sun,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { useApp } from '../context/AppContext';
import { LanguageCode } from '../types';

export const ProfilePage: React.FC = () => {
  const {
    user,
    signInDemo,
    signOutDemo,
    updateUserProfile,
    addSavedAddress,
    removeSavedAddress,
    setDefaultAddress,
    dishes,
    favorites,
    orders,
    reservations,
    updateReservationStatus,
    navigate,
    theme,
    toggleTheme,
    language,
    setLanguage,
  } = useApp();

  const [loginName, setLoginName] = useState('Claire Bennett');
  const [loginEmail, setLoginEmail] = useState('claire.bennett@example.com');

  const [editMode, setEditMode] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);
  const [phoneInput, setPhoneInput] = useState(user.phone);
  const [dietInput, setDietInput] = useState(user.dietaryPreference);

  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('San Francisco, CA');
  const [newPostal, setNewPostal] = useState('');
  const [addrError, setAddrError] = useState('');

  const favoriteDishes = dishes.filter((d) => favorites.includes(d.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: nameInput.trim() || user.name,
      email: emailInput.trim() || user.email,
      phone: phoneInput.trim() || user.phone,
      dietaryPreference: dietInput.trim(),
    });
    setEditMode(false);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newStreet.trim() || !newPostal.trim()) {
      setAddrError('Please provide a label, street address, and postal code.');
      return;
    }
    setAddrError('');
    addSavedAddress({
      label: newLabel.trim(),
      street: newStreet.trim(),
      city: newCity.trim() || 'San Francisco, CA',
      postalCode: newPostal.trim(),
      isDefault: user.addresses.length === 0,
    });
    setNewLabel('');
    setNewStreet('');
    setNewPostal('');
  };

  if (!user.isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold">
              Demo Guest Session
            </p>
            <h1 className="font-display text-3xl font-bold text-[#171717] dark:text-[#F8F3EA]">
              Sign In to ZESTORA
            </h1>
            <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
              Frontend demo authentication stored locally. Connect a real auth provider before production deployment.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              signInDemo(loginName, loginEmail);
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="demo-name" className="block text-xs font-semibold mb-1.5">
                Guest Name
              </label>
              <input
                id="demo-name"
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
            </div>
            <div>
              <label htmlFor="demo-email" className="block text-xs font-semibold mb-1.5">
                Email Address
              </label>
              <input
                id="demo-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
            >
              Continue as Demo Guest
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#171717]/10 dark:border-white/10">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#344D3B] dark:text-[#8FB99B] font-semibold mb-1">
            Guest Account (Demo Session)
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65 mt-1">
            {user.email} · {user.phone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#171717]/15 dark:border-white/15 text-xs font-semibold cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
          </button>

          <select
            aria-label="Language preference"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#20201E] border border-[#171717]/15 dark:border-white/15 text-xs font-semibold cursor-pointer"
          >
            <option value="en">English (EN)</option>
            <option value="es">Español (ES)</option>
            <option value="fr">Français (FR)</option>
          </select>

          <button
            type="button"
            onClick={() => navigate('admin')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#344D3B] text-white text-xs font-semibold cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Demo</span>
          </button>

          <button
            type="button"
            onClick={signOutDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#171717]/15 dark:border-white/15 text-xs font-semibold text-red-600 dark:text-red-400 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Profile Info + Saved Addresses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Edit Profile */}
        <section className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold">Profile Details</h2>
            <button
              type="button"
              onClick={() => setEditMode((v) => !v)}
              className="text-xs font-semibold text-[#D97745] hover:underline cursor-pointer"
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {editMode ? (
            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Phone</label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Dietary Notes</label>
                <input
                  type="text"
                  value={dietInput}
                  onChange={(e) => setDietInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#D97745] text-white text-xs font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Name</dt>
                <dd className="font-medium flex items-center gap-1.5 mt-0.5">
                  <UserCheck className="w-4 h-4 text-[#344D3B] dark:text-[#8FB99B]" />
                  <span>{user.name}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Email</dt>
                <dd className="font-medium mt-0.5">{user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Phone</dt>
                <dd className="font-medium mt-0.5">{user.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                  Culinary Preferences
                </dt>
                <dd className="font-medium mt-0.5">{user.dietaryPreference || 'None specified'}</dd>
              </div>
            </dl>
          )}
        </section>

        {/* Saved Addresses */}
        <section className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
          <h2 className="font-display text-2xl font-semibold">Saved Addresses</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-4 rounded-xl border space-y-2 ${
                  addr.isDefault
                    ? 'border-[#D97745] bg-[#D97745]/5'
                    : 'border-[#171717]/12 dark:border-white/12'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#D97745]" />
                    <span>{addr.label}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeSavedAddress(addr.id)}
                    aria-label={`Delete ${addr.label}`}
                    className="text-[#171717]/45 dark:text-[#F8F3EA]/45 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-[#171717]/70 dark:text-[#F8F3EA]/70">
                  {addr.street}, {addr.city} {addr.postalCode}
                </p>
                {addr.isDefault ? (
                  <p className="text-[11px] font-semibold text-[#344D3B] dark:text-[#8FB99B]">
                    Default delivery address
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(addr.id)}
                    className="text-[11px] font-semibold text-[#D97745] hover:underline cursor-pointer"
                  >
                    Set as default
                  </button>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleAddAddress} className="pt-3 border-t border-[#171717]/10 dark:border-white/10 space-y-3">
            <p className="text-xs font-semibold">Add New Address</p>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                placeholder="Label (e.g. Studio)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs"
              />
              <input
                type="text"
                placeholder="Street & Apt"
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs"
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={newPostal}
                onChange={(e) => setNewPostal(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs"
              />
            </div>
            {addrError && <p className="text-xs text-red-600 dark:text-red-400">{addrError}</p>}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171717] dark:bg-[#D97745] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Address</span>
            </button>
          </form>
        </section>
      </div>

      {/* Favorite Dishes (Wishlist) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#D97745] fill-[#D97745]" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            Favorite Dishes ({favoriteDishes.length})
          </h2>
        </div>

        {favoriteDishes.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
            No saved favorites yet. Tap the heart icon on any dish to save it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} compact />
            ))}
          </div>
        )}
      </section>

      {/* Previous Orders & Reservation History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4">
          <h2 className="font-display text-2xl font-semibold">Order History</h2>
          <div className="divide-y divide-[#171717]/8 dark:divide-white/8">
            {orders.map((order) => (
              <div key={order.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-num text-sm font-semibold">{order.id}</p>
                  <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    {order.items.length} items · {order.status} ·{' '}
                    <span className="font-mono-num">${order.total.toFixed(2)}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('tracking', { orderId: order.id })}
                  className="px-3 py-1.5 rounded-lg border border-[#171717]/15 dark:border-white/15 text-xs font-semibold hover:border-[#D97745] cursor-pointer"
                >
                  Track
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold">Reservation History</h2>
            <button
              type="button"
              onClick={() => navigate('reservation')}
              className="text-xs font-semibold text-[#D97745] hover:underline cursor-pointer"
            >
              + New Booking
            </button>
          </div>
          <div className="divide-y divide-[#171717]/8 dark:divide-white/8">
            {reservations.map((res) => (
              <div key={res.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-num text-sm font-semibold">
                    {res.referenceCode} · {res.date} at {res.time}
                  </p>
                  <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    {res.guests} guests · {res.seating} · Status: {res.status}
                  </p>
                </div>
                {res.status !== 'Cancelled' && (
                  <button
                    type="button"
                    onClick={() => updateReservationStatus(res.id, 'Cancelled')}
                    className="px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-900 text-xs font-medium text-red-600 dark:text-red-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
