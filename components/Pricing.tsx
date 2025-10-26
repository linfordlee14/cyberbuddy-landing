'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Early Bird Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Special launch pricing for the first 100 users
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-200 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Forever</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">R0</span>
              <span className="text-gray-600">/month</span>
            </div>

            <ul className="space-y-4 mb-8">
              {["PSP Builder (basic)", "3 tips per week", "1 breach check", "Security score", "5 learning modules"].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-success-green flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>

            <a href="#waitlist" className="block w-full px-6 py-3 border-2 border-cyberbuddy-blue text-cyberbuddy-blue font-semibold rounded-lg hover:bg-blue-50 transition text-center">
              Start Free
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white rounded-2xl p-8 relative shadow-2xl"
          >
            <div className="absolute -top-4 right-8 bg-warning-orange text-white px-4 py-1 rounded-full text-sm font-semibold">
              🎁 POPULAR
            </div>

            <h3 className="text-2xl font-bold mb-2">Premium</h3>
            <div className="mb-6">
              <span className="text-2xl line-through opacity-60">R119.99</span>
              <span className="text-4xl font-bold ml-2">R89.99</span>
              <span className="opacity-90">/month</span>
              <p className="text-sm opacity-90 mt-1">25% off for early adopters</p>
            </div>

            <ul className="space-y-4 mb-8">
              {["Everything in Free", "Unlimited daily tips", "Unlimited breach checks", "Full learning hub", "Priority support", "Ad-free experience"].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a href="#waitlist" className="block w-full px-6 py-3 bg-white text-cyberbuddy-blue font-semibold rounded-lg hover:bg-blue-50 transition text-center">
              Join Waitlist - Get 3 Months Free
            </a>
          </motion.div>
        </div>

        <p className="text-center mt-8 text-warning-orange font-semibold">
          🔥 First 100 signups get LIFETIME 50% discount
        </p>
      </div>
    </section>
  )
}
