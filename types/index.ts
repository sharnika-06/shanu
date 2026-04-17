// types/index.ts — Central type definitions for MindCart

export interface PlatformPrice {
  platform: string;
  price: number;
  url: string;
}

export interface MockReview {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  stock: number;
  tags: string[];
  platformPrices: PlatformPrice[];
  reviews?: MockReview[];
  createdAt: string;
}

export interface CartItemType {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  addedAt: string;
  product?: Product;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: string;
  address?: DeliveryAddress;
  payment?: string;
  createdAt: string;
}

export interface DeliveryAddress {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  city: string;
  state: string;
}

export interface UserAnalyticsData {
  id: string;
  userId: string;
  date: string;
  amountSpent: number;
  amountSaved: number;
  mode: 'FOCUS' | 'EXPLORE';
  productsViewed: number;
  productsBought: number;
}

export interface BadgeType {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
}

export interface UserBadgeType {
  id: string;
  userId: string;
  badgeId: string;
  earnedAt: string;
  badge?: BadgeType;
}

export interface DashboardData {
  weeklySpending: { date: string; amount: number }[];
  categoryBreakdown: { category: string; amount: number }[];
  monthlySummary: {
    totalSpent: number;
    ordersPlaced: number;
    avgPerOrder: number;
  };
  totalSaved: number;
  streak: number;
  badges: (UserBadgeType & { badge: BadgeType })[];
  allBadges: BadgeType[];
}

export interface SearchFilters {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'newest';
  page?: number;
  limit?: number;
}

export interface Notification {
  id: string;
  type: 'badge' | 'budget' | 'deal' | 'info';
  title: string;
  message: string;
  timestamp: Date;
}
