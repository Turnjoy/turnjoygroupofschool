import Link from "next/link"
import { FileText, Users, Award } from "lucide-react"

export default function AdmissionGuidelines() {
  return (
    <section id="admissions" className="py-20 bg-gradient-to-br from-white via-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.24em] text-primary-600 font-semibold">
              Admission Guidelines
            </p>
            <h2 className="text-4xl font-bold text-gray-900">
              Join TurnJoy Group of Schools for a brighter future.
            </h2>
            <p className="text-lg text-gray-600 max-w-xl">
              Our admissions process is designed to be transparent, supportive and student-centered.
              Discover how your child can thrive in a school environment that values academic rigor,
              character development and digital innovation.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="https://lms-a5n7.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                Start Admission Inquiry
              </a>
              <Link
                href="#sections"
                className="btn-secondary text-center"
              >
                Explore Academic Tracks
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-600 text-white mb-5">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Simple Admission Steps</h3>
              <ul className="space-y-3 text-gray-600">
                <li>Complete our online inquiry form</li>
                <li>Attend a guided parent-student orientation</li>
                <li>Submit assessment and registration details</li>
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-primary-600 text-white rounded-3xl p-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-lg">Parent Support</h4>
                <p className="text-sm text-blue-100 mt-2">Guidance on documentation, fees, and school orientation.</p>
              </div>
              <div className="bg-accent-500 text-white rounded-3xl p-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-lg">Merit Scholarships</h4>
                <p className="text-sm text-blue-100 mt-2">Available for top academic performers and talented learners.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
