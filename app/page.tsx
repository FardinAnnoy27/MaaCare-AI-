import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="text-center py-8">
        <h1 className="text-4xl font-bold text-pink-700">🤱 MaaCare AI</h1>
        <p className="text-lg text-gray-600 mt-2">
          Your AI-powered postpartum health companion
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Link
          href="/nutrition"
          className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-green-700">🥗 Nutrition Planner</h2>
          <p className="text-gray-600 mt-2">
            Get personalized meal plans with local Bangladeshi foods
          </p>
        </Link>

        <Link
          href="/chat"
          className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-purple-700">🧠 Mental Health Support</h2>
          <p className="text-gray-600 mt-2">
            Chat with an AI companion for emotional support
          </p>
        </Link>

        <Link
          href="/tracker"
          className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-blue-700">📊 Health Tracker</h2>
          <p className="text-gray-600 mt-2">
            Log and track your daily health metrics
          </p>
        </Link>
      </div>
    </main>
  );
}