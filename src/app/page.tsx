export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to TurnJoy Group</h1>
        <p className="text-gray-600 mb-8">Navigate to /school/turnjoy to view the school website</p>
        <a href="/school/turnjoy" className="btn-primary inline-block">
          Go to School Website
        </a>
      </div>
    </div>
  )
}
