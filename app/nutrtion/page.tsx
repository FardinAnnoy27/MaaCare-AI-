"use client";

import { useState } from "react";
import Link from "next/link";

export default function NutritionPage() {
  const [weeksPostpartum, setWeeksPostpartum] = useState("");
  const [isBreastfeeding, setIsBreastfeeding] = useState(true);
  const [restrictions, setRestrictions] = useState("");
  const [weight, setWeight] = useState("");
  const [mealPlan, setMealPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMealPlan("");

    try {
      const response = await fetch("/api/nutrition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weeksPostpartum: Number(weeksPostpartum),
          isBreastfeeding,
          restrictions,
          weight: Number(weight),
        }),
      });

      const data = await response.json();
      if (data.mealPlan) {
        setMealPlan(data.mealPlan);
      } else {
        setMealPlan("Sorry, could not generate a meal plan. Please try again.");
      }
    } catch {
      setMealPlan("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link href="/" className="text-pink-600 hover:underline">
        \u2190 Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-green-700 mt-4">
        \ud83e\udd57 AI Nutrition Planner
      </h1>
      <p className="text-gray-600 mt-2">
        Get a personalized meal plan with local Bangladeshi foods for your postpartum recovery.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Weeks Postpartum
          </label>
          <input
            type="number"
            value={weeksPostpartum}
            onChange={(e) => setWeeksPostpartum(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg"
            placeholder="e.g., 4"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Current Weight (kg)
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg"
            placeholder="e.g., 65"
            required
          />
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isBreastfeeding}
              onChange={(e) => setIsBreastfeeding(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">Currently breastfeeding</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Dietary Restrictions (optional)
          </label>
          <input
            type="text"
            value={restrictions}
            onChange={(e) => setRestrictions(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg"
            placeholder="e.g., no shellfish, lactose intolerant"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Generating meal plan..." : "Generate Meal Plan"}
        </button>
      </form>

      {mealPlan && (
        <div className="mt-6 p-4 bg-white rounded-xl shadow">
          <h2 className="text-lg font-semibold text-green-700 mb-2">
            Your Personalized Meal Plan
          </h2>
          <div className="whitespace-pre-wrap text-gray-700">{mealPlan}</div>
        </div>
      )}
    </main>
  );
}