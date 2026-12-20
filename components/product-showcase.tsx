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
    name: 'Kirana Monthly Combo',
    category: 'kirana',
    image: '/images/kirana.png',
    alt: 'Atta bag, mustard oil, spices and snack packets',
    contents: 'Atta 10kg, Sarson tel 1L, Masale, Namkeen',
    mrp: 2499,
    price: 1599,
  },
  {
    name: 'Manihari Beauty Kit',
    category: 'manihari',
    image: '/images/manihari.png',
    alt: 'Lipsticks, glass bangles, nail polish and hair clips',
    contents: 'Lipstick, Choodiyan set, Nail paint, Clips',
    mrp: 999,
    price: 499,
  },
  {
    name: 'Fashion Style Pack',
    category: 'fashion',
    image: '/images/fashion.png',
    alt: 'Folded kurta, t-shirts and jeans with sunglasses and perfume',
    contents: 'Kurta / T-shirt, Jeans, Sunglasses, Perfume',
    mrp: 2999,
    price: 1599,
  },
  {
    name: 'Sports Sneakers',
    category: 'shoes',
    image: '/images/shoes.png',
    alt: 'White, blue and orange sneakers with a sandal',
    contents: 'Sneakers + Free Chappal, sizes 6–11',
    mrp: 1799,
    price: 899,
  },
  {
    name: 'Patang + Firki Pack',
    category: 'kites',
    image: '/images/kites.png',
    alt: 'Colourful paper kites, a string spool and a pinwheel',
    contents: '10 Patang, Dor charkhi, 2 Firki',
    mrp: 699,
    price: 399,
  },
  {
    name: 'Ghar Mega Combo',
    category: 'combos',
    image: '/images/mega-combo.png',
    alt: 'Gift box overflowing with groceries, a shirt, sneakers and a kite',
    contents: 'Kirana + Kapde + Shoes + Manihari',
    mrp: 4999,
    price: 2499,
  },
]

const TABS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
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
            Samaan Dekho — Category & Combo Offers
          </h2>
          <p className="text-muted-foreground text-pretty">Sab kuch MRP to kaafi ghat, Chamkaur Sahib vich same day.</p>
        </div>

        <div role="group" aria-label="Category filter" className="flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={cn(
                'rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors',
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
                      UP TO 50% OFF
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
                        <span className="sr-only">MRP </span>
                        {formatRupees(p.mrp)}
                      </span>
                      <span className="rounded-md bg-gold px-2 py-0.5 text-xs font-extrabold text-gold-foreground">
                        {off}% OFF
                      </span>
                    </div>
                    <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-heading text-sm font-bold text-secondary-foreground">
                      <Truck className="size-3.5" aria-hidden="true" />
                      Chamkaur Sahib Same-Day Delivery
                    </p>
                    <a
                      href={whatsappLink(`Sat Sri Akal! Mainu "${p.name}" chahida hai (${formatRupees(p.price)}). Delivery: Chamkaur Sahib.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-heading text-lg font-bold text-primary-foreground transition-colors hover:bg-accent"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Order Karo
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
