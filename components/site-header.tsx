import { Zap } from 'lucide-react'
import { ComboLogo } from '@/components/combo-logo'
import { whatsappLink } from '@/lib/combo'

const links = [
  { href: '#samaan', label: 'ਸਮਾਨ ਦੇਖੋ' },
  { href: '#budget', label: 'ਬਜਟ ਆਫ਼ਰ' },
]

export function SiteHeader() {
  return (
    <>
      <div className="bg-gold px-4 py-2 text-center font-heading text-sm font-bold text-gold-foreground sm:text-base">
        <span className="inline-flex items-center gap-1 text-pretty">
          {"ਲਾਂਚ ਆਫ਼ਰ: ਪਹਿਲੇ ਆਰਡਰ 'ਤੇ 50% ਤੱਕ ਛੋਟ • ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ"}
          <Zap className="size-4 shrink-0 fill-accent text-accent" aria-hidden="true" />
        </span>
      </div>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" aria-label="COMBO APP">
            <ComboLogo />
          </a>
          <nav aria-label="ਮੁੱਖ ਲਿੰਕ" className="hidden md:block">
            <ul className="flex items-center gap-6 font-heading text-base font-bold">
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
            href={whatsappLink('ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ COMBO APP ਤੋਂ ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ।')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d shrink-0 rounded-full bg-accent px-4 py-2 font-heading text-base font-bold text-accent-foreground"
          >
            ਹੁਣ ਆਰਡਰ ਕਰੋ
          </a>
        </div>
        <nav aria-label="ਤੇਜ਼ ਲਿੰਕ" className="border-t md:hidden">
          <ul className="mx-auto flex max-w-6xl items-center justify-center gap-10 px-4 py-2 font-heading text-base font-bold">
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
