import React, { useState } from 'react';
import { ArrowRight, Calendar, Copy, Check, Star } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { useApp } from '../context/AppContext';
import { HERO_IMAGE, INTERIOR_IMAGE } from '../data/initialData';
import { CategoryName } from '../types';

const CATEGORY_NOTES: Record<CategoryName, string> = {
  Starters: 'Burrata, charred octopus & hearth breads',
  'Main Course': 'Line-caught fish, risotto & wood-roasted harvests',
  Pizza: '72-hour fermented sourdough blistered at 900°F',
  Burgers: 'Dry-aged Wagyu & crispy plant-crafted stacks',
  Desserts: 'Single-origin espresso tiramisu & warm cacao',
  Beverages: 'Zero-proof botanical spritzes & cold extracts',
};

export const HomePage: React.FC = () => {
  const {
    dishes,
    categories,
    offers,
    reviews,
    navigate,
    subscribeNewsletter,
    t,
  } = useApp();

  const [email, setEmail] = useState('');
  const [newsletterFeedback, setNewsletterFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const featuredDishes = dishes.filter((d) => d.featured && d.available).slice(0, 4);
  const activeOffers = offers.filter((o) => o.active);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setNewsletterFeedback(res);
    if (res.ok) setEmail('');
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative min-h-[540px] lg:min-h-[640px] flex items-end bg-[#171717] overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="ZESTORA wood-fired dining table spread with artisan plates and candlelight"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/50 to-[#171717]/25"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm tracking-widest uppercase text-[#F8F3EA]/80 font-medium">
              San Francisco · Open Hearth Bistro & Wood-Fired Kitchen
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08]">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#F8F3EA]/85 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
              >
                <span>{t.hero.exploreMenu}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('reservation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hero.reserveTable}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
              From the Open Hearth
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              {t.sections.featured}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97745] hover:underline self-start sm:self-auto cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      {/* 3. Restaurant Introduction / Brand Story */}
      <section className="border-y border-[#171717]/10 dark:border-white/10 bg-white/70 dark:bg-[#20201E]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#EFE7DA] dark:bg-[#272623] min-h-[300px]">
              <img
                src={INTERIOR_IMAGE}
                alt="Warm minimalist ZESTORA dining room with dark oak tables and pendant lighting"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#344D3B] dark:text-[#8FB99B] font-semibold">
                Our Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
                {t.sections.story}
              </h2>
              <p className="text-base text-[#171717]/75 dark:text-[#F8F3EA]/75 leading-relaxed">
                Born around an oak-fired brick hearth, ZESTORA pairs slow-fermented grains and coastal California produce with unhurried hospitality. Every dough rests for 72 hours, every sauce is built from whole roasted bones or sun-cured tomatoes, and every table is set for conversation.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#171717]/10 dark:border-white/10">
                <div>
                  <p className="font-mono-num text-xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
                    72 hr
                  </p>
                  <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    Sourdough ferment
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
                    900°F
                  </p>
                  <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    White oak oven
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
                    100%
                  </p>
                  <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                    Seasonal local farms
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171717] dark:bg-[#F8F3EA] text-white dark:text-[#171717] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>{t.actions.ourStory}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
              Curated Kitchen Courses
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              {t.sections.categories}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, idx) => {
            const count = dishes.filter((d) => d.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => navigate('menu', { category: cat })}
                className="group text-left p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/8 dark:border-white/10 hover:border-[#D97745]/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                  <span className="font-mono-num">0{idx + 1}</span>
                  <span className="font-mono-num">{count} dishes</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA] group-hover:text-[#D97745] transition-colors">
                    {cat}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
                    {CATEGORY_NOTES[cat] || 'Seasonal selections prepared to order'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#344D3B] dark:text-[#8FB99B]">
                  <span>Browse {cat}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Special Offers */}
      <section className="bg-[#344D3B] text-[#F8F3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#F8F3EA]/70 font-semibold mb-2">
                Promotions & Tasting Combos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {t.sections.offers}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="text-sm font-medium text-[#F8F3EA] underline underline-offset-4 hover:text-[#D97745] self-start sm:self-auto cursor-pointer"
            >
              Apply a code in Cart
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeOffers.map((offer) => (
              <div
                key={offer.id}
                className="p-6 rounded-2xl bg-[#293E2F] border border-white/10 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#F8F3EA]/70">
                    {offer.type} · Valid until {offer.validUntil}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#F8F3EA]/80 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <div>
                    <span className="block text-[11px] text-[#F8F3EA]/60">Promo Code</span>
                    <span className="font-mono-num text-sm font-semibold text-white tracking-wider">
                      {offer.couponCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(offer.couponCode)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D97745] text-white text-xs font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
                  >
                    {copiedCode === offer.couponCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
            Words from the Dining Room
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            {t.sections.reviews}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <blockquote
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/8 dark:border-white/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D97745] text-[#D97745]" />
                  ))}
                </div>
                <p className="text-sm text-[#171717]/80 dark:text-[#F8F3EA]/80 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
              <footer className="pt-3 border-t border-[#171717]/8 dark:border-white/10">
                <p className="text-sm font-semibold text-[#171717] dark:text-[#F8F3EA]">
                  {rev.customerName}
                </p>
                <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
                  {rev.context} · {rev.date}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 7. Newsletter Subscription */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              {t.sections.newsletter}
            </h2>
            <p className="text-sm text-[#171717]/70 dark:text-[#F8F3EA]/70">
              Receive seasonal menu releases, cellar dinner invitations, and weekend hearth specials.
            </p>
          </div>

          <form onSubmit={handleNewsletter} className="w-full lg:w-auto lg:min-w-[400px]" noValidate>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 rounded-xl bg-[#F8F3EA] dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm text-[#171717] dark:text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#171717] dark:bg-[#D97745] text-white text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
              >
                {t.actions.subscribe}
              </button>
            </div>
            {newsletterFeedback && (
              <p
                className={`mt-2 text-xs ${
                  newsletterFeedback.ok
                    ? 'text-[#344D3B] dark:text-[#8FB99B]'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {newsletterFeedback.message}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
