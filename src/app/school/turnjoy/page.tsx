import Navigation from "../../../components/Navigation"
import HeroBanner from "../../../components/HeroBanner"
import AdmissionGuidelines from "../../../components/AdmissionGuidelines"
import SchoolExperience from "../../../components/SchoolExperience"
import SchoolSections from "../../../components/SchoolSections"
import FeaturesHighlight from "../../../components/FeaturesHighlight"
import Footer from "../../../components/Footer"

export default function TurnJoySchoolPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navigation />
      <HeroBanner />
      <AdmissionGuidelines />
      <SchoolExperience />
      <SchoolSections />
      <FeaturesHighlight />
      <Footer />
    </div>
  )
}
