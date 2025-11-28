import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for Wisal. Start free for 14 days. No credit card required.',
}

/**
 * Pricing Page
 * 3 pricing tiers with comparison table and FAQ
 */
export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple Pricing That Grows With You
          </h1>
          <p className="text-xl text-gray-600">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Card 1: Free Trial */}
            <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Trial</h3>
              <p className="text-gray-600 text-sm mb-6">Test Wisal risk-free with full features</p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-gray-900">$0</p>
                <p className="text-gray-600 text-sm">for 14 days</p>
              </div>
              <p className="text-gray-600 text-sm mb-8">No credit card required</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1 clinic</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited WhatsApp messages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">AI-powered responses (GPT-4 + Claude)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Appointment booking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Automated reminders</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Email support</span>
                </li>
              </ul>
              <Button
                asChild
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg"
              >
                <Link href="/contact">Start Free Trial</Link>
              </Button>
            </Card>

            {/* Card 2: Starter (Most Popular) */}
            <Card className="p-8 border-2 border-teal-600 shadow-lg relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-coral-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
              <p className="text-gray-600 text-sm mb-6">Perfect for single-location clinics</p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-gray-900">$299</p>
                <p className="text-gray-600 text-sm">/month (or $239/month billed annually)</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Everything in Free Trial, plus:</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Remove trial limitations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">EHR integration (SimplePractice, Cliniko, Google Calendar)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Custom branding (your clinic logo in messages)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Priority email support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Analytics dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Multi-language support (Arabic + English)</span>
                </li>
              </ul>
              <Button
                asChild
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg"
              >
                <Link href="/contact">Start Free Trial</Link>
              </Button>
              <p className="text-center text-gray-600 text-xs mt-4">
                No credit card required for trial
              </p>
            </Card>

            {/* Card 3: Professional */}
            <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional</h3>
              <p className="text-gray-600 text-sm mb-6">For multi-location clinics & enterprises</p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-gray-900">$799</p>
                <p className="text-gray-600 text-sm">/month (or $639/month billed annually)</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Everything in Starter, plus:</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited clinics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Advanced EHR integrations (Epic, Cerner via HL7)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Phone + WhatsApp support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Custom AI training (optimize for your specialty)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">API access for custom integrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">SLA guarantee (99.9% uptime)</span>
                </li>
              </ul>
              <Button
                asChild
                variant="outline"
                className="w-full border-teal-600 text-teal-600 hover:bg-teal-50 rounded-lg"
              >
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8">
            {/* FAQ 1 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Do I need a credit card to start the free trial?
              </h3>
              <p className="text-gray-600">
                No. You can start your 14-day free trial with just your email address. We'll only ask for payment details if you decide to continue after the trial.
              </p>
            </div>

            {/* FAQ 2 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I cancel anytime?
              </h3>
              <p className="text-gray-600">
                Yes. Cancel anytime with one click from your dashboard. No questions asked, no cancellation fees.
              </p>
            </div>

            {/* FAQ 3 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What happens to my data if I cancel?
              </h3>
              <p className="text-gray-600">
                Your data is securely stored for 30 days after cancellation in case you want to return. After 30 days, all data is permanently deleted per HIPAA requirements.
              </p>
            </div>

            {/* FAQ 4 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Do you offer discounts for multiple clinics?
              </h3>
              <p className="text-gray-600">
                Yes. On the Professional plan, you get unlimited clinics at a fixed price. For high-volume users (20+ clinics), contact sales for custom enterprise pricing.
              </p>
            </div>

            {/* FAQ 5 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What if I need more than what's in the Professional plan?
              </h3>
              <p className="text-gray-600">
                Contact us for Enterprise plans with custom AI training, white-label options, dedicated infrastructure, and more.
              </p>
            </div>

            {/* FAQ 6 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is there a setup fee?
              </h3>
              <p className="text-gray-600">
                No setup fees ever. We handle the entire setup for free, including WhatsApp integration and EHR connections.
              </p>
            </div>

            {/* FAQ 7 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How long does setup take?
              </h3>
              <p className="text-gray-600">
                Most clinics are live within 48 hours. We do all the technical work—you just provide your clinic details (hours, services, insurance).
              </p>
            </div>

            {/* FAQ 8 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept all major credit cards (Visa, Mastercard, Amex) and bank transfers for annual plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Schedule a 15-minute demo with our team
          </p>

          <Button
            asChild
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-8 py-6 text-lg"
          >
            <Link href="/contact">Schedule Demo Call</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
