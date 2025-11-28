import type { Metadata } from 'next'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Calendar, User, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read insights on clinic management, patient communication, and healthcare technology.',
}

/**
 * Blog Page
 * List of blog posts with preview cards
 */
export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'How to Reduce No-Shows by 40% Without Hiring More Staff',
      excerpt: 'No-shows cost clinics thousands monthly. Learn the proven strategies used by 100+ GCC clinics to cut no-shows in half.',
      author: 'Dr. Ahmed Al-Harthi',
      date: 'November 15, 2024',
      category: 'Clinic Management',
      readTime: '5 min read',
      slug: 'reduce-no-shows',
    },
    {
      id: 2,
      title: 'Why WhatsApp is the Future of Patient Communication',
      excerpt: 'SMS is dead. Email is ignored. WhatsApp has 98% open rates. Here\'s why clinics should communicate where patients already are.',
      author: 'Fatima Al-Mazrouei',
      date: 'November 10, 2024',
      category: 'Patient Communication',
      readTime: '6 min read',
      slug: 'whatsapp-patient-communication',
    },
    {
      id: 3,
      title: 'The Hidden Cost of Missed Calls: A Data-Driven Analysis',
      excerpt: 'We analyzed 50,000+ clinic calls across the GCC. The results? Clinics lose $50K+ annually to missed calls. Here\'s the breakdown.',
      author: 'Mohammed Al-Kindi',
      date: 'November 5, 2024',
      category: 'Data & Insights',
      readTime: '7 min read',
      slug: 'cost-of-missed-calls',
    },
    {
      id: 4,
      title: 'HIPAA Compliance for GCC Clinics: What You Need to Know',
      excerpt: 'Patient data security isn\'t optional. Learn what HIPAA compliance means for your clinic and how to stay compliant.',
      author: 'Dr. Ahmed Al-Harthi',
      date: 'October 28, 2024',
      category: 'Compliance',
      readTime: '8 min read',
      slug: 'hipaa-compliance-gcc',
    },
    {
      id: 5,
      title: 'AI in Healthcare: Separating Hype from Reality',
      excerpt: 'AI is transforming healthcare. But not all AI is created equal. Here\'s what actually works for clinics.',
      author: 'Mohammed Al-Kindi',
      date: 'October 20, 2024',
      category: 'Technology',
      readTime: '9 min read',
      slug: 'ai-in-healthcare',
    },
    {
      id: 6,
      title: 'Case Study: How Al-Mansoori Dental Recovered $47K in 90 Days',
      excerpt: 'A dental clinic in Muscat was losing patients to missed calls. Here\'s how they recovered $47K in lost revenue in just 3 months.',
      author: 'Fatima Al-Mazrouei',
      date: 'October 12, 2024',
      category: 'Case Studies',
      readTime: '6 min read',
      slug: 'case-study-al-mansoori',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Insights for Clinic Leaders
          </h1>
          <p className="text-xl text-gray-600">
            Data-driven strategies to improve patient communication, reduce no-shows, and grow your clinic.
          </p>
        </div>
      </section>

      {/* BLOG POSTS GRID */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Category Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex-grow">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-6 flex-grow">
                  {post.excerpt}
                </p>

                {/* Meta Information */}
                <div className="space-y-3 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="text-gray-500">
                    {post.readTime}
                  </div>
                </div>

                {/* Read More Link */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-teal-600 hover:text-teal-700 font-semibold inline-flex items-center gap-2"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center">
            <button className="px-8 py-3 border-2 border-teal-600 text-teal-600 hover:bg-teal-50 rounded-lg font-semibold transition-colors">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Get Weekly Insights
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Subscribe to our newsletter for clinic management tips, healthcare tech trends, and exclusive case studies.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@clinic.om"
              required
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-teal-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </form>

          <p className="text-teal-100 text-sm mt-4">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
