import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_DISHES,
  INITIAL_OFFERS,
  INITIAL_ORDERS,
  INITIAL_RESERVATIONS,
  INITIAL_REVIEWS,
  INITIAL_USER,
} from '../data/initialData';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CartItem,
  CategoryName,
  ContactMessage,
  Dish,
  DishCustomization,
  LanguageCode,
  Offer,
  Order,
  OrderStatus,
  PageId,
  PaymentMethod,
  Reservation,
  ReservationStatus,
  Review,
  SavedAddress,
  SeatingPreference,
  ThemeMode,
  UserProfile,
} from '../types';

const STORAGE_KEYS = {
  CART: 'zestora_cart_v1',
  COUPON: 'zestora_coupon_v1',
  FAVORITES: 'zestora_favorites_v1',
  RECENT: 'zestora_recent_v1',
  ORDERS: 'zestora_orders_v1',
  RESERVATIONS: 'zestora_reservations_v1',
  DISHES: 'zestora_dishes_v1',
  CATEGORIES: 'zestora_categories_v1',
  OFFERS: 'zestora_offers_v1',
  USER: 'zestora_user_v1',
  THEME: 'zestora_theme_v1',
  LANG: 'zestora_lang_v1',
  MESSAGES: 'zestora_messages_v1',
  NEWSLETTER: 'zestora_newsletter_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  activePage: PageId;
  navigate: (page: PageId, options?: { dishId?: string; category?: CategoryName | 'All'; orderId?: string }) => void;
  selectedDishId: string;
  menuCategoryFilter: CategoryName | 'All';
  setMenuCategoryFilter: (cat: CategoryName | 'All') => void;
  trackedOrderId: string;
  setTrackedOrderId: (id: string) => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;

  theme: ThemeMode;
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (typeof TRANSLATIONS)['en'];

  dishes: Dish[];
  categories: CategoryName[];
  offers: Offer[];
  reviews: Review[];
  orders: Order[];
  reservations: Reservation[];
  contactMessages: ContactMessage[];
  newsletterEmails: string[];

  cart: CartItem[];
  appliedCoupon: string;
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartTax: number;
  cartDeliveryFee: number;
  cartTotal: number;
  couponError: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  addToCart: (dish: Dish, quantity?: number, customization?: Partial<DishCustomization>) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;

  favorites: string[];
  toggleFavorite: (dishId: string) => void;
  recentlyViewed: string[];
  recordDishView: (dishId: string) => void;
  recommendedDishes: Dish[];

  user: UserProfile;
  signInDemo: (name: string, email: string) => void;
  signOutDemo: () => void;
  updateUserProfile: (updates: Partial<Pick<UserProfile, 'name' | 'email' | 'phone' | 'dietaryPreference'>>) => void;
  addSavedAddress: (address: Omit<SavedAddress, 'id'>) => void;
  removeSavedAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  placeOrder: (details: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
  }) => Order;
  advanceOrderStage: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  submitReservation: (data: {
    date: string;
    time: string;
    guests: number;
    seating: SeatingPreference;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    specialRequests: string;
  }) => { ok: true; reservation: Reservation } | { ok: false; error: string };
  updateReservationStatus: (id: string, status: ReservationStatus) => void;

  addDish: (dish: Omit<Dish, 'id' | 'rating' | 'reviewCount'>) => void;
  updateDish: (id: string, updates: Partial<Dish>) => void;
  deleteDish: (id: string) => void;
  addCategory: (name: CategoryName) => void;
  toggleOfferActive: (id: string) => void;
  addOffer: (offer: Omit<Offer, 'id'>) => void;
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => void;
  markMessageRead: (id: string) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };

  toasts: ToastMessage[];
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const ORDER_STAGES: OrderStatus[] = [
  'Order placed',
  'Restaurant confirmed',
  'Food preparation',
  'Ready for pickup / Out for delivery',
  'Delivered',
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedDishId, setSelectedDishId] = useState<string>(INITIAL_DISHES[0].id);
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<CategoryName | 'All'>('All');
  const [trackedOrderId, setTrackedOrderId] = useState<string>(INITIAL_ORDERS[0].id);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() => readStorage<ThemeMode>(STORAGE_KEYS.THEME, 'light'));
  const [language, setLanguage] = useState<LanguageCode>(() => readStorage<LanguageCode>(STORAGE_KEYS.LANG, 'en'));

  const [dishes, setDishes] = useState<Dish[]>(() => readStorage<Dish[]>(STORAGE_KEYS.DISHES, INITIAL_DISHES));
  const [categories, setCategories] = useState<CategoryName[]>(() =>
    readStorage<CategoryName[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  );
  const [offers, setOffers] = useState<Offer[]>(() => readStorage<Offer[]>(STORAGE_KEYS.OFFERS, INITIAL_OFFERS));
  const [reviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS));
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    readStorage<Reservation[]>(STORAGE_KEYS.RESERVATIONS, INITIAL_RESERVATIONS)
  );
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() =>
    readStorage<ContactMessage[]>(STORAGE_KEYS.MESSAGES, [])
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, [])
  );

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [appliedCoupon, setAppliedCoupon] = useState<string>(() => readStorage<string>(STORAGE_KEYS.COUPON, ''));
  const [couponError, setCouponError] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.FAVORITES, ['dish-truffle-burrata', 'dish-neapolitan-margherita'])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.RECENT, ['dish-truffle-burrata', 'dish-herb-salmon'])
  );
  const [user, setUser] = useState<UserProfile>(() => readStorage<UserProfile>(STORAGE_KEYS.USER, INITIAL_USER));
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DISHES, JSON.stringify(dishes));
  }, [dishes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(newsletterEmails));
  }, [newsletterEmails]);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const navigate: AppContextValue['navigate'] = (page, options) => {
    if (options?.dishId) {
      setSelectedDishId(options.dishId);
      setRecentlyViewed((prev) => [options.dishId!, ...prev.filter((id) => id !== options.dishId)].slice(0, 6));
    }
    if (options?.category !== undefined) {
      setMenuCategoryFilter(options.category);
    }
    if (options?.orderId) {
      setTrackedOrderId(options.orderId);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => Number(cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2)),
    [cart]
  );

  const activeCouponObj = useMemo(() => {
    if (!appliedCoupon) return undefined;
    return offers.find((o) => o.active && o.couponCode.toUpperCase() === appliedCoupon.toUpperCase());
  }, [appliedCoupon, offers]);

  const cartDiscount = useMemo(() => {
    if (!activeCouponObj || cartSubtotal === 0) return 0;
    if (activeCouponObj.minOrder && cartSubtotal < activeCouponObj.minOrder) return 0;
    if (activeCouponObj.discountPercent) {
      return Number(((cartSubtotal * activeCouponObj.discountPercent) / 100).toFixed(2));
    }
    if (activeCouponObj.discountFlat) {
      return Math.min(cartSubtotal, activeCouponObj.discountFlat);
    }
    return 0;
  }, [activeCouponObj, cartSubtotal]);

  const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscount);
  const cartTax = Number((discountedSubtotal * 0.085).toFixed(2));
  const cartDeliveryFee = cartSubtotal === 0 ? 0 : cartSubtotal >= 50 ? 0 : 4.5;
  const cartTotal = Number((discountedSubtotal + cartTax + cartDeliveryFee).toFixed(2));

  const applyCoupon = (code: string): boolean => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setCouponError('Please enter a coupon code.');
      return false;
    }
    const found = offers.find((o) => o.active && o.couponCode.toUpperCase() === trimmed);
    if (!found) {
      setCouponError('Coupon code is invalid or expired.');
      return false;
    }
    if (found.minOrder && cartSubtotal < found.minOrder) {
      setCouponError(`Minimum order of $${found.minOrder.toFixed(2)} required for ${found.couponCode}.`);
      return false;
    }
    setAppliedCoupon(found.couponCode);
    setCouponError('');
    showToast(`Applied coupon ${found.couponCode}`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon('');
    setCouponError('');
  };

  const addToCart = (dish: Dish, quantity = 1, customizationInput?: Partial<DishCustomization>) => {
    if (!dish.available) {
      showToast(`${dish.name} is currently sold out.`, 'error');
      return;
    }
    const customization: DishCustomization = {
      portionSize: customizationInput?.portionSize || 'Regular',
      extraCheese: Boolean(customizationInput?.extraCheese),
      selectedToppings: customizationInput?.selectedToppings || [],
      specialInstructions: customizationInput?.specialInstructions?.trim() || '',
    };

    const portionMultiplier = customization.portionSize === 'Large' ? 1.3 : 1;
    const cheeseAddon = customization.extraCheese ? 2.5 : 0;
    const toppingsSum = customization.selectedToppings.reduce((s, t) => s + t.price, 0);
    const unitPrice = Number((dish.price * portionMultiplier + cheeseAddon + toppingsSum).toFixed(2));

    const signature = JSON.stringify({
      dishId: dish.id,
      portionSize: customization.portionSize,
      extraCheese: customization.extraCheese,
      toppings: customization.selectedToppings.map((t) => t.id).sort(),
      notes: customization.specialInstructions,
    });

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === signature);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === signature ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: signature,
          dishId: dish.id,
          name: dish.name,
          category: dish.category,
          basePrice: dish.price,
          unitPrice,
          quantity,
          image: dish.image,
          illustrationKey: dish.illustrationKey,
          customization,
        },
      ];
    });
    showToast(`Added ${dish.name} to cart`, 'success');
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon('');
    setCouponError('');
  };

  const toggleFavorite = (dishId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(dishId);
      showToast(exists ? 'Removed from favorites' : 'Saved to favorites', 'info');
      return exists ? prev.filter((id) => id !== dishId) : [dishId, ...prev];
    });
  };

  const recordDishView = (dishId: string) => {
    setRecentlyViewed((prev) => [dishId, ...prev.filter((id) => id !== dishId)].slice(0, 6));
  };

  const recommendedDishes = useMemo(() => {
    const preferredCategories = new Set<CategoryName>();
    favorites.forEach((favId) => {
      const d = dishes.find((x) => x.id === favId);
      if (d) preferredCategories.add(d.category);
    });
    orders.forEach((order) => {
      order.items.forEach((item) => preferredCategories.add(item.category));
    });

    const candidates = dishes.filter((d) => d.available && !favorites.includes(d.id));
    const scored = candidates.sort((a, b) => {
      const aMatch = preferredCategories.has(a.category) ? 1 : 0;
      const bMatch = preferredCategories.has(b.category) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.rating - a.rating;
    });
    return scored.slice(0, 3);
  }, [dishes, favorites, orders]);

  const signInDemo = (name: string, email: string) => {
    setUser((prev) => ({
      ...prev,
      isAuthenticated: true,
      name: name.trim() || prev.name,
      email: email.trim() || prev.email,
    }));
    showToast('Signed in to demo profile', 'success');
  };

  const signOutDemo = () => {
    setUser((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Signed out of demo session', 'info');
  };

  const updateUserProfile = (
    updates: Partial<Pick<UserProfile, 'name' | 'email' | 'phone' | 'dietaryPreference'>>
  ) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile updated', 'success');
  };

  const addSavedAddress = (address: Omit<SavedAddress, 'id'>) => {
    const id = `addr-${Date.now()}`;
    setUser((prev) => {
      const base = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      return {
        ...prev,
        addresses: [...base, { ...address, id }],
      };
    });
    showToast('Address saved', 'success');
  };

  const removeSavedAddress = (id: string) => {
    setUser((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id),
    }));
  };

  const setDefaultAddress = (id: string) => {
    setUser((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
    }));
  };

  const placeOrder: AppContextValue['placeOrder'] = (details) => {
    const maxPrep = cart.reduce((max, item) => {
      const dish = dishes.find((d) => d.id === item.dishId);
      return Math.max(max, dish?.prepTimeMinutes || 15);
    }, 15);

    const newOrder: Order = {
      id: `ZST-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: details.customerName,
      customerEmail: details.customerEmail,
      customerPhone: details.customerPhone,
      deliveryAddress: details.deliveryAddress,
      items: cart,
      subtotal: cartSubtotal,
      discount: cartDiscount,
      couponCode: cartDiscount > 0 ? appliedCoupon : undefined,
      tax: cartTax,
      deliveryFee: cartDeliveryFee,
      total: cartTotal,
      paymentMethod: details.paymentMethod,
      status: 'Order placed',
      createdAt: new Date().toISOString(),
      estimatedMinutes: maxPrep + 12,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setTrackedOrderId(newOrder.id);
    clearCart();
    showToast(`Order ${newOrder.id} placed (Demo)`, 'success');
    return newOrder;
  };

  const advanceOrderStage = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_STAGES.indexOf(order.status);
        const nextStatus = ORDER_STAGES[Math.min(idx + 1, ORDER_STAGES.length - 1)];
        return { ...order, status: nextStatus };
      })
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order ${orderId} updated to ${status}`, 'info');
  };

  const submitReservation: AppContextValue['submitReservation'] = (data) => {
    const duplicate = reservations.find(
      (r) =>
        r.status !== 'Cancelled' &&
        r.date === data.date &&
        r.time === data.time &&
        (r.guestEmail.toLowerCase() === data.guestEmail.toLowerCase() ||
          r.guestPhone.replace(/\D/g, '') === data.guestPhone.replace(/\D/g, ''))
    );

    if (duplicate) {
      return {
        ok: false,
        error: `A booking already exists under ${duplicate.referenceCode} for ${data.date} at ${data.time}. Please choose another slot or check your profile.`,
      };
    }

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      referenceCode: `ZST-RES-${Math.floor(1000 + Math.random() * 9000)}`,
      date: data.date,
      time: data.time,
      guests: data.guests,
      seating: data.seating,
      guestName: data.guestName,
      guestEmail: data.guestEmail,
      guestPhone: data.guestPhone,
      specialRequests: data.specialRequests,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [newReservation, ...prev]);
    showToast(`Table confirmed: ${newReservation.referenceCode}`, 'success');
    return { ok: true, reservation: newReservation };
  };

  const updateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Reservation updated to ${status}`, 'info');
  };

  const addDish = (dishInput: Omit<Dish, 'id' | 'rating' | 'reviewCount'>) => {
    const newDish: Dish = {
      ...dishInput,
      id: `dish-${Date.now()}`,
      rating: 4.8,
      reviewCount: 1,
    };
    setDishes((prev) => [newDish, ...prev]);
    showToast(`Added "${newDish.name}" to menu`, 'success');
  };

  const updateDish = (id: string, updates: Partial<Dish>) => {
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
    showToast('Dish updated', 'success');
  };

  const deleteDish = (id: string) => {
    setDishes((prev) => prev.filter((d) => d.id !== id));
    showToast('Dish removed from menu', 'info');
  };

  const addCategory = (name: CategoryName) => {
    if (!categories.includes(name)) {
      setCategories((prev) => [...prev, name]);
      showToast(`Category "${name}" added`, 'success');
    }
  };

  const toggleOfferActive = (id: string) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  const addOffer = (offer: Omit<Offer, 'id'>) => {
    setOffers((prev) => [{ ...offer, id: `offer-${Date.now()}` }, ...prev]);
    showToast(`Promotional offer "${offer.couponCode}" created`, 'success');
  };

  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => {
    const entry: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      read: false,
    };
    setContactMessages((prev) => [entry, ...prev]);
    showToast('Message recorded in demo inbox', 'success');
  };

  const markMessageRead = (id: string) => {
    setContactMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
  };

  const subscribeNewsletter = (email: string): { ok: boolean; message: string } => {
    const normalized = email.trim().toLowerCase();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
    if (!valid) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    if (newsletterEmails.includes(normalized)) {
      return { ok: true, message: 'You are already subscribed to seasonal dispatches.' };
    }
    setNewsletterEmails((prev) => [normalized, ...prev]);
    return {
      ok: true,
      message: 'Subscribed locally for demo preview. Seasonal menus will appear here.',
    };
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        navigate,
        selectedDishId,
        menuCategoryFilter,
        setMenuCategoryFilter,
        trackedOrderId,
        setTrackedOrderId,
        searchModalOpen,
        setSearchModalOpen,
        theme,
        toggleTheme,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        dishes,
        categories,
        offers,
        reviews,
        orders,
        reservations,
        contactMessages,
        newsletterEmails,
        cart,
        appliedCoupon,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartTax,
        cartDeliveryFee,
        cartTotal,
        couponError,
        applyCoupon,
        removeCoupon,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        favorites,
        toggleFavorite,
        recentlyViewed,
        recordDishView,
        recommendedDishes,
        user,
        signInDemo,
        signOutDemo,
        updateUserProfile,
        addSavedAddress,
        removeSavedAddress,
        setDefaultAddress,
        placeOrder,
        advanceOrderStage,
        updateOrderStatus,
        submitReservation,
        updateReservationStatus,
        addDish,
        updateDish,
        deleteDish,
        addCategory,
        toggleOfferActive,
        addOffer,
        submitContactMessage,
        markMessageRead,
        subscribeNewsletter,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
