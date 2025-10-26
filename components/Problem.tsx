'use client'
import { motion } from 'framer-motion'
import { BookOpen, Clock, Frown } from 'lucide-react'

export default function Problem() {
  const problems = [
    {
      icon: BookOpen,
      title: "Know Security, But Don't Apply It",
      description: "You've learned about passwords, 2FA, and breaches in class... but your own accounts are still a mess."
    },
    {
      icon: Clock,
      title: "No Time for Complex Tools",
      description: "Enterprise solutions are overwhelming. You need something simple that fits into your daily routine."
    },
    {
      icon: Frown,
      title: "No Structure or Accountability",
      description: "Without a clear plan, security habits fall by the wayside. You need guidance and motivation."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sound Familiar?
          </h2>
          <p className="text-lg text-gray-600">
            You're not alone. Most people struggle with these challenges.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
              >
                <Icon className="w-12 h-12 text-cyberbuddy-blue mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {problem.title}
                </h3>
                <p className="text-gray-600">
                  {problem.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
