import { CreditCard, Wifi, Smartphone, ShieldCheck, Clock, Users } from "lucide-react"

export default function FeaturesHighlight() {
  const features = [
    {
      icon: CreditCard,
      title: "Flexible Termly Installment Payment Plans",
      description: "Manage school fees with convenient installment options tailored to your family's budget. Our flexible payment system ensures quality education remains accessible.",
      color: "bg-green-500"
    },
    {
      icon: Wifi,
      title: "Offline-Ready Digital Classrooms",
      description: "Access learning materials anytime, anywhere. Our LMS engine supports offline functionality, ensuring uninterrupted learning even without internet connectivity.",
      color: "bg-blue-500"
    },
    {
      icon: Smartphone,
      title: "Parent Mobile App",
      description: "Stay connected with your child's education through real-time updates on attendance, grades, assignments, and school announcements.",
      color: "bg-purple-500"
    },
    {
      icon: ShieldCheck,
      title: "Secure Learning Environment",
      description: "Advanced security measures and safety protocols ensure a protected environment where students can focus on learning and personal growth.",
      color: "bg-red-500"
    },
    {
      icon: Clock,
      title: "24/7 Learning Access",
      description: "Round-the-clock access to digital resources, recorded lessons, and supplementary materials to support diverse learning schedules.",
      color: "bg-orange-500"
    },
    {
      icon: Users,
      title: "Dedicated Student Support",
      description: "Personalized guidance from experienced counselors and academic advisors to help students navigate their educational journey successfully.",
      color: "bg-teal-500"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose TurnJoy?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powered by our advanced LMS engine, we deliver innovative features that enhance 
            the educational experience for students, parents, and educators.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              >
                <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Experience the TurnJoy Difference</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of families who trust us with their children's education. 
              Our innovative approach combines traditional values with modern technology.
            </p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200">
              Schedule a School Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
