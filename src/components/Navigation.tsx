import Link from "next/link"
import { GraduationCap, LogIn, Shield } from "lucide-react"

export default function Navigation() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* School Name */}
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TurnJoy Group of Schools</h1>
              <p className="text-xs text-gray-500">Excellence in Education</p>
            </div>
          </div>

          {/* Portal Buttons */}
          <div className="flex items-center space-x-4">
            <a
              href="https://turnjoy.lms-a5n7.onrender.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 btn-secondary"
            >
              <LogIn className="w-5 h-5" />
              <span>Portal Login</span>
            </a>
            <Link 
              href="/school/turnjoy/admin"
              className="flex items-center space-x-2 btn-primary"
            >
              <Shield className="w-5 h-5" />
              <span>Staff Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
