import { Globe, PhoneCall, ArrowRight } from 'lucide-react'
import { whatsappLink } from '@/lib/combo'

export function OrderWays() {
  return (
    <section aria-labelledby="order-ways-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="flex flex-col gap-8 rounded-3xl bg-primary p-5 text-primary-foreground shadow-md shadow-primary/20 sm:p-8 md:p-10">
        <div className="flex flex-col gap-3">
          <p className="badge-gold w-fit rounded-full bg-gold px-3 py-1 font-heading text-sm font-extrabold text-gold-foreground">
            ਦੋ ਤਰੀਕੇ — ਇੱਕ ਵਾਅਦਾ
          </p>
          <h2 id="order-ways-title" className="font-heading text-2xl font-extrabold leading-snug text-balance sm:text-3xl">
            {"ਬੇਸ਼ੱਕ ਤੁਸੀਂ ਸਾਡੀ ਐਪ ਤੋਂ ਸਮਾਨ ਖ਼ਰੀਦੋ ਜਾਂ ਆਪਣੇ ਸ਼ਹਿਰ ਬੈਠੇ ਦੁਕਾਨਦਾਰ ਨੂੰ ਫ਼ੋਨ 'ਤੇ ਆਰਡਰ ਲਿਖਵਾਓ,"}{' '}
            <span className="text-gold">{"ਤੁਹਾਡਾ ਆਰਡਰ ਤੁਰੰਤ ਸੇਮ ਡੇ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ 'ਤੇ ਲੈ ਕੇ ਆਵਾਂਗੇ!"}</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="depth-3d gloss flex flex-col gap-3 rounded-2xl bg-background p-5 text-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Globe className="size-6" aria-hidden="true" />
              </span>
              <span className="font-heading text-sm font-bold text-accent">ਤਰੀਕਾ 1</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-primary">ਐਪ / ਵੈੱਬਸਾਈਟ ਤੋਂ ਕੰਬੋ ਆਰਡਰ ਕਰੋ</h3>
            <p className="leading-relaxed text-muted-foreground">
              ਸ਼੍ਰੇਣੀ ਚੁਣੋ, ਕੰਬੋ ਕਾਰਟ ਵਿੱਚ ਪਾਓ ਤੇ ਆਰਡਰ ਕਰੋ। ਕੀਮਤ ਸਾਫ਼, ਆਫ਼ਰ ਤੁਰੰਤ।
            </p>
            <a href="#samaan" className="mt-auto inline-flex items-center gap-1 font-heading font-bold text-primary hover:text-accent">
              ਸਮਾਨ ਦੇਖੋ <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </article>
          <article className="depth-3d-accent gloss flex flex-col gap-3 rounded-2xl bg-accent p-5 text-accent-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-background text-accent">
                <PhoneCall className="size-6" aria-hidden="true" />
              </span>
              <span className="font-heading text-sm font-bold text-gold-foreground">ਤਰੀਕਾ 2</span>
            </div>
            <h3 className="font-heading text-xl font-bold">{"ਆਪਣੇ ਸ਼ਹਿਰ ਦੇ ਦੁਕਾਨਦਾਰ ਨੂੰ ਫ਼ੋਨ 'ਤੇ ਆਰਡਰ ਲਿਖਵਾਓ"}</h3>
            <p className="leading-relaxed text-accent-foreground/90">
              ਆਪਣੇ ਜਾਣ-ਪਛਾਣ ਵਾਲੇ ਦੁਕਾਨਦਾਰ ਨੂੰ ਕਾਲ ਕਰੋ — COMBO APP ਰਾਈਡਰ ਉਸੇ ਦਿਨ ਸਮਾਨ ਚੁੱਕ ਕੇ ਘਰ ਪਹੁੰਚਾ ਦੇਵੇਗਾ।
            </p>
            <a
              href={whatsappLink('ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਆਪਣੇ ਦੁਕਾਨਦਾਰ ਤੋਂ ਆਰਡਰ ਮੰਗਵਾਉਣਾ ਚਾਹੁੰਦਾ ਹਾਂ।')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 font-heading font-bold hover:underline"
            >
              {"WhatsApp 'ਤੇ ਲਿਖਵਾਓ"} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
