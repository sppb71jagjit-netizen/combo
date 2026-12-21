export const WHATSAPP_NUMBER = '919478585383'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function formatRupees(value: number) {
  return `₹${Math.round(value).toLocaleString('en-IN')}`
}

export type CategoryId = 'kirana' | 'manihari' | 'fashion' | 'shoes' | 'kites' | 'combos'

export const CATEGORIES: { id: CategoryId; label: string; short: string; rate: number }[] = [
  { id: 'kirana', label: 'ਕਿਰਾਨਾ ਤੇ ਰੋਜ਼ਾਨਾ ਲੋੜਾਂ', short: 'ਕਿਰਾਨਾ', rate: 0.12 },
  { id: 'manihari', label: 'ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ', short: 'ਮਨਿਹਾਰੀ', rate: 0.4 },
  { id: 'fashion', label: 'ਫ਼ੈਸ਼ਨ ਤੇ ਕੱਪੜੇ', short: 'ਕੱਪੜੇ', rate: 0.35 },
  { id: 'shoes', label: 'ਜੁੱਤੀਆਂ ਤੇ ਫੁੱਟਵੀਅਰ', short: 'ਜੁੱਤੀਆਂ', rate: 0.3 },
  { id: 'kites', label: 'ਪਤੰਗ ਤੇ ਸੀਜ਼ਨਲ', short: 'ਪਤੰਗ', rate: 0.25 },
  { id: 'combos', label: 'ਮੈਗਾ ਕੰਬੋ', short: 'ਕੰਬੋ', rate: 0.5 },
]
