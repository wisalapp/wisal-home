import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import {
  MessageSquare,
  Calendar,
  Bell,
  Globe,
  Lock,
  Users,
  BarChart3,
  CheckCircle,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Features',
  description: 'Discover all the features Wisal offers to automate your clinic communication and reduce no-shows.',
}

/**
 * Features Page
 * Detailed breakdown of each feature with descriptions and benefits
 */
export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Every Feature Your Clinic Needs, Nothing You Don't
          </h1>
          <p className="text-xl text-gray-600">
            Wisal is purpose-built for GCC clinics to automate patient communication without losing the human touch.
          </p>
        </div>
      </section>

      {/* FEATURES DETAILED SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Feature 1: 24/7 Instant Responses */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <MessageSquare className="w-32 h-32 text-teal-600/20" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                24/7 Instant Responses
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Patients message your clinic at midnight? Wisal responds in under 10 seconds with accurate answers. No more missed calls during lunch rush, after hours, or weekends. Every question about hours, location, insurance, or services is answered instantly—so patients book with you, not your competitor.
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

          {/* Feature 2: Smart Appointment Booking */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Smart Appointment Booking
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Wisal checks your calendar in real-time, shows available slots, and books appointments in under 2 minutes. Patients pick their preferred date and time, and receive instant confirmation—no phone tag required.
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
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Calendar className="w-32 h-32 text-teal-600/20" />
            </div>
          </div>

          {/* Feature 3: Automated Reminders */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Bell className="w-32 h-32 text-teal-600/20" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Automated Reminders
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                No-shows cost clinics thousands monthly. Wisal sends automatic WhatsApp reminders at 48 hours, 24 hours, and 2 hours before appointments. Patients can confirm or reschedule with one tap.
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

          {/* Feature 4: Arabic + English Support */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Arabic + English Support
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Wisal speaks fluent Arabic and English, auto-detecting the patient's language. Perfect for GCC markets where bilingual support is essential.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Natural, conversational tone in both languages</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Cultural awareness (formal Arabic for elderly patients)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Seamless language switching mid-conversation</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Globe className="w-32 h-32 text-teal-600/20" />
            </div>
          </div>

          {/* Feature 5: HIPAA Compliance */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Lock className="w-32 h-32 text-teal-600/20" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                HIPAA-Compliant & Secure
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Patient data is sacred. Wisal uses Google Vertex AI infrastructure with end-to-end encryption, HIPAA compliance, and complete data isolation between clinics. Your data never mixes with other clinics.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">BAA signed with all infrastructure providers</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">AES-256 encryption at rest, TLS 1.3 in transit</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">SOC 2 Type II compliant</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 6: Human Escalation */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Human Escalation
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Wisal knows its limits. If a patient has a complex insurance question, billing dispute, or explicit request for human help, Wisal seamlessly transfers the conversation to your team—within the same WhatsApp thread.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Confidence threshold: If AI confidence &lt; 60%, escalate</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Real-time notifications to clinic staff</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Context preserved (staff sees full conversation history)</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Users className="w-32 h-32 text-teal-600/20" />
            </div>
          </div>

          {/* Feature 7: Multi-Clinic Support */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <Users className="w-32 h-32 text-teal-600/20" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Multi-Clinic Support
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Run multiple locations? Wisal keeps each clinic's data completely separate. Each location has its own hours, services, and appointment calendar—never mixed.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Unlimited clinics on Professional plan</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Per-clinic analytics and reporting</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Centralized billing for all locations</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 8: Analytics Dashboard */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Analytics Dashboard
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Track exactly how Wisal is improving your clinic. See automation rates, patient satisfaction scores, revenue recovered from prevented no-shows, and more.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Real-time conversation monitoring</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Export reports for staff meetings</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">ROI calculator (automatically calculates savings)</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80 bg-gradient-to-br from-teal-100 to-coral-100 rounded-lg overflow-hidden flex items-center justify-center">
              <BarChart3 className="w-32 h-32 text-teal-600/20" />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Automate Your Clinic?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Start your free 14-day trial today. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>

      <Footer />
    </div>
  )
}
