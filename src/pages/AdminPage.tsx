import React, { useMemo, useState } from 'react';
import {
  Calendar,
  DollarSign,
  Edit3,
  MessageSquare,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Tag,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import { ORDER_STAGES, useApp } from '../context/AppContext';
import { CategoryName, Dish, OrderStatus, ReservationStatus } from '../types';

type AdminTab = 'overview' | 'menu' | 'orders' | 'reservations' | 'offers' | 'messages';

export const AdminPage: React.FC = () => {
  const {
    dishes,
    categories,
    orders,
    reservations,
    offers,
    contactMessages,
    user,
    addDish,
    updateDish,
    deleteDish,
    updateOrderStatus,
    updateReservationStatus,
    toggleOfferActive,
    addOffer,
    markMessageRead,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');

  // New / Edit Dish Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dishName, setDishName] = useState('');
  const [dishCategory, setDishCategory] = useState<CategoryName>('Main Course');
  const [dishPrice, setDishPrice] = useState('24.00');
  const [dishPrep, setDishPrep] = useState('15');
  const [dishDesc, setDishDesc] = useState('');
  const [dishVeg, setDishVeg] = useState(false);
  const [dishVegan, setDishVegan] = useState(false);
  const [dishSpicy, setDishSpicy] = useState(false);

  // New Offer Form State
  const [offerTitle, setOfferTitle] = useState('');
  const [offerCode, setOfferCode] = useState('');
  const [offerDiscount, setOfferDiscount] = useState('15');

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  );
  const activeReservations = useMemo(
    () => reservations.filter((r) => r.status !== 'Cancelled').length,
    [reservations]
  );

  const resetDishForm = () => {
    setEditingId(null);
    setDishName('');
    setDishCategory('Main Course');
    setDishPrice('24.00');
    setDishPrep('15');
    setDishDesc('');
    setDishVeg(false);
    setDishVegan(false);
    setDishSpicy(false);
  };

  const startEditDish = (d: Dish) => {
    setEditingId(d.id);
    setDishName(d.name);
    setDishCategory(d.category);
    setDishPrice(d.price.toFixed(2));
    setDishPrep(String(d.prepTimeMinutes));
    setDishDesc(d.description);
    setDishVeg(d.vegetarian);
    setDishVegan(d.vegan);
    setDishSpicy(d.spicy);
    setTab('menu');
  };

  const handleSaveDish = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseFloat(dishPrice);
    const parsedPrep = parseInt(dishPrep, 10) || 15;
    if (!dishName.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) return;

    if (editingId) {
      updateDish(editingId, {
        name: dishName.trim(),
        category: dishCategory,
        price: parsedPrice,
        prepTimeMinutes: parsedPrep,
        description: dishDesc.trim() || 'Prepared fresh to order in the ZESTORA kitchen.',
        vegetarian: dishVeg || dishVegan,
        vegan: dishVegan,
        spicy: dishSpicy,
      });
    } else {
      addDish({
        name: dishName.trim(),
        category: dishCategory,
        description: dishDesc.trim() || 'Seasonal wood-fired dish crafted fresh to order.',
        fullDescription:
          dishDesc.trim() ||
          'Prepared daily with organic seasonal ingredients in the ZESTORA kitchen.',
        price: parsedPrice,
        prepTimeMinutes: parsedPrep,
        calories: 450,
        ingredients: ['Seasonal Produce', 'Olive Oil', 'Sea Salt', 'Herbs'],
        vegetarian: dishVeg || dishVegan,
        vegan: dishVegan,
        spicy: dishSpicy,
        spiceLevel: dishSpicy ? 'Medium' : 'None',
        bestseller: false,
        available: true,
        illustrationKey: 'risotto',
        availableToppings: [{ id: 't-herbs', name: 'Herb Gremolata', price: 2.0 }],
      });
    }
    resetDishForm();
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const pct = parseInt(offerDiscount, 10);
    if (!offerTitle.trim() || !offerCode.trim() || Number.isNaN(pct)) return;
    addOffer({
      title: offerTitle.trim(),
      type: 'Seasonal Promotion',
      description: `Enjoy ${pct}% off qualifying orders with code ${offerCode.trim().toUpperCase()}.`,
      couponCode: offerCode.trim().toUpperCase(),
      discountPercent: pct,
      minOrder: 20,
      validUntil: '2026-12-31',
      active: true,
    });
    setOfferTitle('');
    setOfferCode('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Simulated Access Banner */}
      <div className="p-4 rounded-xl bg-[#171717] text-[#F8F3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm">
          <ShieldAlert className="w-5 h-5 text-[#D97745] shrink-0" />
          <span>
            <strong>Simulated Admin Access (Frontend Demo):</strong> Changes update local browser state across Menu, Orders, Reservations, and Offers. Protect with server-side RBAC before production.
          </span>
        </div>
      </div>

      {/* Header + Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#171717]/10 dark:border-white/10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            ZESTORA Admin Console
          </h1>
          <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65 mt-1">
            Manage dishes, live demo orders, table bookings, promotions, and guest messages.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'menu', label: `Menu (${dishes.length})` },
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'reservations', label: `Bookings (${reservations.length})` },
              { id: 'offers', label: `Offers (${offers.length})` },
              { id: 'messages', label: `Inbox (${contactMessages.length})` },
            ] as { id: AdminTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                tab === item.id
                  ? 'bg-[#171717] dark:bg-[#D97745] text-white'
                  : 'bg-white dark:bg-[#20201E] border border-[#171717]/12 dark:border-white/12'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <span>Total Demo Orders</span>
                <ShoppingBag className="w-4 h-4 text-[#D97745]" />
              </div>
              <p className="font-mono-num text-3xl font-bold">{orders.length}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <span>Demo Revenue</span>
                <DollarSign className="w-4 h-4 text-[#344D3B] dark:text-[#8FB99B]" />
              </div>
              <p className="font-mono-num text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <span>Active Reservations</span>
                <Calendar className="w-4 h-4 text-[#D97745]" />
              </div>
              <p className="font-mono-num text-3xl font-bold">{activeReservations}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <span>Menu Dishes</span>
                <UtensilsCrossed className="w-4 h-4 text-[#D97745]" />
              </div>
              <p className="font-mono-num text-3xl font-bold">{dishes.length}</p>
            </div>
          </div>

          {/* Customer Management Snapshot */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4">
            <h2 className="font-display text-2xl font-semibold">Recent Guests & Customers (Demo)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#171717]/10 dark:border-white/10 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    <th className="py-2.5 pr-4">Customer</th>
                    <th className="py-2.5 pr-4">Email</th>
                    <th className="py-2.5 pr-4">Activity</th>
                    <th className="py-2.5 text-right">Demo Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717]/8 dark:divide-white/8">
                  <tr>
                    <td className="py-3 pr-4 font-medium">{user.name}</td>
                    <td className="py-3 pr-4 text-xs">{user.email}</td>
                    <td className="py-3 pr-4 text-xs">{orders.length} orders</td>
                    <td className="py-3 text-right font-mono-num">${totalRevenue.toFixed(2)}</td>
                  </tr>
                  {reservations
                    .filter((r) => r.guestEmail !== user.email)
                    .map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-4 font-medium">{r.guestName}</td>
                        <td className="py-3 pr-4 text-xs">{r.guestEmail}</td>
                        <td className="py-3 pr-4 text-xs">
                          Table for {r.guests} ({r.date})
                        </td>
                        <td className="py-3 text-right font-mono-num">—</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MENU MANAGEMENT */}
      {tab === 'menu' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveDish}
            className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                {editingId ? 'Edit Dish' : 'Add New Dish'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetDishForm}
                  className="text-xs text-[#D97745] underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Dish Name *</label>
              <input
                type="text"
                required
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                placeholder="e.g. Charred Artichoke Flatbread"
                className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={dishCategory}
                  onChange={(e) => setDishCategory(e.target.value as CategoryName)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Price ($)</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  required
                  value={dishPrice}
                  onChange={(e) => setDishPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm font-mono-num"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Prep Time (Minutes)</label>
              <input
                type="number"
                min="2"
                value={dishPrep}
                onChange={(e) => setDishPrep(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm font-mono-num"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Short Description</label>
              <textarea
                rows={2}
                value={dishDesc}
                onChange={(e) => setDishDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-3 text-xs pt-1">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dishVeg}
                  onChange={(e) => setDishVeg(e.target.checked)}
                  className="accent-[#344D3B]"
                />
                <span>Vegetarian</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dishVegan}
                  onChange={(e) => setDishVegan(e.target.checked)}
                  className="accent-[#344D3B]"
                />
                <span>Vegan</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dishSpicy}
                  onChange={(e) => setDishSpicy(e.target.checked)}
                  className="accent-[#D97745]"
                />
                <span>Spicy</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#D97745] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{editingId ? 'Save Dish Changes' : 'Add Dish to Menu'}</span>
            </button>
          </form>

          <div className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#171717]/10 dark:border-white/10 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                  <th className="py-2.5 pr-4">Dish</th>
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5 pr-4">Price</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/8 dark:divide-white/8">
                {dishes.map((d) => (
                  <tr key={d.id}>
                    <td className="py-3 pr-4 font-medium">{d.name}</td>
                    <td className="py-3 pr-4 text-xs">{d.category}</td>
                    <td className="py-3 pr-4 font-mono-num">${d.price.toFixed(2)}</td>
                    <td className="py-3 pr-4">
                      <button
                        type="button"
                        onClick={() => updateDish(d.id, { available: !d.available })}
                        className={`text-xs font-semibold cursor-pointer ${
                          d.available
                            ? 'text-[#344D3B] dark:text-[#8FB99B]'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {d.available ? 'Available' : 'Sold Out'}
                      </button>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => startEditDish(d)}
                        aria-label={`Edit ${d.name}`}
                        className="p-1.5 text-[#171717]/60 dark:text-[#F8F3EA]/60 hover:text-[#D97745] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDish(d.id)}
                        aria-label={`Delete ${d.name}`}
                        className="p-1.5 text-[#171717]/60 dark:text-[#F8F3EA]/60 hover:text-red-600 cursor-pointer ml-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ORDERS */}
      {tab === 'orders' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#171717]/10 dark:border-white/10 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <th className="py-2.5 pr-4">Order ID</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Items</th>
                <th className="py-2.5 pr-4">Total</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171717]/8 dark:divide-white/8">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="py-3.5 pr-4 font-mono-num font-semibold">{order.id}</td>
                  <td className="py-3.5 pr-4 text-xs">
                    <p className="font-medium text-sm">{order.customerName}</p>
                    <p className="text-[#171717]/55 dark:text-[#F8F3EA]/55">{order.paymentMethod}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-xs">
                    {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </td>
                  <td className="py-3.5 pr-4 font-mono-num font-semibold">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="py-3.5">
                    <select
                      aria-label={`Update status for ${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs font-medium cursor-pointer"
                    >
                      {ORDER_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* RESERVATIONS */}
      {tab === 'reservations' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#171717]/10 dark:border-white/10 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                <th className="py-2.5 pr-4">Reference</th>
                <th className="py-2.5 pr-4">Guest</th>
                <th className="py-2.5 pr-4">Date & Time</th>
                <th className="py-2.5 pr-4">Party & Seating</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171717]/8 dark:divide-white/8">
              {reservations.map((res) => (
                <tr key={res.id}>
                  <td className="py-3.5 pr-4 font-mono-num font-semibold">{res.referenceCode}</td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium">{res.guestName}</p>
                    <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                      {res.guestPhone}
                    </p>
                  </td>
                  <td className="py-3.5 pr-4 font-mono-num text-xs">
                    {res.date} · {res.time}
                  </td>
                  <td className="py-3.5 pr-4 text-xs">
                    {res.guests} Guests · {res.seating}
                  </td>
                  <td className="py-3.5">
                    <select
                      aria-label={`Update status for ${res.referenceCode}`}
                      value={res.status}
                      onChange={(e) =>
                        updateReservationStatus(res.id, e.target.value as ReservationStatus)
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs font-medium cursor-pointer"
                    >
                      {(['Confirmed', 'Seated', 'Pending Review', 'Cancelled'] as ReservationStatus[]).map(
                        (s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        )
                      )}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* OFFERS */}
      {tab === 'offers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateOffer}
            className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4"
          >
            <h2 className="font-display text-xl font-semibold">Create Promotional Offer</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Offer Title</label>
              <input
                type="text"
                required
                value={offerTitle}
                onChange={(e) => setOfferTitle(e.target.value)}
                placeholder="e.g. Sunday Brunch 15% Off"
                className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={offerCode}
                  onChange={(e) => setOfferCode(e.target.value)}
                  placeholder="BRUNCH15"
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm uppercase font-mono-num"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Discount (%)</label>
                <input
                  type="number"
                  min="5"
                  max="50"
                  required
                  value={offerDiscount}
                  onChange={(e) => setOfferDiscount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm font-mono-num"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#D97745] text-white text-xs font-semibold cursor-pointer"
            >
              Publish Offer
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                    <Tag className="w-3.5 h-3.5 text-[#D97745]" />
                    <span className="font-mono-num font-semibold text-[#171717] dark:text-[#F8F3EA]">
                      {offer.couponCode}
                    </span>
                    <span>· {offer.type}</span>
                  </div>
                  <p className="font-semibold text-sm">{offer.title}</p>
                  <p className="text-xs text-[#171717]/65 dark:text-[#F8F3EA]/65">
                    {offer.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleOfferActive(offer.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer ${
                    offer.active
                      ? 'bg-[#344D3B] text-white'
                      : 'border border-[#171717]/15 dark:border-white/15 text-[#171717]/60 dark:text-[#F8F3EA]/60'
                  }`}
                >
                  {offer.active ? 'Active' : 'Paused'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INBOX MESSAGES */}
      {tab === 'messages' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-4">
          <h2 className="font-display text-2xl font-semibold flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#D97745]" />
            <span>Contact Form Submissions</span>
          </h2>
          {contactMessages.length === 0 ? (
            <p className="text-sm text-[#171717]/60 dark:text-[#F8F3EA]/60">
              No inquiries submitted yet. Messages sent via the Contact page appear here.
            </p>
          ) : (
            <div className="divide-y divide-[#171717]/8 dark:divide-white/8">
              {contactMessages.map((msg) => (
                <div key={msg.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">
                      {msg.subject} · <span className="font-normal">{msg.name} ({msg.email})</span>
                    </p>
                    <p className="text-xs text-[#171717]/75 dark:text-[#F8F3EA]/75">{msg.message}</p>
                  </div>
                  {!msg.read ? (
                    <button
                      type="button"
                      onClick={() => markMessageRead(msg.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#171717] dark:bg-[#D97745] text-white text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      Mark Read
                    </button>
                  ) : (
                    <span className="text-xs text-[#344D3B] dark:text-[#8FB99B] shrink-0">Read</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
