import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaymentMethod } from '../types';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    user,
    cartSubtotal,
    cartDiscount,
    appliedCoupon,
    cartTax,
    cartDeliveryFee,
    cartTotal,
    applyCoupon,
    placeOrder,
    navigate,
  } = useApp();

  const defaultAddr = user.addresses.find((a) => a.isDefault) || user.addresses[0];

  const [customerName, setCustomerName] = useState(user.isAuthenticated ? user.name : '');
  const [customerEmail, setCustomerEmail] = useState(user.isAuthenticated ? user.email : '');
  const [customerPhone, setCustomerPhone] = useState(user.isAuthenticated ? user.phone : '');
  const [deliveryAddress, setDeliveryAddress] = useState(
    defaultAddr ? `${defaultAddr.street}, ${defaultAddr.city} ${defaultAddr.postalCode}` : ''
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery (Demo)');
  const [upiHandle, setUpiHandle] = useState('');
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold">No items ready for checkout</h1>
        <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
          Add dishes to your cart first before completing an order.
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

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      nextErrors.customerEmail = 'Please enter a valid email address.';
    }
    if (customerPhone.replace(/\D/g, '').length < 7) {
      nextErrors.customerPhone = 'Please enter a valid contact phone number.';
    }
    if (!deliveryAddress.trim() || deliveryAddress.trim().length < 10) {
      nextErrors.deliveryAddress = 'Please enter a complete street address and postal code.';
    }
    if (paymentMethod === 'UPI (Demo)' && !upiHandle.includes('@')) {
      nextErrors.upiHandle = 'Enter a sample UPI ID (e.g., guest@demo) to simulate UPI checkout.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const order = placeOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
    });
    navigate('tracking', { orderId: order.id });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigate('cart')}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#171717]/70 dark:text-[#F8F3EA]/70 hover:text-[#D97745] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </button>

      <div className="mb-8 space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
          Checkout
        </h1>
        <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
          Complete your delivery details and select a simulated demo payment method.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Delivery & Payment Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              Contact & Delivery Details
            </h2>

            {user.addresses.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#171717]/65 dark:text-[#F8F3EA]/65">
                  Quick-fill from saved addresses:
                </span>
                <div className="flex flex-wrap gap-2">
                  {user.addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() =>
                        setDeliveryAddress(`${addr.street}, ${addr.city} ${addr.postalCode}`)
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#171717]/15 dark:border-white/15 text-xs font-medium hover:border-[#D97745] cursor-pointer"
                    >
                      {addr.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
                />
                {errors.customerPhone && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.customerPhone}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="chk-email" className="block text-xs font-semibold mb-1.5">
                Email Address *
              </label>
              <input
                id="chk-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
              {errors.customerEmail && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.customerEmail}</p>
              )}
            </div>

            <div>
              <label htmlFor="chk-address" className="block text-xs font-semibold mb-1.5">
                Delivery Address *
              </label>
              <textarea
                id="chk-address"
                rows={2}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Street, apartment/suite, city, and postal code"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
              {errors.deliveryAddress && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.deliveryAddress}</p>
              )}
            </div>
          </div>

          {/* Payment Options */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
                Payment Method (Demo Mode)
              </h2>
              <Lock className="w-4 h-4 text-[#344D3B] dark:text-[#8FB99B]" />
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F3EA] dark:bg-[#171717] border border-[#171717]/10 dark:border-white/10 flex items-start gap-3 text-xs text-[#171717]/75 dark:text-[#F8F3EA]/75">
              <ShieldAlert className="w-4 h-4 text-[#D97745] shrink-0 mt-0.5" />
              <p>
                Frontend sandbox only: No real payment gateway is connected, and no actual card numbers or banking credentials are collected or stored.
              </p>
            </div>

            <div className="space-y-3">
              {(
                [
                  {
                    value: 'Cash on Delivery (Demo)',
                    desc: 'Pay the courier upon arrival. Order confirmation is simulated locally.',
                  },
                  {
                    value: 'UPI (Demo)',
                    desc: 'Simulate an instant UPI request using a demo handle.',
                  },
                  {
                    value: 'Card (Test/Demo Only)',
                    desc: 'Simulated test authorization token — no card number input required.',
                  },
                ] as { value: PaymentMethod; desc: string }[]
              ).map((option) => (
                <label
                  key={option.value}
                  className={`block p-4 rounded-xl border cursor-pointer transition-colors ${
                    paymentMethod === option.value
                      ? 'border-[#D97745] bg-[#D97745]/8'
                      : 'border-[#171717]/15 dark:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === option.value}
                      onChange={() => setPaymentMethod(option.value)}
                      className="accent-[#D97745]"
                    />
                    <span className="text-sm font-semibold text-[#171717] dark:text-[#F8F3EA]">
                      {option.value}
                    </span>
                  </div>
                  <p className="text-xs text-[#171717]/65 dark:text-[#F8F3EA]/65 mt-1 pl-6">
                    {option.desc}
                  </p>
                </label>
              ))}
            </div>

            {paymentMethod === 'UPI (Demo)' && (
              <div>
                <label htmlFor="upi-handle" className="block text-xs font-semibold mb-1.5">
                  Demo UPI Handle
                </label>
                <input
                  id="upi-handle"
                  type="text"
                  value={upiHandle}
                  onChange={(e) => setUpiHandle(e.target.value)}
                  placeholder="guest@okdemo"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
                />
                {errors.upiHandle && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.upiHandle}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h2>

          <ul className="divide-y divide-[#171717]/8 dark:divide-white/8 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <li key={item.cartItemId} className="py-3 flex justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium text-[#171717] dark:text-[#F8F3EA]">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                    {item.customization.portionSize}
                    {item.customization.extraCheese ? ' · Extra cheese' : ''}
                  </p>
                </div>
                <span className="font-mono-num font-medium shrink-0">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          {/* Inline Coupon Field */}
          <div className="flex gap-2">
            <input
              type="text"
              value={couponCodeInput}
              onChange={(e) => setCouponCodeInput(e.target.value)}
              placeholder="Coupon code (e.g. ZEST20)"
              aria-label="Coupon code"
              className="flex-1 px-3 py-2 rounded-lg bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
            <button
              type="button"
              onClick={() => applyCoupon(couponCodeInput)}
              className="px-3.5 py-2 rounded-lg bg-[#171717] dark:bg-[#F8F3EA] text-white dark:text-[#171717] text-xs font-semibold cursor-pointer"
            >
              Apply
            </button>
          </div>

          <dl className="space-y-2.5 pt-4 border-t border-[#171717]/10 dark:border-white/10 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Subtotal</dt>
              <dd className="font-mono-num">${cartSubtotal.toFixed(2)}</dd>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-[#344D3B] dark:text-[#8FB99B]">
                <dt>Discount ({appliedCoupon})</dt>
                <dd className="font-mono-num">-${cartDiscount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Tax (8.5%)</dt>
              <dd className="font-mono-num">${cartTax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#171717]/70 dark:text-[#F8F3EA]/70">Delivery</dt>
              <dd className="font-mono-num">
                {cartDeliveryFee === 0 ? 'Free' : `$${cartDeliveryFee.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#171717]/10 dark:border-white/10 text-base font-bold">
              <dt>Final Amount</dt>
              <dd className="font-mono-num">${cartTotal.toFixed(2)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Place Demo Order · ${cartTotal.toFixed(2)}</span>
          </button>
        </aside>
      </form>
    </div>
  );
};
