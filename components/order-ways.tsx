import { Globe, PhoneCall, Store, ArrowRight } from 'lucide-react'
import { whatsappLink } from '@/lib/combo'

export function OrderWays() {
  return (
    <section aria-labelledby="order-ways-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="flex flex-col gap-8 rounded-3xl bg-primary p-5 text-primary-foreground shadow-xl shadow-primary/20 sm:p-8 md:p-10">
        <div className="flex flex-col gap-3">
          <p className="badge-gold w-fit rounded-full bg-gold px-3 py-1 font-heading text-sm font-extrabold uppercase tracking-wide text-gold-foreground">
            Do Tarike — Ik Vaada
          </p>
          <h2 id="order-ways-title" className="font-heading text-2xl font-extrabold leading-snug text-balance sm:text-3xl">
            Beshk tusi sadi app to sman khrido ya tusi khud apne shehr bethe dukandar nu phone pr order likhwao,{' '}
            <span className="text-gold">Tuhada order Turant Same Day Tuhade darwaje te lai k awage!</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="depth-3d gloss flex flex-col gap-3 rounded-2xl bg-background p-5 text-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Globe className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-accent">Option 1</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-primary">App / Website To Combo Order Karo</h3>
            <p className="leading-relaxed text-muted-foreground">
              Category chuno, combo cart vich pao te checkout karo. Price saaf, offer turant.
            </p>
            <a href="#samaan" className="mt-auto inline-flex items-center gap-1 font-bold text-primary hover:text-accent">
              Samaan Dekho <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </article>
          <article className="depth-3d-accent gloss flex flex-col gap-3 rounded-2xl bg-accent p-5 text-accent-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-background text-accent">
                <PhoneCall className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-gold-foreground">Option 2</span>
            </div>
            <h3 className="font-heading text-xl font-bold">Apne Shehr De Dukandar Nu Phone Te Order Likhwao</h3>
            <p className="leading-relaxed text-accent-foreground/90">
              Apne jaan-pehchaan wale dukandar nu call karo — COMBO APP rider same day pickup karke ghar pahuncha dega.
            </p>
            <a
              href={whatsappLink('Sat Sri Akal! Main apne dukandar to order karwauna chahunda haan.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 font-bold hover:underline"
            >
              WhatsApp Te Likhwao <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </article>
        </div>

        <div
          id="dukandar"
          className="flex scroll-mt-32 flex-col gap-4 rounded-2xl border-2 border-dashed border-gold/70 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <Store className="size-8 shrink-0 text-gold" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-heading text-lg font-bold">{"Dukandar Ban'o — Apni Dukaan Online Karo"}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80">
                Chamkaur Sahib de dukandar COMBO APP naal judo, zero setup fee, delivery assi karange.
              </p>
            </div>
          </div>
          <a
            href={whatsappLink('Sat Sri Akal! Main dukandar haan te COMBO APP naal judna chahunda haan. Dukaan da naam:')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-gold px-5 py-3 text-center font-bold text-gold-foreground transition-transform hover:-translate-y-0.5"
          >
            Join as Dukandar
          </a>
        </div>
      </div>
    </section>
  )
}
