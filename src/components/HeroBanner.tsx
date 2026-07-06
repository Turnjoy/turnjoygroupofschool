import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"

export default function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm font-medium">Est. 1995 • Accredited Institution</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Nurturing Excellence in Knowledge and Character
            </h1>
            
            <p className="text-xl text-blue-100 max-w-lg">
              Providing world-class education with a holistic approach to academic excellence, 
              moral development, and future-ready skills.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#admissions"
                className="btn-accent inline-flex items-center justify-center space-x-2 text-lg"
              >
                <span>Admission Guidelines</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="#sections"
                className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors duration-200 inline-flex items-center justify-center"
              >
                Explore Our Programs
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-white/10 rounded-xl">
                    <div className="text-4xl font-bold mb-2">28+</div>
                    <div className="text-sm text-blue-100">Years of Excellence</div>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-xl">
                    <div className="text-4xl font-bold mb-2">5000+</div>
                    <div className="text-sm text-blue-100">Students Enrolled</div>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-xl">
                    <div className="text-4xl font-bold mb-2">98%</div>
                    <div className="text-sm text-blue-100">Graduation Rate</div>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-xl">
                    <div className="text-4xl font-bold mb-2">150+</div>
                    <div className="text-sm text-blue-100">Qualified Staff</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
