import React from 'react';
import { ArrowRight, Leaf, Flame, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_IMAGE, INTERIOR_IMAGE } from '../data/initialData';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* Header & History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold">
            Established 2019 · San Francisco
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            A Neighborhood Hearth Built on Patience & Craft
          </h1>
          <p className="text-base text-[#171717]/75 dark:text-[#F8F3EA]/75 leading-relaxed">
            ZESTORA began with a single masonry oven, a handful of heritage wheat growers, and a simple conviction: great dining feels both unhurried and deeply alive. Every service starts at dawn when our bakers fold 72-hour sourdough starter and our cooks receive harvest crates from coastal California farms.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D97745] text-white text-sm font-semibold cursor-pointer"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('reservation')}
              className="px-5 py-3 rounded-xl border border-[#171717]/15 dark:border-white/15 text-sm font-semibold cursor-pointer"
            >
              Book a Table
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFE7DA] dark:bg-[#272623]">
          <img
            src={INTERIOR_IMAGE}
            alt="ZESTORA main dining room"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Brand Mission & Quality Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-3">
          <Leaf className="w-6 h-6 text-[#344D3B] dark:text-[#8FB99B]" />
          <h2 className="font-display text-2xl font-semibold">Fresh Ingredient Sourcing</h2>
          <p className="text-sm text-[#171717]/70 dark:text-[#F8F3EA]/70 leading-relaxed">
            We partner directly with family orchards in Sonoma, organic dairy producers, and hook-and-line fisheries to keep menus hyper-seasonal.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-3">
          <Flame className="w-6 h-6 text-[#D97745]" />
          <h2 className="font-display text-2xl font-semibold">Live White-Oak Hearth</h2>
          <p className="text-sm text-[#171717]/70 dark:text-[#F8F3EA]/70 leading-relaxed">
            Our custom brick oven burns seasoned Californian white oak at 900°F, lending unmistakable blistered char and smoke to pizzas, seafood, and roasted vegetables.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-3">
          <Award className="w-6 h-6 text-[#D97745]" />
          <h2 className="font-display text-2xl font-semibold">Zero-Waste Kitchen Prep</h2>
          <p className="text-sm text-[#171717]/70 dark:text-[#F8F3EA]/70 leading-relaxed">
            Vegetable trimmings become fermented stocks, leftover sourdough loaves feed our crumble toppings, and every dish is plated to order.
          </p>
        </div>
      </section>

      {/* Chef Introduction */}
      <section className="p-8 sm:p-12 rounded-2xl bg-[#171717] text-[#F8F3EA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#262624] border border-white/10">
            <img
              src={HERO_IMAGE}
              alt="Chef Marco Bellini hearth tasting spread"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold">
            Executive Chef & Culinary Director
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Chef Marco Bellini
          </h2>
          <p className="text-sm sm:text-base text-[#F8F3EA]/80 leading-relaxed">
            Trained in Emilia-Romagna before spending a decade leading coastal Californian kitchens, Chef Marco founded ZESTORA to unite Italian fermentation traditions with Pacific Northwest seafood and bold open-fire vegetables.
          </p>
          <p className="text-sm italic text-[#F8F3EA]/65">
            "We never hide an ingredient behind heavy sauces. When tomatoes are picked ripe and dough is fermented with patience, fire does the rest."
          </p>
        </div>
      </section>

      {/* Restaurant Gallery */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-3xl font-semibold">Inside the Dining Room & Kitchen</h2>
          <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65 mt-1">
            Scenes from evening service, handmade stoneware, and the open hearth.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src="/src/assets/images/dish_truffle_burrata_1795921620176.jpg"
              alt="Truffle burrata plated on stoneware"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src="/src/assets/images/dish_woodfired_pizza_1795921619585.jpg"
              alt="Wood-fired blistered sourdough Margherita"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src="/src/assets/images/dish_herb_salmon_1795921621686.jpg"
              alt="Crispy skin salmon with saffron emulsion"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
