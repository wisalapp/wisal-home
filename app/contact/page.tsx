import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Wisal. We respond within 2 hours.',
}

/**
 * Contact Page
 * Contact form and contact information
 */
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600">
            Have questions? We're here to help. Reach out and we'll respond within 2 hours.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
              <form className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="Dr. Ahmed Al-Kindi"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="ahmed@clinic.om"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="+968 9123 4567"
                  />
                </div>

                {/* Clinic Name Field */}
                <div>
                  <label htmlFor="clinic" className="block text-sm font-medium text-gray-700 mb-2">
                    Clinic Name
                  </label>
                  <input
                    type="text"
                    id="clinic"
                    name="clinic"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="Al-Mansoori Dental Clinic"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="Tell us about your clinic and how we can help..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-3 font-semibold"
                >
                  Send Message
                </Button>

                <p className="text-sm text-gray-600 text-center">
                  We'll respond within 2 hours during business hours
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>

              <div className="space-y-6">
                {/* Email */}
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                      <a
                        href="mailto:hello@wisal.ai"
                        className="text-teal-600 hover:text-teal-700"
                      >
                        hello@wisal.ai
                      </a>
                      <p className="text-sm text-gray-600 mt-2">
                        Response time: Within 2 hours
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Phone */}
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                      <a
                        href="tel:+96892123456"
                        className="text-teal-600 hover:text-teal-700"
                      >
                        +968 9212 3456
                      </a>
                      <p className="text-sm text-gray-600 mt-2">
                        WhatsApp available
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Location */}
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Office</h3>
                      <p className="text-gray-600">
                        Muscat, Oman
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Remote-first team serving GCC
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Hours */}
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                      <p className="text-gray-600">
                        Sunday - Thursday: 9 AM - 6 PM GST
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Emergency support available 24/7
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Quick Links */}
              <div className="mt-12 p-6 bg-teal-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/pricing" className="text-teal-600 hover:text-teal-700">
                      → View Pricing
                    </a>
                  </li>
                  <li>
                    <a href="/features" className="text-teal-600 hover:text-teal-700">
                      → Explore Features
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-teal-600 hover:text-teal-700">
                      → Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="/terms" className="text-teal-600 hover:text-teal-700">
                      → Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Common Questions
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How quickly can we get started?
              </h3>
              <p className="text-gray-600">
                Most clinics are live within 48 hours. We handle all the technical setup—you just provide your clinic details.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Do you offer training for our staff?
              </h3>
              <p className="text-gray-600">
                Yes. We provide onboarding training for your entire team, plus ongoing support via email, phone, and WhatsApp.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What if we need custom features?
              </h3>
              <p className="text-gray-600">
                Contact our sales team. We offer custom development for Professional and Enterprise plans.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can we integrate with our existing EHR?
              </h3>
              <p className="text-gray-600">
                We integrate with SimplePractice, Cliniko, Google Calendar, and more. Contact us for other systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
