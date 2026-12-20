'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MapPin, MessageCircle, Smartphone, Truck, Zap } from 'lucide-react'
import { whatsappLink } from '@/lib/combo'

const SHOWCASE_TAGS = ['Kirana', 'Manihari', 'Fashion', 'Shoes', 'Eyewear', 'Perfume', 'Patang']

export function Hero() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '').slice(-10)
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Kirpa karke sahi 10-digit mobile number likho.')
      return
    }
    setError('')
    window.open(
      whatsappLink(`Sat Sri Akal! Mera number ${digits} hai. Kirpa karke COMBO APP order layi mainu call karo.`),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section id="top" className="relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 pb-12 pt-8 md:grid-cols-2 md:gap-x-10 md:pb-20 md:pt-14">
        <div className="flex min-w-0 flex-col gap-4 md:col-start-1 md:row-start-1">
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] text-primary text-balance sm:text-5xl lg:text-6xl">
            Eh sara smaan pao hun ik click te sirf ghr bethe bethe
          </h1>
          <p className="depth-3d-accent inline-flex w-fit items-center gap-2 rounded-2xl bg-accent px-4 py-1.5 font-heading text-2xl font-extrabold text-accent-foreground sm:text-3xl">
            Same Day Delivery
            <Zap className="size-6 fill-gold text-gold" aria-hidden="true" />
          </p>
          <p className="max-w-prose leading-relaxed text-muted-foreground text-pretty">
            Kirana, Manihari, Fashion, Shoes, Eyewear, Perfumes te Patang-Firki — sab kuch ik thaan te, sabton
            vadhiya combo price vich.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-start-2 md:row-span-2 md:row-start-1">
          <ShowcaseCard />
          <ServiceBanner />
        </div>

        <div className="flex min-w-0 flex-col gap-4 md:col-start-1 md:row-start-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#samaan"
              className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-heading text-lg font-bold text-primary-foreground"
            >
              <Smartphone className="size-5" aria-hidden="true" />
              App To Order Karo
            </a>
            <a
              href={whatsappLink('Sat Sri Akal! Main phone te order likhwauna chahunda haan:')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-center font-heading text-lg font-bold text-accent-foreground"
            >
              <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
              Phone Te Order Likhwao (WhatsApp)
            </a>
          </div>
          <form
            onSubmit={handleCallback}
            className="depth-3d flex flex-col gap-2 rounded-2xl border-2 border-primary/15 bg-card p-3"
            noValidate
          >
            <label htmlFor="hero-phone" className="font-heading text-base font-bold text-primary">
              Apna number dao — asi turant call karange
            </label>
            <div className="flex gap-2">
              <span className="flex items-center rounded-xl bg-muted px-3 text-sm font-bold text-muted-foreground">+91</span>
              <input
                id="hero-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={14}
                placeholder="98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? 'hero-phone-error' : undefined}
                className="min-w-0 flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
              <button
                type="submit"
                className="btn-3d shrink-0 rounded-xl bg-primary px-4 font-bold text-primary-foreground"
              >
                Call Karo
              </button>
            </div>
            {error && (
              <p id="hero-phone-error" role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

function ShowcaseCard() {
  return (
    <figure className="relative pt-3">
      <div className="depth-3d gloss overflow-hidden rounded-3xl border-4 border-background bg-card">
        <Image
          src="/images/hero-truck.png"
          alt="Glossy white and royal-blue Tata Ace mini-truck branded COMBO APP, overflowing with groceries, cosmetics, clothes, sneakers, eyewear, perfume and colourful kites"
          width={1152}
          height={864}
          priority
          className="h-auto w-full"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <figcaption className="flex flex-wrap gap-1.5 border-t-2 border-border bg-card px-3 py-3">
          <span className="sr-only">Categories on the truck:</span>
          {SHOWCASE_TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-secondary px-2.5 py-1 font-heading text-sm font-bold text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </figcaption>
      </div>
      <span className="badge-gold absolute -top-1 right-3 z-10 rounded-2xl bg-gold px-3 py-1.5 font-heading text-base font-extrabold text-gold-foreground sm:right-5">
        UP TO 50% OFF
      </span>
    </figure>
  )
}

function ServiceBanner() {
  return (
    <div
      role="note"
      className="depth-3d gloss flex items-center gap-4 overflow-hidden rounded-3xl border-4 border-gold bg-primary p-4 text-primary-foreground sm:p-5"
    >
      <span className="depth-3d-accent flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground sm:size-16">
        <Truck className="size-8" aria-hidden="true" />
      </span>
      <p className="flex min-w-0 flex-col gap-1">
        <span className="inline-flex items-center gap-1 font-heading text-sm font-bold uppercase tracking-wide text-gold">
          <MapPin className="size-4" aria-hidden="true" />
          Hun Live Hai
        </span>
        <span className="font-heading text-2xl font-extrabold leading-tight text-balance sm:text-3xl">
          COMBO APP di service hun <span className="text-gold">Chamkaur Sahib</span> vich v{' '}
          <span className="rounded-lg bg-accent px-1.5 text-accent-foreground">shuru!</span>
        </span>
      </p>
    </div>
  )
}
