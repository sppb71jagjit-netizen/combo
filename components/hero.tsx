'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MapPin, MessageCircle, Smartphone, Truck, Zap } from 'lucide-react'
import { whatsappLink } from '@/lib/combo'

const SHOWCASE_TAGS = ['ਕਿਰਾਨਾ', 'ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ', 'ਫ਼ੈਸ਼ਨ ਕੱਪੜੇ', 'ਜੁੱਤੀਆਂ', 'ਐਨਕਾਂ', 'ਪਰਫ਼ਿਊਮ', 'ਪਤੰਗ-ਫਿਰਕੀ']

export function Hero() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '').slice(-10)
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।')
      return
    }
    setError('')
    window.open(
      whatsappLink(`ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੇਰਾ ਨੰਬਰ ${digits} ਹੈ। ਕਿਰਪਾ ਕਰਕੇ COMBO APP ਆਰਡਰ ਲਈ ਮੈਨੂੰ ਕਾਲ ਕਰੋ।`),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section id="top" className="relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 pb-12 pt-8 md:grid-cols-2 md:gap-x-10 md:pb-20 md:pt-14">
        <div className="flex min-w-0 flex-col gap-4 md:col-start-1 md:row-start-1">
          <h1 className="font-heading text-4xl font-extrabold leading-[1.25] text-primary text-balance sm:text-5xl lg:text-6xl">
            {"ਇਹ ਸਾਰਾ ਸਮਾਨ ਪਾਓ ਹੁਣ ਇੱਕ ਕਲਿੱਕ 'ਤੇ ਸਿਰਫ਼ ਘਰ ਬੈਠੇ ਬੈਠੇ"}
          </h1>
          <p className="depth-3d-accent inline-flex w-fit items-center gap-2 rounded-2xl bg-accent px-4 py-1.5 font-heading text-2xl font-extrabold text-accent-foreground sm:text-3xl">
            ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ
            <Zap className="size-6 fill-gold text-gold" aria-hidden="true" />
          </p>
          <p className="max-w-prose text-lg leading-relaxed text-muted-foreground text-pretty">
            {"ਕਿਰਾਨਾ, ਮਨਿਹਾਰੀ, ਫ਼ੈਸ਼ਨ, ਜੁੱਤੀਆਂ, ਐਨਕਾਂ, ਪਰਫ਼ਿਊਮ ਤੇ ਪਤੰਗ-ਫਿਰਕੀ — ਸਭ ਕੁਝ ਇੱਕ ਥਾਂ 'ਤੇ, ਸਭ ਤੋਂ ਵਧੀਆ ਕੰਬੋ ਕੀਮਤ ਵਿੱਚ।"}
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
              ਐਪ ਰਾਹੀਂ ਆਰਡਰ ਕਰੋ
            </a>
            <a
              href={whatsappLink("ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਫ਼ੋਨ 'ਤੇ ਆਰਡਰ ਲਿਖਵਾਉਣਾ ਚਾਹੁੰਦਾ ਹਾਂ:")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-center font-heading text-lg font-bold text-accent-foreground"
            >
              <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
              {"ਫ਼ੋਨ 'ਤੇ ਆਰਡਰ ਲਿਖਵਾਓ (WhatsApp)"}
            </a>
          </div>
          <form
            onSubmit={handleCallback}
            className="depth-3d flex flex-col gap-2 rounded-2xl border-2 border-primary/15 bg-card p-3"
            noValidate
          >
            <label htmlFor="hero-phone" className="font-heading text-base font-bold text-primary">
              ਆਪਣਾ ਨੰਬਰ ਦਿਓ — ਅਸੀਂ ਤੁਰੰਤ ਕਾਲ ਕਰਾਂਗੇ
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
                className="btn-3d shrink-0 rounded-xl bg-primary px-4 font-heading font-bold text-primary-foreground"
              >
                ਕਾਲ ਕਰੋ
              </button>
            </div>
            {error && (
              <p id="hero-phone-error" role="alert" className="text-sm font-semibold text-destructive">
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
          alt="COMBO APP ਵਾਲਾ ਚਿੱਟਾ ਤੇ ਨੀਲਾ ਟਾਟਾ ਏਸ (ਛੋਟਾ ਹਾਥੀ), ਕਿਰਾਨਾ, ਕਾਸਮੈਟਿਕਸ, ਕੱਪੜੇ, ਜੁੱਤੀਆਂ, ਐਨਕਾਂ, ਪਰਫ਼ਿਊਮ ਤੇ ਰੰਗ-ਬਿਰੰਗੀਆਂ ਪਤੰਗਾਂ ਨਾਲ ਭਰਿਆ ਹੋਇਆ"
          width={1152}
          height={864}
          priority
          className="h-auto w-full"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <figcaption className="flex flex-wrap gap-1.5 border-t-2 border-border bg-card px-3 py-3">
          <span className="sr-only">ਟਰੱਕ ਵਿੱਚ ਸਮਾਨ:</span>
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
        50% ਤੱਕ ਛੋਟ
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
        <span className="inline-flex items-center gap-1 font-heading text-sm font-bold text-gold">
          <MapPin className="size-4" aria-hidden="true" />
          ਹੁਣ ਲਾਈਵ ਹੈ
        </span>
        <span className="font-heading text-2xl font-extrabold leading-snug text-balance sm:text-3xl">
          COMBO APP ਦੀ ਸੇਵਾ ਹੁਣ <span className="text-gold">ਚਮਕੌਰ ਸਾਹਿਬ</span> ਵਿੱਚ ਵੀ{' '}
          <span className="rounded-lg bg-accent px-1.5 text-accent-foreground">ਸ਼ੁਰੂ!</span>
        </span>
      </p>
    </div>
  )
}
