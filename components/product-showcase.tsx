'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Truck, MessageCircle } from 'lucide-react'
import { CATEGORIES, type CategoryId, formatRupees, whatsappLink } from '@/lib/combo'
import { cn } from '@/lib/utils'

type Product = {
  name: string
  category: CategoryId
  image: string
  alt: string
  contents: string
  mrp: number
  price: number
}

const PRODUCTS: Product[] = [
  {
    name: 'ਕਿਰਾਨਾ ਮਹੀਨਾਵਾਰ ਕੰਬੋ',
    category: 'kirana',
    image: '/images/kirana.png',
    alt: 'ਆਟੇ ਦੀ ਬੋਰੀ, ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ, ਮਸਾਲੇ ਤੇ ਨਮਕੀਨ ਦੇ ਪੈਕਟ',
    contents: 'ਆਟਾ 10 ਕਿਲੋ, ਸਰ੍ਹੋਂ ਤੇਲ 1 ਲੀਟਰ, ਮਸਾਲੇ, ਨਮਕੀਨ',
    mrp: 2499,
    price: 1599,
  },
  {
    name: 'ਮਨਿਹਾਰੀ ਬਿਊਟੀ ਕਿੱਟ',
    category: 'manihari',
    image: '/images/manihari.png',
    alt: 'ਲਿਪਸਟਿਕ, ਕੱਚ ਦੀਆਂ ਚੂੜੀਆਂ, ਨੇਲ ਪਾਲਿਸ਼ ਤੇ ਵਾਲਾਂ ਦੀਆਂ ਕਲਿੱਪਾਂ',
    contents: 'ਲਿਪਸਟਿਕ, ਚੂੜੀਆਂ ਦਾ ਸੈੱਟ, ਨੇਲ ਪੇਂਟ, ਕਲਿੱਪਾਂ',
    mrp: 999,
    price: 499,
  },
  {
    name: 'ਫ਼ੈਸ਼ਨ ਸਟਾਈਲ ਪੈਕ',
    category: 'fashion',
    image: '/images/fashion.png',
    alt: 'ਤਹਿ ਕੀਤੇ ਕੁੜਤੇ, ਟੀ-ਸ਼ਰਟਾਂ ਤੇ ਜੀਨਜ਼, ਨਾਲ ਐਨਕਾਂ ਤੇ ਪਰਫ਼ਿਊਮ',
    contents: 'ਕੁੜਤਾ / ਟੀ-ਸ਼ਰਟ, ਜੀਨਜ਼, ਧੁੱਪ ਦੀਆਂ ਐਨਕਾਂ, ਪਰਫ਼ਿਊਮ',
    mrp: 2999,
    price: 1599,
  },
  {
    name: 'ਸਪੋਰਟਸ ਬੂਟ',
    category: 'shoes',
    image: '/images/shoes.png',
    alt: 'ਚਿੱਟੇ, ਨੀਲੇ ਤੇ ਸੰਤਰੀ ਬੂਟ ਨਾਲ ਇੱਕ ਸੈਂਡਲ',
    contents: 'ਬੂਟ + ਮੁਫ਼ਤ ਚੱਪਲ, ਸਾਈਜ਼ 6–11',
    mrp: 1799,
    price: 899,
  },
  {
    name: 'ਪਤੰਗ + ਫਿਰਕੀ ਪੈਕ',
    category: 'kites',
    image: '/images/kites.png',
    alt: 'ਰੰਗ-ਬਿਰੰਗੀਆਂ ਪਤੰਗਾਂ, ਡੋਰ ਦੀ ਚਰਖੜੀ ਤੇ ਫਿਰਕੀ',
    contents: '10 ਪਤੰਗਾਂ, ਡੋਰ ਚਰਖੜੀ, 2 ਫਿਰਕੀਆਂ',
    mrp: 699,
    price: 399,
  },
  {
    name: 'ਘਰ ਮੈਗਾ ਕੰਬੋ',
    category: 'combos',
    image: '/images/mega-combo.png',
    alt: 'ਕਿਰਾਨੇ, ਕਮੀਜ਼, ਬੂਟਾਂ ਤੇ ਪਤੰਗ ਨਾਲ ਭਰਿਆ ਤੋਹਫ਼ਾ ਡੱਬਾ',
    contents: 'ਕਿਰਾਨਾ + ਕੱਪੜੇ + ਜੁੱਤੀਆਂ + ਮਨਿਹਾਰੀ',
    mrp: 4999,
    price: 2499,
  },
]

const TABS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'ਸਾਰੇ' },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
]

export function ProductShowcase() {
  const [active, setActive] = useState<CategoryId | 'all'>('all')
  const visible = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  return (
    <section id="samaan" aria-labelledby="samaan-title" className="scroll-mt-28 py-14 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4">
        <div className="flex flex-col gap-2 text-center">
          <h2 id="samaan-title" className="font-heading text-2xl font-extrabold text-primary text-balance sm:text-4xl">
            ਸਮਾਨ ਦੇਖੋ — ਸ਼੍ਰੇਣੀਆਂ ਤੇ ਕੰਬੋ ਆਫ਼ਰ
          </h2>
          <p className="text-muted-foreground text-pretty">ਸਭ ਕੁਝ ਐਮ.ਆਰ.ਪੀ. ਤੋਂ ਕਾਫ਼ੀ ਘੱਟ, ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਸੇਮ ਡੇ।</p>
        </div>

        <div role="group" aria-label="ਸ਼੍ਰੇਣੀ ਚੁਣੋ" className="flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={cn(
                'rounded-full border-2 px-4 py-2 font-heading text-base font-bold transition-colors',
                active === t.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary/50',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const off = Math.round(((p.mrp - p.price) / p.mrp) * 100)
            return (
              <li key={p.name}>
                <article className="depth-3d flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card">
                  <div className="gloss relative aspect-[4/3] bg-muted">
                    <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="badge-gold absolute left-3 top-3 z-10 rounded-full bg-gold px-3 py-1 font-heading text-sm font-extrabold text-gold-foreground">
                      50% ਤੱਕ ਛੋਟ
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-heading text-xl font-bold text-foreground">{p.name}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{p.contents}</p>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-heading text-2xl font-extrabold text-primary">{formatRupees(p.price)}</span>
                      <span className="text-sm text-muted-foreground line-through">
                        <span className="sr-only">ਐਮ.ਆਰ.ਪੀ. </span>
                        {formatRupees(p.mrp)}
                      </span>
                      <span className="rounded-md bg-gold px-2 py-0.5 font-heading text-sm font-extrabold text-gold-foreground">
                        {off}% ਛੋਟ
                      </span>
                    </div>
                    <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-heading text-sm font-bold text-secondary-foreground">
                      <Truck className="size-3.5" aria-hidden="true" />
                      ਚਮਕੌਰ ਸਾਹਿਬ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ
                    </p>
                    <a
                      href={whatsappLink(`ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ "${p.name}" ਚਾਹੀਦਾ ਹੈ (${formatRupees(p.price)})। ਡਿਲੀਵਰੀ: ਚਮਕੌਰ ਸਾਹਿਬ।`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-heading text-lg font-bold text-primary-foreground transition-colors hover:bg-accent"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      ਆਰਡਰ ਕਰੋ
                    </a>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
