import type { PaystackConfig } from '../types'

// Replace with your actual Paystack public key
export const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ?? 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxx'

export function generateRef(): string {
  return `HMB_${Date.now()}_${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function initiatePayment(config: PaystackConfig): void {
  if (!window.PaystackPop) {
    alert('Paystack is not loaded. Please check your internet connection and try again.')
    return
  }

  const handler = window.PaystackPop.setup({
    key: config.publicKey,
    email: config.email,
    amount: config.amount, // in kobo
    currency: config.currency || 'NGN',
    ref: config.ref,
    metadata: config.metadata,
    callback: config.onSuccess,
    onClose: config.onClose,
  })

  handler.openIframe()
}

export function toKobo(naira: number): number {
  return naira * 100
}
