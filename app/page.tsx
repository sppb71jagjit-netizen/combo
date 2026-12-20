import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { OrderWays } from '@/components/order-ways'
import { BudgetCalculator } from '@/components/budget-calculator'
import { ProductShowcase } from '@/components/product-showcase'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <OrderWays />
        <BudgetCalculator />
        <ProductShowcase />
      </main>
      <SiteFooter />
    </>
  )
}
