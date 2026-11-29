import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { DishVisual } from '../components/DishVisual';
import { useApp } from '../context/AppContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    offers,
    appliedCoupon,
    couponError,
    cartSubtotal,
    cartDiscount,
    cartTax,
    cartDeliveryFee,
    cartTotal,
    applyCoupon,
    removeCoupon,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 mx-auto flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-[#D97745]" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            Your basket is empty
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/65 dark:text-[#F8F3EA]/65">
            Explore our wood-fired pizzas, coastal mains, and seasonal starters to begin an order.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
        >
          <span>Explore Menu</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#171717]/10 dark:border-white/10 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            Shopping Cart
          </h1>
          <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65 mt-1">
            Free delivery on orders of $50.00 or more. Saved locally in your browser.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717]/75 dark:text-[#F8F3EA]/75 hover:text-[#D97745] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.cartItemId}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EFE7DA] dark:bg-[#272623]">
                  <DishVisual
                    image={item.image}
                    illustrationKey={item.illustrationKey}
                    alt={item.name}
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                    {item.category} · Portion: {item.customization.portionSize}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#171717] dark:text-[#F8F3EA]">
                    {item.name}
                  </h2>
                  {(item.customization.extraCheese ||
                    item.customization.selectedToppings.length > 0 ||
                    item.customization.specialInstructions) && (
                    <p className="text-xs text-[#171717]/65 dark:text-[#F8F3EA]/65">
                      {[
                        item.customization.extraCheese ? 'Extra cheese' : null,
                        ...item.customization.selectedToppings.map((t) => t.name),
                        item.customization.specialInstructions
                          ? `Note: "${item.customization.specialInstructions}"`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                  <p className="font-mono-num text-xs text-[#171717]/70 dark:text-[#F8F3EA]/70">
                    ${item.unitPrice.toFixed(2)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#171717]/8 dark:border-white/8">
                <div className="inline-flex items-center gap-2 px-2 py-1 rounded-lg border border-[#171717]/15 dark:border-white/15">
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.cartItemId, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono-num text-sm font-semibold w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.cartItemId, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="font-mono-num text-base font-semibold w-20 text-right text-[#171717] dark:text-[#F8F3EA]">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.cartItemId)}
                  aria-label={`Remove ${item.name}`}
                  className="p-2 rounded-lg text-[#171717]/50 dark:text-[#F8F3EA]/50 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary & Coupons */}
        <aside className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            Order Summary
          </h2>

          {/* Coupon Form */}
          <form onSubmit={handleCouponSubmit} className="space-y-2">
            <label
              htmlFor="cart-coupon"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#171717]/75 dark:text-[#F8F3EA]/75"
            >
              <Tag className="w-3.5 h-3.5 text-[#D97745]" />
              <span>Promo Coupon Code</span>
            </label>
            <div className="flex gap-2">
              <input
                id="cart-coupon"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="e.g. ZEST20"
                className="flex-1 px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm uppercase text-[#171717] dark:text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#171717] dark:bg-[#F8F3EA] text-white dark:text-[#171717] text-xs font-semibold cursor-pointer"
              >
                Apply
              </button>
            </div>
            {couponError && <p className="text-xs text-red-600 dark:text-red-400">{couponError}</p>}
            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs text-[#344D3B] dark:text-[#8FB99B] pt-1">
                <span>Active coupon: {appliedCoupon}</span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {offers
                .filter((o) => o.active)
                .map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => applyCoupon(o.couponCode)}
                    className="text-[11px] font-mono-num px-2 py-0.5 rounded border border-[#171717]/15 dark:border-white/15 text-[#171717]/70 dark:text-[#F8F3EA]/70 hover:border-[#D97745] cursor-pointer"
                  >
                    {o.couponCode}
                  </button>
                ))}
            </div>
          </form>

          {/* Totals */}
          <dl className="space-y-3 pt-4 border-t border-[#171717]/10 dark:border-white/10 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Subtotal</dt>
              <dd className="font-mono-num font-medium">${cartSubtotal.toFixed(2)}</dd>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-[#344D3B] dark:text-[#8FB99B]">
                <dt>Coupon Discount ({appliedCoupon})</dt>
                <dd className="font-mono-num font-medium">-${cartDiscount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Estimated Tax (8.5%)</dt>
              <dd className="font-mono-num font-medium">${cartTax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Delivery Charge</dt>
              <dd className="font-mono-num font-medium">
                {cartDeliveryFee === 0 ? 'Free' : `$${cartDeliveryFee.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#171717]/10 dark:border-white/10 text-base font-bold">
              <dt>Total</dt>
              <dd className="font-mono-num">${cartTotal.toFixed(2)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="w-full py-3.5 px-6 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      </div>
    </div>
  );
};
