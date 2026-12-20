export const WHATSAPP_NUMBER = '919999999999'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function formatRupees(value: number) {
  return `₹${Math.round(value).toLocaleString('en-IN')}`
}

export type CategoryId = 'kirana' | 'manihari' | 'fashion' | 'shoes' | 'kites' | 'combos'

export const CATEGORIES: { id: CategoryId; label: string; short: string; rate: number }[] = [
  { id: 'kirana', label: 'Kirana & Daily Needs', short: 'Kirana', rate: 0.12 },
  { id: 'manihari', label: 'Manihari & Cosmetics', short: 'Manihari', rate: 0.4 },
  { id: 'fashion', label: 'Fashion & Clothes', short: 'Clothes', rate: 0.35 },
  { id: 'shoes', label: 'Shoes & Footwear', short: 'Shoes', rate: 0.3 },
  { id: 'kites', label: 'Kites & Seasonal', short: 'Kites', rate: 0.25 },
  { id: 'combos', label: 'Mega Combos', short: 'Combos', rate: 0.5 },
]
