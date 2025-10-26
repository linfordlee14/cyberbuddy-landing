'use client'
import { motion } from 'framer-motion'
import { Lock, Mail, Gift } from 'lucide-react'
import { useState } from 'react'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const res = await fetch('https://formspree.io/f/mpwowqjn', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(e.target as HTMLFormElement),
    })

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="waitlist" className="py-20 bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">You're on the list!</h2>
            <p className="text-lg text-blue-100">We'll email you when CyberBuddy launches in January 2026.</p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="waitlist" className="py-20 bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Take Control of Your Digital Security?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Join 500+ students and professionals already securing their digital lives.
          </p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 text-left shadow-2xl">
            <div className="space-y-4 mb-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email address *</label>
                <input type="email" id="email" name="email" required placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyberbuddy-blue focus:border-transparent text-gray-900" />
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your name *</label>
                <input type="text" id="name" name="name" required placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyberbuddy-blue focus:border-transparent text-gray-900" />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">I am a...</label>
                <select id="role" name="role" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyberbuddy-blue focus:border-transparent text-gray-900">
                  <option>Student</option>
                  <option>Professional</option>
                  <option>Educator</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full px-8 py-4 bg-gradient-to-r from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white font-semibold rounded-lg hover:shadow-lg transition">
              Get Early Access - Free Beta
            </button>

            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-2"><Lock size={16} /> Your email is safe</span>
              <span className="flex items-center gap-2"><Mail size={16} /> No spam</span>
              <span className="flex items-center gap-2"><Gift size={16} /> Unsubscribe anytime</span>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
