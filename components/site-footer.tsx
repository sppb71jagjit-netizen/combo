import { MessageCircle } from 'lucide-react'
import { ComboLogo } from '@/components/combo-logo'
import { whatsappLink } from '@/lib/combo'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <ComboLogo light />
          <p className="font-heading text-lg font-bold text-gold">ਚਮਕੌਰ ਸਾਹਿਬ ਦੀ ਆਪਣੀ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ਸੇਵਾ</p>
        </div>
        <a
          href={whatsappLink('ਸਤ ਸ੍ਰੀ ਅਕਾਲ COMBO APP! ਮੈਂ ਜਲਦੀ ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ:')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-heading text-lg font-bold text-accent-foreground"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp ਤੇ ਤੁਰੰਤ ਆਰਡਰ
        </a>
      </div>
      <div className="border-t border-background/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-background/70">
          {'© 2026 COMBO APP (ComboKart). ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।'}
        </p>
      </div>
    </footer>
  )
}
