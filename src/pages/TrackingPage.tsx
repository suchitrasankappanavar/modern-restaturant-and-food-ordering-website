import React, { useState } from 'react';
import { Check, ChefHat, Clock, PackageCheck, Search, Truck } from 'lucide-react';
import { ORDER_STAGES, useApp } from '../context/AppContext';

export const TrackingPage: React.FC = () => {
  const { orders, trackedOrderId, setTrackedOrderId, advanceOrderStage, navigate } = useApp();
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');

  const activeOrder =
    orders.find((o) => o.id === trackedOrderId) || orders[0];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = lookupInput.trim().toUpperCase();
    const match = orders.find((o) => o.id.toUpperCase() === trimmed);
    if (!match) {
      setLookupError(`No demo order found matching "${lookupInput}". Select one of your recent orders below.`);
      return;
    }
    setLookupError('');
    setTrackedOrderId(match.id);
    setLookupInput('');
  };

  if (!activeOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold">No orders to track yet</h1>
        <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
          Place an order from our menu to view live simulated preparation stages.
        </p>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="px-6 py-3 rounded-xl bg-[#D97745] text-white text-sm font-semibold cursor-pointer"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const currentStageIndex = ORDER_STAGES.indexOf(activeOrder.status);

  const stageDescriptions: Record<string, string> = {
    'Order placed': 'Your order details have been received by the ZESTORA kitchen.',
    'Restaurant confirmed': 'Our front-of-house team confirmed ticket timing and ingredients.',
    'Food preparation': 'Chefs are firing your dishes in the hearth oven and plating.',
    'Ready for pickup / Out for delivery': 'Packed in thermal carriers and handed off for delivery.',
    Delivered: 'Order completed and delivered. Enjoy your meal.',
  };

  const getStageIcon = (idx: number) => {
    if (idx === 0) return <Clock className="w-4 h-4" />;
    if (idx === 1) return <Check className="w-4 h-4" />;
    if (idx === 2) return <ChefHat className="w-4 h-4" />;
    if (idx === 3) return <Truck className="w-4 h-4" />;
    return <PackageCheck className="w-4 h-4" />;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10 dark:border-white/10">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
            Kitchen Progression (Simulated States)
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            Order Tracking
          </h1>
          <p className="mt-1 text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
            Track preparation milestones honestly in demo mode without fabricated GPS maps.
          </p>
        </div>

        <form onSubmit={handleLookup} className="w-full md:w-80 space-y-1">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#171717]/45 dark:text-[#F8F3EA]/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="Order ID (e.g. ZST-2026-8412)"
                aria-label="Search by Order ID"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#20201E] border border-[#171717]/15 dark:border-white/15 text-xs font-mono-num uppercase focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#171717] dark:bg-[#D97745] text-white text-xs font-semibold cursor-pointer"
            >
              Find
            </button>
          </div>
          {lookupError && <p className="text-xs text-red-600 dark:text-red-400">{lookupError}</p>}
        </form>
      </div>

      {/* Order Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60 mr-1">Your Orders:</span>
        {orders.map((order) => (
          <button
            key={order.id}
            type="button"
            onClick={() => setTrackedOrderId(order.id)}
            className={`px-3 py-1.5 rounded-lg font-mono-num text-xs font-medium border transition-colors cursor-pointer ${
              order.id === activeOrder.id
                ? 'bg-[#171717] dark:bg-[#D97745] text-white border-transparent'
                : 'bg-white dark:bg-[#20201E] border-[#171717]/12 dark:border-white/12'
            }`}
          >
            {order.id} · {order.status}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Stage Stepper */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#171717]/10 dark:border-white/10">
            <div>
              <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Active Order</p>
              <h2 className="font-mono-num text-xl font-bold text-[#171717] dark:text-[#F8F3EA]">
                {activeOrder.id}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Estimated Kitchen Window</p>
              <p className="font-mono-num text-sm font-semibold text-[#D97745]">
                {activeOrder.status === 'Delivered'
                  ? 'Completed'
                  : `~${activeOrder.estimatedMinutes} mins total`}
              </p>
            </div>
          </div>

          <ol className="space-y-5">
            {ORDER_STAGES.map((stage, idx) => {
              const completed = idx < currentStageIndex;
              const current = idx === currentStageIndex;
              return (
                <li key={stage} className="flex items-start gap-4">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      completed
                        ? 'bg-[#344D3B] border-[#344D3B] text-white'
                        : current
                        ? 'bg-[#D97745] border-[#D97745] text-white'
                        : 'bg-[#F8F3EA] dark:bg-[#171717] border-[#171717]/15 dark:border-white/15 text-[#171717]/40 dark:text-[#F8F3EA]/40'
                    }`}
                  >
                    {getStageIcon(idx)}
                  </div>
                  <div className="pt-0.5 space-y-0.5">
                    <p
                      className={`text-sm font-semibold ${
                        current
                          ? 'text-[#D97745]'
                          : completed
                          ? 'text-[#171717] dark:text-[#F8F3EA]'
                          : 'text-[#171717]/45 dark:text-[#F8F3EA]/45'
                      }`}
                    >
                      {idx + 1}. {stage}
                    </p>
                    <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                      {stageDescriptions[stage]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {activeOrder.status !== 'Delivered' && (
            <div className="pt-4 border-t border-[#171717]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                Simulate kitchen progress in demo mode (or update from Admin Dashboard).
              </p>
              <button
                type="button"
                onClick={() => advanceOrderStage(activeOrder.id)}
                className="px-4 py-2 rounded-xl bg-[#171717] dark:bg-[#F8F3EA] text-white dark:text-[#171717] text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                Advance Demo Stage
              </button>
            </div>
          )}
        </div>

        {/* Order Receipt Summary */}
        <aside className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            Order Receipt
          </h2>

          <div className="text-xs space-y-1 text-[#171717]/70 dark:text-[#F8F3EA]/70 pb-4 border-b border-[#171717]/10 dark:border-white/10">
            <p className="font-semibold text-[#171717] dark:text-[#F8F3EA]">
              {activeOrder.customerName}
            </p>
            <p>{activeOrder.deliveryAddress}</p>
            <p>Payment: {activeOrder.paymentMethod}</p>
          </div>

          <ul className="space-y-2.5 text-sm">
            {activeOrder.items.map((item) => (
              <li key={item.cartItemId} className="flex justify-between gap-3">
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span className="font-mono-num">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 pt-4 border-t border-[#171717]/10 dark:border-white/10 text-sm">
            <div className="flex justify-between text-[#171717]/70 dark:text-[#F8F3EA]/70">
              <dt>Subtotal</dt>
              <dd className="font-mono-num">${activeOrder.subtotal.toFixed(2)}</dd>
            </div>
            {activeOrder.discount > 0 && (
              <div className="flex justify-between text-[#344D3B] dark:text-[#8FB99B]">
                <dt>Discount ({activeOrder.couponCode})</dt>
                <dd className="font-mono-num">-${activeOrder.discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#171717]/70 dark:text-[#F8F3EA]/70">
              <dt>Tax & Delivery</dt>
              <dd className="font-mono-num">
                ${(activeOrder.tax + activeOrder.deliveryFee).toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t border-[#171717]/10 dark:border-white/10">
              <dt>Total Paid (Demo)</dt>
              <dd className="font-mono-num">${activeOrder.total.toFixed(2)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};
