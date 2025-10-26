'use client'
import { motion } from 'framer-motion'
import { Shield, Bell, Key, BookOpen, Trophy, GraduationCap } from 'lucide-react'

export default function Features() {
  const features = [
    { icon: Shield, title: "Personal Security Plan Builder", description: "Step-by-step guidance to secure your digital life" },
    { icon: Bell, title: "Breach Monitoring", description: "Know instantly if your email appears in data breaches" },
    { icon: Key, title: "Password Strength Checker", description: "Test passwords against NIST 2025 guidelines" },
    { icon: BookOpen, title: "Daily Security Tips", description: "Learn something new every day with curated content" },
    { icon: Trophy, title: "Gamification", description: "Build habits with streaks, points, and achievements" },
    { icon: GraduationCap, title: "Learning Hub", description: "Complete lessons and earn certifications" }
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Stay Secure
          </h2>
          <p className="text-lg text-gray-600">
            Powerful features designed to make security simple
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
