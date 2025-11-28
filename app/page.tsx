import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import {
  Phone,
  Calendar,
  Users,
  MessageSquare,
  Shield,
  Zap,
  Globe,
  Lock,
  CheckCircle,
  TrendingUp,
  Clock,
  DollarSign,
} from 'lucide-react'

/**
 * Home Page - Main landing page for Wisal
 * Sections:
 * 1. Hero - Main headline and CTA
 * 2. Problem Statement - 3 pain points clinics face
 * 3. Solution - How Wisal works (alternating layout)
 * 4. Features Overview - 6 key features
 * 5. Pricing Preview - 3 pricing tiers
 * 6. Testimonials - Social proof
 * 7. Stats Bar - Key metrics
 * 8. Final CTA - Call to action
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* SECTION 1: HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/images/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Stop Losing Patients to Missed Calls
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
            Wisal answers every WhatsApp message instantly, books appointments 24/7, and reduces no-shows by 40%.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-8 py-6 text-lg"
            >
              <Link href="/contact">Start Free Trial</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 rounded-lg px-8 py-6 text-lg"
            >
              <a href="#demo">Watch 2-Min Demo</a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center text-white text-sm">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-teal-300" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-teal-300" />
              <span>Setup in 48 Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-teal-300" />
              <span>No Credit Card Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Clinics in Oman Are Overwhelmed
          </h2>

          {/* 3 Pain Points Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Pain Point 1 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4">
                <Phone className="w-12 h-12 text-coral-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Missed Calls = Lost Revenue
              </h3>
              <p className="text-gray-600">
                Clinics miss 20-30% of calls during peak hours. Each missed call is a lost patient booking elsewhere.
              </p>
            </Card>

            {/* Pain Point 2 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4">
                <Calendar className="w-12 h-12 text-coral-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                $50K+ Lost to No-Shows
              </h3>
              <p className="text-gray-600">
                No-shows cost the average clinic $50,000+ annually. Even SMS reminders only reduce no-shows by 15%.
              </p>
            </Card>

            {/* Pain Point 3 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4">
                <Users className="w-12 h-12 text-coral-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Staff Burnout
              </h3>
              <p className="text-gray-600">
                Receptionists answer the same 5 questions 50 times daily. It's exhausting and prevents them from helping patients.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 3: SOLUTION - HOW WISAL WORKS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Meet Wisal: Your 24/7 AI Receptionist on WhatsApp
          </h2>

          {/* Solution Row 1: Image Left, Text Right */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <MessageSquare className="w-32 h-32 text-teal-600/20" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Instant Answers, Zero Wait
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                Wisal responds to patient questions in under 10 seconds. Hours, location, insurance, services—all answered instantly on WhatsApp.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">98% message open rate (vs. 50% call answer rate)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Average response time: 8 seconds</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Handles 100+ conversations simultaneously</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Solution Row 2: Text Left, Image Right */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Book Appointments 24/7
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                Patients can book appointments at 2 AM. Wisal checks availability, confirms the slot, and sends reminders automatically.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Syncs with EHR systems (SimplePractice, Cliniko, Google Calendar)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Prevents double-booking automatically</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Sends confirmation to patient + clinic staff</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Calendar className="w-32 h-32 text-teal-600/20" />
              </div>
            </div>
          </div>

          {/* Solution Row 3: Image Left, Text Right */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Bell className="w-32 h-32 text-teal-600/20" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Reduce No-Shows by 40%
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                Automatic reminders at 48 hours, 24 hours, and 2 hours before appointments. Patients can reschedule with one tap.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">40% reduction in no-shows</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">One-tap rescheduling</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Automatic waitlist filling when cancellations occur</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURES OVERVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Everything Your Clinic Needs
          </h2>

          {/* 6 Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Feature 1 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <MessageSquare className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">WhatsApp Native</h3>
              <p className="text-gray-600 text-sm">
                Works on the platform your patients already use daily.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <Zap className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-gray-600 text-sm">
                OpenAI GPT-4 + Claude for intelligent conversations.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <Globe className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Arabic + English</h3>
              <p className="text-gray-600 text-sm">
                Bilingual support for GCC markets.
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <Lock className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">HIPAA Compliant</h3>
              <p className="text-gray-600 text-sm">
                Bank-grade encryption, full data privacy.
              </p>
            </Card>

            {/* Feature 5 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <Calendar className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">EHR Integration</h3>
              <p className="text-gray-600 text-sm">
                Connects to SimplePractice, Cliniko, and more.
              </p>
            </Card>

            {/* Feature 6 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow text-center">
              <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Human Escalation</h3>
              <p className="text-gray-600 text-sm">
                Seamlessly transfers complex cases to your team.
              </p>
            </Card>
          </div>

          {/* See All Features Link */}
          <div className="text-center">
            <Link
              href="/features"
              className="text-teal-600 hover:text-teal-700 font-semibold inline-flex items-center gap-2"
            >
              See All Features →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: PRICING PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Card 1: Free Trial */}
            <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Trial</h3>
              <p className="text-gray-600 text-sm mb-6">No credit card required</p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-gray-900">$0</p>
                <p className="text-gray-600 text-sm">for 14 days</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1 clinic</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited messages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">AI responses</span>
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
                <p className="text-gray-600 text-sm">/month</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Everything in Free Trial</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">EHR integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Appointment booking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Priority support</span>
                </li>
              </ul>
              <Button
                asChild
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg"
              >
                <Link href="/contact">Start Free Trial</Link>
              </Button>
            </Card>

            {/* Card 3: Professional */}
            <Card className="p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional</h3>
              <p className="text-gray-600 text-sm mb-6">For multi-location clinics</p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-gray-900">$799</p>
                <p className="text-gray-600 text-sm">/month</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Everything in Starter</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited clinics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Advanced analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Dedicated support</span>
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

          {/* See Full Pricing Link */}
          <div className="text-center">
            <Link
              href="/pricing"
              className="text-teal-600 hover:text-teal-700 font-semibold inline-flex items-center gap-2"
            >
              See full pricing details →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Clinics Love Wisal
          </h2>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-gray-700 mb-6 italic">
                "Wisal recovered $47,000 in lost revenue in 90 days. Our no-shows dropped from 28% to 16%. Best investment we've made this year."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-teal-600 font-bold">AK</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Dr. Ahmed Al-Kindi</p>
                  <p className="text-sm text-gray-600">Al-Mansoori Dental Clinic, Muscat</p>
                </div>
              </div>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-gray-700 mb-6 italic">
                "Finally, a clinic that respects my time. I booked my appointment at 11 PM in 2 minutes. This is how healthcare should work."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
                  <span className="text-coral-600 font-bold">FM</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Fatima M.</p>
                  <p className="text-sm text-gray-600">Patient, Dubai</p>
                </div>
              </div>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-gray-700 mb-6 italic">
                "I can finally focus on patients, not the phone. Wisal handles 80% of our calls. My job satisfaction went from 4/10 to 9/10."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-teal-600 font-bold">LS</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Layla S.</p>
                  <p className="text-sm text-gray-600">Front Desk Manager, Abu Dhabi</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 7: STATS BAR */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <p className="text-4xl font-bold mb-2">90%</p>
              <p className="text-teal-100">Automation Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">&lt; 10s</p>
              <p className="text-teal-100">Response Time</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">40%</p>
              <p className="text-teal-100">No-Show Reduction</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">$50K+</p>
              <p className="text-teal-100">Revenue Recovered</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Transform Your Clinic?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Join 100+ clinics in Oman using Wisal to improve patient care and reduce costs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              asChild
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-8 py-6 text-lg"
            >
              <Link href="/contact">Start Free Trial</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 rounded-lg px-8 py-6 text-lg"
            >
              <Link href="/contact">Schedule Demo</Link>
            </Button>
          </div>

          {/* Trust Line */}
          <p className="text-gray-400 text-sm">
            ✓ No credit card required  ✓ Setup in 48 hours  ✓ Cancel anytime
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}

// Import Bell icon (missing from lucide-react import)
import { Bell } from 'lucide-react'
