export type PageId =
  | 'home'
  | 'menu'
  | 'details'
  | 'cart'
  | 'checkout'
  | 'reservation'
  | 'tracking'
  | 'profile'
  | 'about'
  | 'contact'
  | 'admin';

export type CategoryName =
  | 'Starters'
  | 'Main Course'
  | 'Pizza'
  | 'Burgers'
  | 'Desserts'
  | 'Beverages';

export type SpiceLevel = 'None' | 'Mild' | 'Medium' | 'Hot';

export type IllustrationKey =
  | 'focaccia'
  | 'octopus'
  | 'risotto'
  | 'cauliflower'
  | 'truffle_pizza'
  | 'crispy_chicken_burger'
  | 'tiramisu'
  | 'lava_cake'
  | 'citrus_spritz'
  | 'cold_brew';

export interface DishTopping {
  id: string;
  name: string;
  price: number;
}

export interface Dish {
  id: string;
  name: string;
  category: CategoryName;
  description: string;
  fullDescription: string;
  price: number;
  rating: number;
  reviewCount: number;
  prepTimeMinutes: number;
  calories: number;
  ingredients: string[];
  vegetarian: boolean;
  vegan: boolean;
  spicy: boolean;
  spiceLevel: SpiceLevel;
  bestseller: boolean;
  available: boolean;
  featured?: boolean;
  image?: string;
  illustrationKey?: IllustrationKey;
  availableToppings: DishTopping[];
}

export type PortionSize = 'Regular' | 'Large';

export interface DishCustomization {
  portionSize: PortionSize;
  extraCheese: boolean;
  selectedToppings: DishTopping[];
  specialInstructions: string;
}

export interface CartItem {
  cartItemId: string;
  dishId: string;
  name: string;
  category: CategoryName;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  image?: string;
  illustrationKey?: IllustrationKey;
  customization: DishCustomization;
}

export type OrderStatus =
  | 'Order placed'
  | 'Restaurant confirmed'
  | 'Food preparation'
  | 'Ready for pickup / Out for delivery'
  | 'Delivered';

export type PaymentMethod = 'Cash on Delivery (Demo)' | 'UPI (Demo)' | 'Card (Test/Demo Only)';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  tax: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  estimatedMinutes: number;
}

export type SeatingPreference =
  | 'Indoor Dining Room'
  | 'Courtyard Patio'
  | "Chef's Kitchen Counter"
  | 'Private Alcove';

export type ReservationStatus = 'Confirmed' | 'Pending Review' | 'Cancelled' | 'Seated';

export interface Reservation {
  id: string;
  referenceCode: string;
  date: string;
  time: string;
  guests: number;
  seating: SeatingPreference;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  street: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export interface UserProfile {
  isAuthenticated: boolean;
  name: string;
  email: string;
  phone: string;
  dietaryPreference: string;
  addresses: SavedAddress[];
}

export interface Offer {
  id: string;
  title: string;
  type: "Today's Special" | 'Combo Deal' | 'Seasonal Promotion';
  description: string;
  couponCode: string;
  discountPercent?: number;
  discountFlat?: number;
  minOrder?: number;
  validUntil: string;
  active: boolean;
}

export interface Review {
  id: string;
  customerName: string;
  context: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'en' | 'es' | 'fr';
