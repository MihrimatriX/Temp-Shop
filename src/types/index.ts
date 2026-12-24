export interface Product {
  id: number;
  productName: string;
  unitPrice: number;
  unitInStock: number;
  quantityPerUnit: string;
  category?: Category;
  subCategory?: SubCategory;
  description?: string;
  imageUrl?: string;
  discount?: number;
  rating?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: number;
  categoryName: string;
  description?: string;
  imageUrl?: string;
  productCount?: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  subCategories?: SubCategory[];
}

export interface SubCategory {
  id: number;
  subCategoryName: string;
  description?: string;
  imageUrl?: string;
  categoryId: number;
  categoryName?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Campaign {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  discount?: number;
  imageUrl?: string;
  backgroundColor?: string;
  timeLeft?: string;
  buttonText?: string;
  buttonHref?: string;
  isActive: boolean;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
  errors?: string[];
}

export interface ProductFilters {
  categoryId?: number;
  subCategoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
  sortBy?: "name" | "price" | "createdAt";
  sortOrder?: "asc" | "desc";
  pageNumber?: number;
  pageSize?: number;
}

export interface Review {
  id: number;
  userId: number;
  productId: number;
  rating: number;
  title?: string;
  comment?: string;
  isVerified: boolean;
  isHelpful: boolean;
  createdAt: string;
  updatedAt: string;
  userName?: string;
  productName?: string;
  userAvatar?: string;
  photos?: ReviewPhoto[];
  helpfulCount?: number;
  notHelpfulCount?: number;
}

export interface ReviewPhoto {
  id: string;
  url: string;
  alt: string;
}

export interface ProductReviewSummary {
  productId: number;
  averageRating: number;
  totalReviews: number;
  rating1Count: number;
  rating2Count: number;
  rating3Count: number;
  rating4Count: number;
  rating5Count: number;
}

export interface CreateReview {
  productId: number;
  rating: number;
  title?: string;
  comment?: string;
}

export interface UpdateReview {
  rating?: number;
  title?: string;
  comment?: string;
}

// Order related types
export interface OrderDto {
  id: number;
  orderNumber: string;
  userId: number;
  userName: string;
  userEmail: string;
  items: OrderItemDto[];
  totalAmount: number;
  status: string;
  shippingAddress: AddressDto;
  billingAddress: AddressDto;
  paymentMethod: PaymentMethodDto;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItemDto {
  id: number;
  productId: number;
  productName: string;
  productImageUrl?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface CreateOrderDto {
  shippingAddressId: number;
  paymentMethodId: number;
  items: CreateOrderItemDto[];
  notes?: string;
}

export interface CreateOrderItemDto {
  productId: number;
  quantity: number;
}

export interface UpdateOrderStatusDto {
  status: string;
  notes?: string;
}

// Favorite related types
export interface FavoriteDto {
  id: number;
  userId: number;
  productId: number;
  productName: string;
  productImageUrl?: string;
  productPrice: number;
  productDiscount?: number;
  productCategory?: string;
  productInStock: boolean;
  createdAt: Date;
}

export interface AddToFavoritesDto {
  productId: number;
}

// Address related types
export interface AddressDto {
  id: number;
  title: string;
  fullAddress: string;
  city: string;
  district: string;
  postalCode: string;
  phoneNumber?: string;
  isDefault: boolean;
}

export interface CreateAddressDto {
  title: string;
  fullAddress: string;
  city: string;
  district: string;
  postalCode: string;
  phoneNumber?: string;
  isDefault: boolean;
}

export interface UpdateAddressDto {
  title?: string;
  fullAddress?: string;
  city?: string;
  district?: string;
  postalCode?: string;
  phoneNumber?: string;
  isDefault?: boolean;
}

// Payment Method related types
export interface PaymentMethodDto {
  id: number;
  type: "credit_card" | "debit_card" | "bank_transfer";
  cardNumber?: string;
  cardHolderName?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  bankName?: string;
  accountNumber?: string;
  accountHolderName?: string;
}

export interface CreatePaymentMethodDto {
  type: "credit_card" | "debit_card" | "bank_transfer";
  cardNumber?: string;
  cardHolderName?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  bankName?: string;
  accountNumber?: string;
  accountHolderName?: string;
}

export interface UpdatePaymentMethodDto {
  type?: "credit_card" | "debit_card" | "bank_transfer";
  cardNumber?: string;
  cardHolderName?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault?: boolean;
  bankName?: string;
  accountNumber?: string;
  accountHolderName?: string;
}
