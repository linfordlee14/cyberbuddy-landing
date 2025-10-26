import { Rocket, Award, GraduationCap } from "lucide-react";

export default function Roadmap() {
  const items = [
    {
      time: "Q4 2025",
      title: "Beta Launch & Early Access",
      icon: <Rocket className="text-cyberbuddy-blue" size={28} />,
      desc: "Invite-only beta for students and educators."
    },
    {
      time: "Q1 2026",
      title: "Gamification & Advanced PSP",
      icon: <Award className="text-success-green" size={28} />,
      desc: "Badges, points, new personal security plan templates."
    },
    {
      time: "Q2 2026",
      title: "Institutional & Educator Plans",
      icon: <GraduationCap className="text-warning-orange" size={28} />,
      desc: "Bulk licensing for schools, educator dashboard."
    },
    {
      time: "Q3 2026",
      title: "Learning Hub & Browser Extension",
      // Re-use the Rocket or Award icon:
      icon: <Rocket className="text-cyberbuddy-dark-blue" size={28} />,
      desc: "50+ new learning modules and first CyberBuddy browser extension."
    }
  ];
  
  return (
    <section id="roadmap" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">Product Roadmap</h2>
        <ol className="relative border-l-4 border-cyberbuddy-blue ml-4">
          {items.map((item, idx) => (
            <li key={item.time} className="mb-12 ml-6 flex items-start">
              <span className="absolute -left-7 flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-lg">
                {item.icon}
              </span>
              <div>
                <span className="block text-lg font-bold text-cyberbuddy-blue">{item.time}</span>
                <span className="block text-xl font-semibold mb-1">{item.title}</span>
                <span className="block text-gray-700 mb-2">{item.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
