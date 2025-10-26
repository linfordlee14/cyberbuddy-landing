'use client'
import { motion } from 'framer-motion'
import { FolderOpen, BookMarked, TrendingUp } from 'lucide-react'

export default function Solution() {
  const steps = [
    {
      icon: FolderOpen,
      number: "1",
      title: "Build Your Plan",
      description: "Interactive Personal Security Plan (PSP) checklist covering all aspects of your digital life"
    },
    {
      icon: BookMarked,
      number: "2",
      title: "Learn Daily",
      description: "Bite-sized security tips and lessons delivered every morning. Just 5-10 minutes a day."
    },
    {
      icon: TrendingUp,
      number: "3",
      title: "Track Progress",
      description: "Visual security score, streak tracking, and achievements to build lasting habits"
    }
  ]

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
            Your Security Transformation Starts Here
          </h2>
          <p className="text-lg text-gray-600">
            Three simple steps to build lasting security habits
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg z-10">
                  {step.number}
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 pt-12 text-center hover:shadow-lg transition">
                  <Icon className="w-10 h-10 text-cyberbuddy-blue mb-4 mx-auto" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
