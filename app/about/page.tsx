import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Heart, Target, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Wisal, the WhatsApp AI receptionist built for clinics in Oman.',
}

/**
 * About Page
 * Company story, mission, values, and team
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            We're Building the Future of Healthcare in Oman
          </h1>
          <p className="text-xl text-gray-600">
            Wisal started with a simple observation: clinics in Oman are losing patients and revenue because they can't answer calls fast enough.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Our Story</h2>

          <div className="space-y-8 text-gray-600 text-lg leading-relaxed">
            <p>
              In 2023, our founder visited a dental clinic in Muscat. During a 30-minute appointment, the receptionist answered the phone 12 times. She missed 8 calls. Each missed call was a potential patient booking elsewhere.
            </p>

            <p>
              That night, he realized: <span className="font-semibold text-gray-900">clinics don't need more receptionists. They need smarter receptionists.</span>
            </p>

            <p>
              He spent the next 6 months talking to clinic owners across Oman, UAE, and Saudi Arabia. The pattern was clear:
            </p>

            <ul className="space-y-4 ml-6">
              <li>• 20-30% of calls go unanswered during peak hours</li>
              <li>• No-shows cost clinics $50,000+ annually</li>
              <li>• Receptionists spend 80% of their time answering the same 5 questions</li>
              <li>• Patients prefer WhatsApp over calls (98% open rate vs. 50% answer rate)</li>
            </ul>

            <p>
              In early 2024, Wisal was born. We built an AI receptionist that lives on WhatsApp, answers instantly, books appointments, and sends reminders—24/7, in Arabic and English.
            </p>

            <p>
              Today, 100+ clinics in the GCC use Wisal. They've recovered $2M+ in lost revenue, reduced no-shows by 40%, and freed their teams to focus on patient care instead of phone calls.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Our Mission & Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Target className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To empower clinics in the GCC with AI-powered patient communication that increases revenue, reduces no-shows, and improves patient satisfaction.
              </p>
            </Card>

            {/* Patient-First */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Heart className="w-12 h-12 text-coral-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Patient-First</h3>
              <p className="text-gray-600">
                We never replace human care. Wisal handles routine questions so your team can focus on what matters: treating patients with compassion.
              </p>
            </Card>

            {/* Innovation */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Zap className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600">
                We use cutting-edge AI (GPT-4, Claude) and stay ahead of healthcare tech trends to give clinics a competitive advantage.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Meet the Team
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-teal-100 to-coral-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-teal-600">AH</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ahmed Al-Harthi</h3>
              <p className="text-teal-600 font-semibold mb-4">Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                Former healthcare tech consultant with 8 years in GCC healthcare. Passionate about solving clinic inefficiencies.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-teal-100 to-coral-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-teal-600">FM</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fatima Al-Mazrouei</h3>
              <p className="text-teal-600 font-semibold mb-4">Head of Product</p>
              <p className="text-gray-600 text-sm">
                Product designer with experience at Google and Careem. Obsessed with user experience and healthcare workflows.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-teal-100 to-coral-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl font-bold text-teal-600">MK</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mohammed Al-Kindi</h3>
              <p className="text-teal-600 font-semibold mb-4">Head of Engineering</p>
              <p className="text-gray-600 text-sm">
                AI/ML engineer with 10 years at Microsoft and OpenAI. Built Wisal's core AI engine.
              </p>
            </div>
          </div>

          {/* We're Hiring */}
          <div className="mt-16 p-8 bg-teal-50 rounded-lg text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">We're Hiring!</h3>
            <p className="text-gray-600 mb-6">
              Join our team and help us transform healthcare in the GCC. We're looking for talented engineers, designers, and healthcare specialists.
            </p>
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-6 py-2"
            >
              <a href="mailto:careers@wisal.ai">View Open Positions</a>
            </Button>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Our Impact
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-teal-600 mb-2">100+</p>
              <p className="text-gray-600">Clinics Using Wisal</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-teal-600 mb-2">2M+</p>
              <p className="text-gray-600">Revenue Recovered</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-teal-600 mb-2">500K+</p>
              <p className="text-gray-600">Patients Served</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-teal-600 mb-2">40%</p>
              <p className="text-gray-600">No-Show Reduction</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join Us on This Journey
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Be part of the healthcare revolution in the GCC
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
              <a href="mailto:careers@wisal.ai">Join Our Team</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
