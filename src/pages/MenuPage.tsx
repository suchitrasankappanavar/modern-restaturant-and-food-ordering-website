import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { useApp } from '../context/AppContext';
import { CategoryName } from '../types';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'prep-asc';

export const MenuPage: React.FC = () => {
  const {
    dishes,
    categories,
    menuCategoryFilter,
    setMenuCategoryFilter,
    recommendedDishes,
    recentlyViewed,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [veganOnly, setVeganOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dishes
      .filter((d) => {
        if (menuCategoryFilter !== 'All' && d.category !== menuCategoryFilter) return false;
        if (vegetarianOnly && !d.vegetarian) return false;
        if (veganOnly && !d.vegan) return false;
        if (spicyOnly && !d.spicy) return false;
        if (availableOnly && !d.available) return false;
        if (q) {
          const hit =
            d.name.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q) ||
            d.ingredients.some((i) => i.toLowerCase().includes(q));
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'prep-asc') return a.prepTimeMinutes - b.prepTimeMinutes;
        return b.rating * b.reviewCount - a.rating * a.reviewCount;
      });
  }, [
    dishes,
    menuCategoryFilter,
    searchQuery,
    sortBy,
    vegetarianOnly,
    veganOnly,
    spicyOnly,
    availableOnly,
  ]);

  const recentDishes = useMemo(
    () =>
      recentlyViewed
        .map((id) => dishes.find((d) => d.id === id))
        .filter((d): d is NonNullable<typeof d> => Boolean(d))
        .slice(0, 3),
    [recentlyViewed, dishes]
  );

  const resetFilters = () => {
    setSearchQuery('');
    setMenuCategoryFilter('All');
    setVegetarianOnly(false);
    setVeganOnly(false);
    setSpicyOnly(false);
    setAvailableOnly(false);
    setSortBy('popular');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717]/10 dark:border-white/10 pb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
            Seasonal Kitchen Selection
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#171717] dark:text-[#F8F3EA]">
            Interactive Food Menu
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#171717]/70 dark:text-[#F8F3EA]/70 max-w-2xl">
            Filter by course or dietary preference, inspect ingredients, and customize portion sizes before adding to your basket.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#171717]/45 dark:text-[#F8F3EA]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dish or ingredient..."
            aria-label="Search menu dishes"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#20201E] border border-[#171717]/15 dark:border-white/15 text-sm text-[#171717] dark:text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745]"
          />
        </div>
      </div>

      {/* Category Filter Tabs + Sort + Dietary Controls */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Food categories">
          {(['All', ...categories] as (CategoryName | 'All')[]).map((cat) => {
            const active = menuCategoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMenuCategoryFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171717] dark:bg-[#D97745] text-white'
                    : 'bg-white dark:bg-[#20201E] text-[#171717]/75 dark:text-[#F8F3EA]/75 border border-[#171717]/10 dark:border-white/10 hover:border-[#171717]/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Dietary:</span>
            </span>
            <button
              type="button"
              onClick={() => setVegetarianOnly((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                vegetarianOnly
                  ? 'bg-[#344D3B] text-white border-[#344D3B]'
                  : 'bg-white dark:bg-[#20201E] text-[#171717]/75 dark:text-[#F8F3EA]/75 border-[#171717]/15 dark:border-white/15'
              }`}
            >
              Vegetarian
            </button>
            <button
              type="button"
              onClick={() => setVeganOnly((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                veganOnly
                  ? 'bg-[#344D3B] text-white border-[#344D3B]'
                  : 'bg-white dark:bg-[#20201E] text-[#171717]/75 dark:text-[#F8F3EA]/75 border-[#171717]/15 dark:border-white/15'
              }`}
            >
              Vegan
            </button>
            <button
              type="button"
              onClick={() => setSpicyOnly((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                spicyOnly
                  ? 'bg-[#D97745] text-white border-[#D97745]'
                  : 'bg-white dark:bg-[#20201E] text-[#171717]/75 dark:text-[#F8F3EA]/75 border-[#171717]/15 dark:border-white/15'
              }`}
            >
              Spicy
            </button>
            <button
              type="button"
              onClick={() => setAvailableOnly((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                availableOnly
                  ? 'bg-[#171717] dark:bg-[#F8F3EA] text-white dark:text-[#171717] border-transparent'
                  : 'bg-white dark:bg-[#20201E] text-[#171717]/75 dark:text-[#F8F3EA]/75 border-[#171717]/15 dark:border-white/15'
              }`}
            >
              In Stock Only
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="menu-sort" className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
              Sort by:
            </label>
            <select
              id="menu-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#20201E] border border-[#171717]/15 dark:border-white/15 text-xs font-medium text-[#171717] dark:text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745] cursor-pointer"
            >
              <option value="popular">Popularity & Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="prep-asc">Fastest Prep Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredDishes.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 text-center space-y-4">
          <p className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
            No dishes match these filters
          </p>
          <p className="text-sm text-[#171717]/65 dark:text-[#F8F3EA]/65">
            Try clearing one of your dietary or category filters to see the full hearth menu.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#D97745] text-white text-sm font-semibold cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      )}

      {/* Smart Recommendations */}
      {recommendedDishes.length > 0 && (
        <section className="pt-8 border-t border-[#171717]/10 dark:border-white/10">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-[#D97745]" />
            <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              Recommended for Your Palate
            </h2>
            <span className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55 ml-1">
              Based on your saved favorites & past orders
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} compact />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentDishes.length > 0 && (
        <section className="pt-8 border-t border-[#171717]/10 dark:border-white/10">
          <h2 className="font-display text-2xl font-semibold text-[#171717] dark:text-[#F8F3EA] mb-6">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
