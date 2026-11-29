import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Clock, Flame, Heart, Minus, Plus, Star } from 'lucide-react';
import { DishVisual } from '../components/DishVisual';
import { useApp } from '../context/AppContext';
import { DishTopping, PortionSize } from '../types';

export const FoodDetailsPage: React.FC = () => {
  const {
    dishes,
    selectedDishId,
    navigate,
    addToCart,
    favorites,
    toggleFavorite,
    recordDishView,
  } = useApp();

  const dish = dishes.find((d) => d.id === selectedDishId) || dishes[0];

  const [portionSize, setPortionSize] = useState<PortionSize>('Regular');
  const [quantity, setQuantity] = useState(1);
  const [extraCheese, setExtraCheese] = useState(false);
  const [selectedToppings, setSelectedToppings] = useState<DishTopping[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    if (dish) {
      recordDishView(dish.id);
      setPortionSize('Regular');
      setQuantity(1);
      setExtraCheese(false);
      setSelectedToppings([]);
      setSpecialInstructions('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dish?.id]);

  const dynamicUnitPrice = useMemo(() => {
    if (!dish) return 0;
    const portionMultiplier = portionSize === 'Large' ? 1.3 : 1;
    const cheeseAddon = extraCheese ? 2.5 : 0;
    const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0);
    return Number((dish.price * portionMultiplier + cheeseAddon + toppingsTotal).toFixed(2));
  }, [dish, portionSize, extraCheese, selectedToppings]);

  const totalPrice = Number((dynamicUnitPrice * quantity).toFixed(2));
  const isFav = dish ? favorites.includes(dish.id) : false;

  if (!dish) return null;

  const toggleTopping = (topping: DishTopping) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.id === topping.id)
        ? prev.filter((t) => t.id !== topping.id)
        : [...prev, topping]
    );
  };

  const handleAdd = () => {
    addToCart(dish, quantity, {
      portionSize,
      extraCheese,
      selectedToppings,
      specialInstructions,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigate('menu')}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#171717]/70 dark:text-[#F8F3EA]/70 hover:text-[#D97745] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Menu</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Large Dish Photography + Ingredients */}
        <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFE7DA] dark:bg-[#272623] border border-[#171717]/10 dark:border-white/10">
            <DishVisual
              image={dish.image}
              illustrationKey={dish.illustrationKey}
              alt={dish.name}
            />
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#171717] dark:text-[#F8F3EA]">
              Key Ingredients & Sourcing
            </h2>
            <p className="text-sm text-[#171717]/75 dark:text-[#F8F3EA]/75 leading-relaxed">
              {dish.ingredients.join(' · ')}
            </p>
            <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55 pt-1 font-mono-num">
              Approx. {dish.calories} kcal per regular serving
            </p>
          </div>
        </div>

        {/* Right: Contiguous Purchase & Customization Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 text-xs text-[#171717]/60 dark:text-[#F8F3EA]/60">
              <span>
                {dish.category} · {dish.vegan ? 'Vegan' : dish.vegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-num text-[#171717] dark:text-[#F8F3EA]">
                <Star className="w-3.5 h-3.5 fill-[#D97745] text-[#D97745]" />
                {dish.rating.toFixed(1)} ({dish.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] dark:text-[#F8F3EA]">
                {dish.name}
              </h1>
              <button
                type="button"
                onClick={() => toggleFavorite(dish.id)}
                aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                className="w-10 h-10 rounded-full border border-[#171717]/15 dark:border-white/15 flex items-center justify-center shrink-0 hover:bg-[#171717]/5 cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-[#D97745] text-[#D97745]' : ''}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#171717]/65 dark:text-[#F8F3EA]/65">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D97745]" />
                <span>{dish.prepTimeMinutes} min prep time</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#D97745]" />
                <span>Spice level: {dish.spiceLevel}</span>
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#171717]/75 dark:text-[#F8F3EA]/75 leading-relaxed pt-1">
              {dish.fullDescription}
            </p>
          </div>

          <hr className="border-[#171717]/10 dark:border-white/10" />

          {/* Portion Size */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-[#171717] dark:text-[#F8F3EA]">
              Portion Size
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['Regular', 'Large'] as PortionSize[]).map((size) => {
                const active = portionSize === size;
                const priceForSize = size === 'Large' ? dish.price * 1.3 : dish.price;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPortionSize(size)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D97745] bg-[#D97745]/8 text-[#171717] dark:text-[#F8F3EA]'
                        : 'border-[#171717]/15 dark:border-white/15 text-[#171717]/75 dark:text-[#F8F3EA]/75'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{size}</span>
                      <span className="font-mono-num text-xs">${priceForSize.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55 mt-0.5">
                      {size === 'Regular' ? 'Standard chef portion' : '+30% generous sharing portion'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Extra Cheese & Toppings */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-[#171717] dark:text-[#F8F3EA]">
              Customizations & Add-ons
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-[#171717]/12 dark:border-white/12 cursor-pointer hover:bg-[#F8F3EA]/60 dark:hover:bg-white/5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={extraCheese}
                  onChange={(e) => setExtraCheese(e.target.checked)}
                  className="w-4 h-4 accent-[#D97745]"
                />
                <span className="text-sm text-[#171717] dark:text-[#F8F3EA]">
                  Extra Aged Cheese / Buffalo Mozzarella
                </span>
              </div>
              <span className="font-mono-num text-xs text-[#171717]/70 dark:text-[#F8F3EA]/70">
                +$2.50
              </span>
            </label>

            {dish.availableToppings.map((topping) => {
              const checked = selectedToppings.some((t) => t.id === topping.id);
              return (
                <label
                  key={topping.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-[#171717]/12 dark:border-white/12 cursor-pointer hover:bg-[#F8F3EA]/60 dark:hover:bg-white/5"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTopping(topping)}
                      className="w-4 h-4 accent-[#D97745]"
                    />
                    <span className="text-sm text-[#171717] dark:text-[#F8F3EA]">
                      {topping.name}
                    </span>
                  </div>
                  <span className="font-mono-num text-xs text-[#171717]/70 dark:text-[#F8F3EA]/70">
                    +${topping.price.toFixed(2)}
                  </span>
                </label>
              );
            })}
          </div>

          {/* Special Instructions */}
          <div className="space-y-2">
            <label
              htmlFor="special-instructions"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F8F3EA]"
            >
              Special Kitchen Instructions
            </label>
            <textarea
              id="special-instructions"
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Allergies, dressing on the side, extra crisp..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm text-[#171717] dark:text-[#F8F3EA] focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>

          {/* Quantity & Dynamic Total CTA */}
          <div className="pt-4 border-t border-[#171717]/10 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="inline-flex items-center justify-between sm:justify-start gap-3 px-3 py-2 rounded-xl border border-[#171717]/15 dark:border-white/15">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono-num text-base font-semibold w-6 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-[#171717]/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!dish.available}
              onClick={handleAdd}
              className="flex-1 py-3.5 px-6 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>{dish.available ? 'Add Customized Dish' : 'Currently Unavailable'}</span>
              <span className="font-mono-num">${totalPrice.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
