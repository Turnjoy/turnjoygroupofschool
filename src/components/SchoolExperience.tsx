import { Sparkles, Globe2, HeartHandshake } from "lucide-react"

export default function SchoolExperience() {
  const highlights = [
    {
      icon: Sparkles,
      title: "Innovative Blended Learning",
      description: "A balanced digital and classroom experience that equips learners with modern skills while nurturing academic discipline.",
      accent: "from-primary-500 to-primary-700"
    },
    {
      icon: Globe2,
      title: "Global Perspective",
      description: "Curriculum and co-curricular activities designed to broaden horizons and prepare students for opportunities beyond the classroom.",
      accent: "from-accent-400 to-accent-600"
    },
    {
      icon: HeartHandshake,
      title: "Character & Community",
      description: "A strong values program focused on leadership, empathy, and ethical citizenship across every stage of schooling.",
      accent: "from-slate-400 to-slate-600"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-600 font-semibold mb-4">
            A premium school experience
          </p>
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Learning beyond textbooks, built for tomorrow.
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">
            TurnJoy blends technology, values and academic excellence to create a student journey that feels modern,
            human and future-ready.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-slate-50 p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br ${item.accent} text-white mb-6`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
