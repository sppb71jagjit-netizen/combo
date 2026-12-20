import { Zap } from 'lucide-react'
import { ComboLogo } from '@/components/combo-logo'
import { whatsappLink } from '@/lib/combo'

const links = [
  { href: '#samaan', label: 'Samaan Dekho' },
  { href: '#budget', label: 'Budget Offer' },
  { href: '#dukandar', label: "Dukandar Ban'o" },
]

export function SiteHeader() {
  return (
    <>
      <div className="bg-gold px-4 py-2 text-center text-xs font-bold text-gold-foreground sm:text-sm">
        <span className="inline-flex items-center gap-1 text-pretty">
          <Zap className="size-4 shrink-0 fill-accent text-accent" aria-hidden="true" />
          Launch Offer: Pehle order te UP TO 50% OFF — Chamkaur Sahib vich Same Day Delivery!
        </span>
      </div>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" aria-label="COMBO APP home">
            <ComboLogo />
          </a>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm font-semibold">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-foreground transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappLink('Sat Sri Akal! Main COMBO APP to order karna / join karna chahunda haan.')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
          >
            Order / Join Now
          </a>
        </div>
        <nav aria-label="Quick links" className="border-t md:hidden">
          <ul className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-primary hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
