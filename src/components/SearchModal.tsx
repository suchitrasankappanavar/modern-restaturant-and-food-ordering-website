import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DishVisual } from './DishVisual';

export const SearchModal: React.FC = () => {
  const { searchModalOpen, setSearchModalOpen, dishes, navigate, addToCart } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchModalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [searchModalOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(!searchModalOpen);
      } else if (e.key === 'Escape' && searchModalOpen) {
        setSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchModalOpen, setSearchModalOpen]);

  if (!searchModalOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = dishes
    .filter((d) => {
      if (!trimmed) return d.featured || d.bestseller;
      return (
        d.name.toLowerCase().includes(trimmed) ||
        d.category.toLowerCase().includes(trimmed) ||
        d.description.toLowerCase().includes(trimmed) ||
        d.ingredients.some((i) => i.toLowerCase().includes(trimmed))
      );
    })
    .slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search menu dishes"
      onClick={() => setSearchModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#171717]/10 dark:border-white/10">
          <Search className="w-5 h-5 text-[#171717]/50 dark:text-[#F8F3EA]/50 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes, ingredients, or categories (e.g. truffle, salmon, vegan)..."
            className="w-full bg-transparent text-sm text-[#171717] dark:text-[#F8F3EA] placeholder:text-[#171717]/45 dark:placeholder:text-[#F8F3EA]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchModalOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-lg hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4 text-[#171717]/70 dark:text-[#F8F3EA]/70" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#171717]/5 dark:divide-white/5">
          {matches.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#171717]/60 dark:text-[#F8F3EA]/60">
              No dishes matched "{query}". Try searching for Margherita, Burrata, Salmon, or Tiramisu.
            </div>
          ) : (
            matches.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#F8F3EA]/60 dark:hover:bg-white/5 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSearchModalOpen(false);
                    navigate('details', { dishId: dish.id });
                  }}
                  className="flex items-center gap-3.5 text-left min-w-0 flex-1 cursor-pointer"
                >
                  <div className="w-14 h-12 rounded-lg overflow-hidden shrink-0">
                    <DishVisual
                      image={dish.image}
                      illustrationKey={dish.illustrationKey}
                      alt={dish.name}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#171717] dark:text-[#F8F3EA] truncate">
                      {dish.name}
                    </p>
                    <p className="text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
                      {dish.category} · {dish.prepTimeMinutes} min ·{' '}
                      <span className="font-mono-num">${dish.price.toFixed(2)}</span>
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={!dish.available}
                    onClick={() => addToCart(dish)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#171717] dark:bg-[#D97745] text-white disabled:opacity-40 cursor-pointer"
                  >
                    {dish.available ? 'Add' : 'Sold Out'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-3 bg-[#F8F3EA]/70 dark:bg-[#171717] border-t border-[#171717]/10 dark:border-white/10 flex items-center justify-between text-xs">
          <span className="text-[#171717]/60 dark:text-[#F8F3EA]/60">
            {trimmed ? `Showing ${matches.length} results` : 'Popular & Signature Picks'}
          </span>
          <button
            type="button"
            onClick={() => {
              setSearchModalOpen(false);
              navigate('menu');
            }}
            className="inline-flex items-center gap-1 font-medium text-[#D97745] hover:underline cursor-pointer"
          >
            <span>Browse Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
