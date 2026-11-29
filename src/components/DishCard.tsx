import React from 'react';
import { Heart, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Dish } from '../types';
import { DishVisual } from './DishVisual';

interface DishCardProps {
  dish: Dish;
  compact?: boolean;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, compact = false }) => {
  const { navigate, addToCart, favorites, toggleFavorite, t } = useApp();
  const isFav = favorites.includes(dish.id);

  const dietaryLabels: string[] = [];
  if (dish.vegan) dietaryLabels.push('Vegan');
  else if (dish.vegetarian) dietaryLabels.push('Vegetarian');
  if (dish.spicy) dietaryLabels.push(`Spicy · ${dish.spiceLevel}`);

  return (
    <article className="group flex flex-col rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/8 dark:border-white/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image Canvas */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE7DA] dark:bg-[#272623]">
        <button
          type="button"
          onClick={() => navigate('details', { dishId: dish.id })}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745]"
          aria-label={`View details for ${dish.name}`}
        >
          <DishVisual
            image={dish.image}
            illustrationKey={dish.illustrationKey}
            alt={dish.name}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        {/* Favorite Toggle */}
        <button
          type="button"
          onClick={() => toggleFavorite(dish.id)}
          aria-label={isFav ? `Remove ${dish.name} from favorites` : `Save ${dish.name} to favorites`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-[#171717]/85 backdrop-blur-xs flex items-center justify-center text-[#171717] dark:text-[#F8F3EA] hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97745]"
        >
          <Heart
            className={`w-4 h-4 ${isFav ? 'fill-[#D97745] text-[#D97745]' : ''}`}
          />
        </button>

        {/* Sold Out Overlay */}
        {!dish.available && (
          <div className="absolute inset-0 bg-[#171717]/60 flex items-center justify-center pointer-events-none">
            <span className="px-3 py-1 rounded bg-[#171717] text-white text-xs font-medium tracking-wide">
              Currently Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
          <span className="truncate">
            {dish.category}
            {dish.bestseller ? ' · Bestseller' : ''}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 font-mono-num text-[#171717] dark:text-[#F8F3EA]">
            <Star className="w-3.5 h-3.5 fill-[#D97745] text-[#D97745]" />
            {dish.rating.toFixed(1)}
          </span>
        </div>

        {/* Title & Price */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-[#171717] dark:text-[#F8F3EA]">
            <button
              type="button"
              onClick={() => navigate('details', { dishId: dish.id })}
              className="text-left hover:text-[#D97745] transition-colors cursor-pointer"
            >
              {dish.name}
            </button>
          </h3>
          <span className="font-mono-num text-base font-semibold text-[#171717] dark:text-[#F8F3EA] shrink-0">
            ${dish.price.toFixed(2)}
          </span>
        </div>

        {!compact && (
          <p className="text-sm text-[#171717]/70 dark:text-[#F8F3EA]/70 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>
        )}

        {/* Prep time & Dietary unboxed metadata */}
        <div className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55 pt-1 mt-auto">
          <span>{dish.prepTimeMinutes} min prep</span>
          {dietaryLabels.length > 0 && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-[#344D3B] dark:text-[#8FB99B] font-medium">
                {dietaryLabels.join(' · ')}
              </span>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center gap-2.5 border-t border-[#171717]/8 dark:border-white/10">
          <button
            type="button"
            onClick={() => navigate('details', { dishId: dish.id })}
            className="flex-1 py-2 px-3 rounded-lg border border-[#171717]/15 dark:border-white/15 text-xs font-medium text-[#171717] dark:text-[#F8F3EA] hover:bg-[#171717]/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.actions.viewDetails}
          </button>
          <button
            type="button"
            disabled={!dish.available}
            onClick={() => addToCart(dish, 1)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#171717] dark:bg-[#D97745] text-white text-xs font-medium hover:bg-[#2c2c2c] dark:hover:bg-[#c56737] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{dish.available ? t.actions.addToCart : 'Unavailable'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
