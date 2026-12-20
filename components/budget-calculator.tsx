'use client'

import { useState } from 'react'
import { BadgePercent, Check, MessageCircle } from 'lucide-react'
import { CATEGORIES, type CategoryId, formatRupees, whatsappLink } from '@/lib/combo'
import { cn } from '@/lib/utils'

const QUICK_BUDGETS = [500, 1000, 2000]
const MIN_BUDGET = 200
const MAX_BUDGET = 100000

type Offer = { budget: number; rate: number; savings: number; worth: number; items: string[] }

function computeOffer(selected: CategoryId[], budget: number): Offer {
  const cats = CATEGORIES.filter((c) => selected.includes(c.id))
  const baseRate = cats.reduce((sum, c) => sum + c.rate, 0) / cats.length
  const comboBonus = cats.length >= 3 ? 0.04 : cats.length === 2 ? 0.02 : 0
  const budgetBonus = budget >= 2000 ? 0.05 : budget >= 1000 ? 0.03 : 0
  const rate = Math.min(0.5, baseRate + comboBonus + budgetBonus)
  const worth = budget / (1 - rate)
  return { budget, rate, worth, savings: worth - budget, items: cats.map((c) => c.short) }
}

export function BudgetCalculator() {
  const [selected, setSelected] = useState<CategoryId[]>(['kirana'])
  const [budget, setBudget] = useState('1000')
  const [error, setError] = useState('')
  const [offer, setOffer] = useState<Offer | null>(null)

  const toggle = (id: CategoryId) => {
    setOffer(null)
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = Number(budget)
    if (selected.length === 0) {
      setError('Ghat to ghat ik category chuno.')
      setOffer(null)
      return
    }
    if (!Number.isFinite(amount) || amount < MIN_BUDGET || amount > MAX_BUDGET) {
      setError(`Budget ${formatRupees(MIN_BUDGET)} to ${formatRupees(MAX_BUDGET)} vich likho.`)
      setOffer(null)
      return
    }
    setError('')
    setOffer(computeOffer(selected, Math.round(amount)))
  }

  const message = offer
    ? `Sat Sri Akal COMBO APP! Mera budget ${formatRupees(offer.budget)} hai.\nItems: ${offer.items.join(', ')}\nEstimated offer: ${Math.round(offer.rate * 100)}% OFF (${formatRupees(offer.worth)} da samaan, bachat ${formatRupees(offer.savings)}).\nKirpa karke best combo bhejo. Delivery: Chamkaur Sahib.`
    : ''

  return (
    <section id="budget" aria-labelledby="budget-title" className="scroll-mt-28 bg-secondary py-14 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4">
        <div className="flex flex-col gap-3 text-center">
          <p className="mx-auto w-fit rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-gold-foreground">
            Apna Budget Likho & Discount Pao
          </p>
          <h2 id="budget-title" className="font-heading text-2xl font-extrabold text-primary text-balance sm:text-4xl">
            Tusi apne budget de hisab nal paise likh k satho discount le skde ho!
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-3xl border bg-card p-5 shadow-sm sm:p-7 lg:col-span-3" noValidate>
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 font-heading text-lg font-bold text-foreground">1. Ki ki chahida? (Items chuno)</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CATEGORIES.map((c) => {
                  const active = selected.includes(c.id)
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggle(c.id)}
                      aria-pressed={active}
                      className={cn(
                        'flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-3 text-left text-sm font-bold transition-colors',
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:border-primary/50',
                      )}
                    >
                      {c.short}
                      <span
                        className={cn(
                          'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
                          active ? 'border-gold bg-gold text-gold-foreground' : 'border-input',
                        )}
                      >
                        {active && <Check className="size-3" strokeWidth={4} aria-hidden="true" />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="flex flex-col gap-3">
              <label htmlFor="budget-input" className="font-heading text-lg font-bold text-foreground">
                2. Tuhada budget (₹)
              </label>
              <div className="flex items-center gap-2 rounded-xl border-2 border-input bg-background px-3 focus-within:border-accent">
                <span className="text-xl font-bold text-muted-foreground" aria-hidden="true">₹</span>
                <input
                  id="budget-input"
                  type="number"
                  inputMode="numeric"
                  min={MIN_BUDGET}
                  max={MAX_BUDGET}
                  step={50}
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value)
                    setOffer(null)
                  }}
                  className="min-w-0 flex-1 bg-transparent py-3 text-xl font-bold outline-none"
                />
              </div>
              <div className="flex gap-2">
                {QUICK_BUDGETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setBudget(String(amt))
                      setOffer(null)
                    }}
                    aria-pressed={budget === String(amt)}
                    className={cn(
                      'flex-1 rounded-full border-2 py-2 text-sm font-bold transition-colors',
                      budget === String(amt)
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border bg-background text-foreground hover:border-accent',
                    )}
                  >
                    {formatRupees(amt)}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm font-semibold text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-lg font-extrabold text-accent-foreground shadow-lg shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              <BadgePercent className="size-5" aria-hidden="true" />
              Best Discount Offer Pao
            </button>
          </form>

          <div
            aria-live="polite"
            className="flex flex-col gap-5 rounded-3xl bg-primary p-5 text-primary-foreground shadow-xl shadow-primary/20 sm:p-7 lg:col-span-2"
          >
            {offer ? (
              <>
                <p className="text-sm font-semibold text-primary-foreground/80">Tuhada estimated offer</p>
                <div className="flex items-end gap-2">
                  <span className="font-heading text-6xl font-extrabold leading-none text-gold">
                    {Math.round(offer.rate * 100)}%
                  </span>
                  <span className="pb-1 text-lg font-bold">OFF</span>
                </div>
                <dl className="flex flex-col gap-2 rounded-2xl bg-background/10 p-4 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt>Tusi doge</dt>
                    <dd className="font-bold">{formatRupees(offer.budget)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Samaan di value (MRP)</dt>
                    <dd className="font-bold">{formatRupees(offer.worth)}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-primary-foreground/20 pt-2 text-base">
                    <dt className="font-bold">Tuhadi bachat</dt>
                    <dd className="font-extrabold text-gold">{formatRupees(offer.savings)}</dd>
                  </div>
                </dl>
                <p className="text-sm leading-relaxed text-primary-foreground/80">Items: {offer.items.join(', ')}</p>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-extrabold text-gold-foreground transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  WhatsApp Te Offer Mango
                </a>
                <p className="text-xs text-primary-foreground/60">
                  Eh estimated preview hai. Final price WhatsApp te confirm hovegi.
                </p>
              </>
            ) : (
              <div className="flex h-full flex-col justify-center gap-3 text-center">
                <BadgePercent className="mx-auto size-14 text-gold" aria-hidden="true" />
                <p className="font-heading text-xl font-bold">Items chuno te budget likho</p>
                <p className="text-sm leading-relaxed text-primary-foreground/80">
                  Fer “Best Discount Offer Pao” dabao — tuhadi bachat ithe turant dikhegi.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
