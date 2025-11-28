import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CheckCircle, Lock, Shield, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'HIPAA Compliance',
  description: 'Wisal is HIPAA-compliant and protects patient health information with bank-grade security.',
}

export default function HIPAAPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            HIPAA-Compliant Healthcare AI
          </h1>
          <p className="text-xl text-gray-600">
            Wisal meets the highest standards for protecting patient health information. Your data is secure.
          </p>
        </div>
      </section>

      {/* COMPLIANCE OVERVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Our Compliance Commitments
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Card 1 */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Lock className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Encryption</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">AES-256 encryption at rest</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">TLS 1.3 encryption in transit</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">End-to-end encryption for WhatsApp messages</span>
                </li>
              </ul>
            </Card>

            {/* Card 2 */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Shield className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Infrastructure</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Google Cloud infrastructure (SOC 2 Type II)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">99.9% uptime SLA</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Automatic daily backups</span>
                </li>
              </ul>
            </Card>

            {/* Card 3 */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <FileText className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Business Associate Agreements</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Signed BAAs with all infrastructure providers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">HIPAA-compliant data processing agreements</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Regular compliance audits</span>
                </li>
              </ul>
            </Card>

            {/* Card 4 */}
            <Card className="p-8 border-0 shadow-sm">
              <div className="mb-4">
                <Shield className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Data Isolation</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Complete data isolation between clinics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">No data sharing or cross-clinic access</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Secure data deletion upon account termination</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* DETAILED COMPLIANCE SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            HIPAA Compliance Details
          </h2>

          <div className="space-y-12">
            {/* Privacy Rule */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Privacy Rule</h3>
              <p className="text-gray-600 mb-4">
                Wisal complies with the HIPAA Privacy Rule, which sets national standards for the use and disclosure of Protected Health Information (PHI). We:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Only use and disclose PHI as necessary to provide our services</li>
                <li>Provide patients with access to their health information</li>
                <li>Allow patients to request amendments to their records</li>
                <li>Maintain an audit trail of all PHI access</li>
                <li>Notify patients of any unauthorized access or breaches</li>
              </ul>
            </div>

            {/* Security Rule */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Security Rule</h3>
              <p className="text-gray-600 mb-4">
                Wisal implements comprehensive administrative, physical, and technical safeguards to protect PHI:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Access controls and authentication mechanisms</li>
                <li>Encryption of data at rest and in transit</li>
                <li>Regular security assessments and penetration testing</li>
                <li>Incident response and breach notification procedures</li>
                <li>Employee training on HIPAA compliance</li>
              </ul>
            </div>

            {/* Breach Notification Rule */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Breach Notification Rule</h3>
              <p className="text-gray-600 mb-4">
                In the unlikely event of a breach of unsecured PHI, Wisal will:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Notify affected individuals without unreasonable delay</li>
                <li>Notify the U.S. Department of Health and Human Services</li>
                <li>Notify prominent media outlets if more than 500 residents are affected</li>
                <li>Provide information about the breach and steps individuals should take</li>
              </ul>
            </div>

            {/* Business Associate Agreement */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Associate Agreement</h3>
              <p className="text-gray-600">
                Wisal is a HIPAA-compliant Business Associate. We have signed Business Associate Agreements (BAAs) with all infrastructure providers and are committed to maintaining HIPAA compliance at all times. Our BAA is available upon request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            HIPAA Compliance FAQ
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is Wisal HIPAA-compliant?
              </h3>
              <p className="text-gray-600">
                Yes. Wisal is fully HIPAA-compliant and has signed Business Associate Agreements with all infrastructure providers. We implement industry-leading security measures to protect patient health information.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I use Wisal with patient health information?
              </h3>
              <p className="text-gray-600">
                Yes. Wisal is designed to handle Protected Health Information (PHI) securely. You can use Wisal to communicate with patients about their appointments, medical history, and other health-related information.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How is my data encrypted?
              </h3>
              <p className="text-gray-600">
                All data is encrypted using AES-256 encryption at rest and TLS 1.3 encryption in transit. WhatsApp messages are also end-to-end encrypted by WhatsApp's infrastructure.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What happens if there's a data breach?
              </h3>
              <p className="text-gray-600">
                In the unlikely event of a breach, we will notify you and affected patients without unreasonable delay, as required by HIPAA. We maintain comprehensive incident response procedures.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I request a copy of Wisal's BAA?
              </h3>
              <p className="text-gray-600">
                Yes. Contact us at{' '}
                <a href="mailto:legal@wisal.ai" className="text-teal-600 hover:text-teal-700">
                  legal@wisal.ai
                </a>{' '}
                to request a copy of our Business Associate Agreement.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How often do you audit compliance?
              </h3>
              <p className="text-gray-600">
                We conduct regular security assessments and compliance audits. Our infrastructure providers (Google Cloud) undergo annual SOC 2 Type II audits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Use HIPAA-Compliant AI?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Start your free 14-day trial today. No credit card required.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-8 py-6 text-lg"
          >
            <Link href="/contact">Start Free Trial</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
