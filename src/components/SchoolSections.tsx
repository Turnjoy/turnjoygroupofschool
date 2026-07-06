import { Baby, Users, FlaskConical, Briefcase, BookOpen } from "lucide-react"

export default function SchoolSections() {
  return (
    <section id="sections" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Academic Structure</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive dual-track educational system designed to nurture students 
            from early childhood through secondary education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Primary Wing */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-primary-600 p-3 rounded-xl">
                <Baby className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Primary Wing</h3>
                <p className="text-primary-600 font-medium">Foundation Years</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-white p-2 rounded-lg mt-1">
                  <Users className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Playgroup to Primary 6</h4>
                  <p className="text-gray-600 text-sm">
                    Building strong foundations through play-based learning and structured academics
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-4 mt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Key Focus Areas</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                    <span>Early literacy and numeracy development</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                    <span>Creative arts and physical education</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                    <span>Social-emotional learning</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                    <span>Basic STEM introduction</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Secondary Wing */}
          <div className="bg-gradient-to-br from-accent-50 to-accent-100 rounded-2xl p-8 border-2 border-accent-200 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-accent-500 p-3 rounded-xl">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Secondary Wing</h3>
                <p className="text-accent-600 font-medium">College Preparatory</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-white p-2 rounded-lg mt-1">
                  <Users className="w-5 h-5 text-accent-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">JSS 1 to SSS 3</h4>
                  <p className="text-gray-600 text-sm">
                    Specialized tracks preparing students for higher education and careers
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-4 mt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Academic Tracks</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <FlaskConical className="w-5 h-5 text-primary-600" />
                    <div>
                      <span className="font-semibold text-gray-900">Science Track</span>
                      <p className="text-xs text-gray-600">Physics, Chemistry, Biology, Mathematics</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Briefcase className="w-5 h-5 text-green-600" />
                    <div>
                      <span className="font-semibold text-gray-900">Commercial Track</span>
                      <p className="text-xs text-gray-600">Accounting, Economics, Business Studies</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <div>
                      <span className="font-semibold text-gray-900">Humanities Track</span>
                      <p className="text-xs text-gray-600">Literature, History, Government, Languages</p>
                    </div>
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
