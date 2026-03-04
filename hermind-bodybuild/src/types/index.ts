// ─── Product types ────────────────────────────────────────────────────────────
export type ProductCategory = 'lingerie' | 'perfume'

export interface Product {
  id: string
  name: string
  brand: string
  price: number          // NGN
  originalPrice?: number
  category: ProductCategory
  subcategory?: string
  images: string[]       // URLs or placeholder gradients
  description: string
  features: string[]
  sizes?: string[]
  stock: number
  badge?: string         // e.g. "New", "Bestseller"
  rating: number
  reviews: number
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
}

// ─── Auth / User ──────────────────────────────────────────────────────────────
export type MembershipTier = 'free' | 'blossom' | 'ember' | 'luminary'

export interface User {
  id: string
  name: string
  email: string
  membershipTier: MembershipTier
  joinDate: string
  avatar?: string
}

// ─── Testimonial ─────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string
  name: string
  title: string
  avatar: string
  quote: string
  rating: number
  service: string
}

// ─── Content Library ─────────────────────────────────────────────────────────
export type ContentType = 'article' | 'video' | 'audio' | 'guide' | 'course'

export interface ContentItem {
  id: string
  title: string
  description: string
  type: ContentType
  category: string
  duration?: string       // e.g. "12 min read", "45 min video"
  author: string
  publishedAt: string
  thumbnail: string
  isPremium: boolean
  tier: MembershipTier
  tags: string[]
}

// ─── Membership Plan ─────────────────────────────────────────────────────────
export interface MembershipPlan {
  id: MembershipTier
  name: string
  tagline: string
  price: number           // NGN per month (0 = free)
  annualPrice?: number    // Annual discount price
  features: string[]
  highlight: boolean
  badge?: string
}

// ─── Appointment ─────────────────────────────────────────────────────────────
export type ServiceType = 'counselling' | 'spa' | 'coaching' | 'consultation'

export interface Service {
  id: string
  name: string
  type: ServiceType
  duration: string
  price: number
  description: string
  calendlyUrl?: string
}

// ─── Paystack ─────────────────────────────────────────────────────────────────
export interface PaystackConfig {
  email: string
  amount: number    // in kobo
  currency: string
  ref: string
  publicKey: string
  metadata?: Record<string, unknown>
  onSuccess: (transaction: PaystackTransaction) => void
  onClose: () => void
}

export interface PaystackTransaction {
  reference: string
  status: string
  trans: string
  transaction: string
  message: string
  trxref: string
}

// ─── Global window augmentation ───────────────────────────────────────────────
declare global {
  interface Window {
    PaystackPop: {
      setup(config: Omit<PaystackConfig, 'publicKey'> & { key: string }): {
        openIframe(): void
      }
    }
    JivoChat?: unknown
  }
}
