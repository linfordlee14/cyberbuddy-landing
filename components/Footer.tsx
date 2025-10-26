import { Facebook, Github, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-white font-bold text-xl mb-2">CyberBuddy</div>
            <p className="text-sm text-gray-400 mb-4">Your personal cybersecurity mentor</p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=100084779703710" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Facebook size={20} /></a>
              <a href="https://www.linkedin.com/company/108268234" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Linkedin size={20} /></a>
              <a href="https://github.com/linfordlee14" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#roadmap" className="hover:text-white transition">Roadmap</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:linfytechsolutions@gmail.com" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://linford-musiyambodza.vercel.app" target="_blank" className="hover:text-white transition">Developer Portfolio</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-sm text-center">
          <p>© 2025 CyberBuddy by Linfy Tech Solutions | Made with ❤️ in Cape Town, South Africa 🇿🇦</p>
          <p className="mt-2 text-gray-500">Email: linfytechsolutions@gmail.com</p>
        </div>
      </div>
    </footer>
  )
}
