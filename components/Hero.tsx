'use client'
import { motion } from 'framer-motion'
import { Shield, Smartphone, Trophy, Lock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyberbuddy-blue to-cyberbuddy-dark-blue text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Your Personal Cybersecurity Mentor in Your Pocket
          </h1>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Build, track, and maintain your Personal Security Plan with daily guidance, 
            gamified learning, and real-time breach alerts.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-2">
              <Shield size={16} /> For Students
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-2">
              <Smartphone size={16} /> Mobile-First
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-2">
              <Trophy size={16} /> Gamified
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-2">
              <Lock size={16} /> Secure
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#waitlist" 
              className="px-8 py-4 bg-white text-cyberbuddy-blue font-semibold rounded-lg hover:bg-blue-50 transition shadow-lg text-center"
            >
              Join the Waitlist - Free Beta
            </a>
            <a 
              href="#features" 
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white font-semibold rounded-lg hover:bg-white/20 transition text-center"
            >
              Watch Demo
            </a>
          </div>

          <p className="mt-6 text-sm text-blue-100">
            🎁 First 100 signups get lifetime 50% discount
          </p>
        </motion.div>
      </div>
    </section>
  )
}
