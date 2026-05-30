"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

// Define the shape of a health log entry from Supabase
interface HealthLog {
  id: string;
  date: string;
  weight: number;
  sleep_hours: number;
  mood: number;
  created_at: string;
}

export default function TrackerPage() {
  // State for recent log entries
  const [logs, setLogs] = useState<HealthLog[]>([]);
  // Form input state
  const [weight, setWeight] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [mood, setMood] = useState("3");
  const [saving, setSaving] = useState(false);

  // Fetch recent logs when the page loads
  useEffect(() => {
    fetchLogs();
  }, []);

  // Query the last 7 days of health logs from Supabase
  async function fetchLogs() {
    const { data } = await supabase
      .from("health_logs")
      .select("*")
      .order("date", { ascending: false })
      .limit(7);

    if (data) setLogs(data);
  }

  // Insert a new health log entry for today
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const today = new Date().toISOString().split("T")[0];

    const { error } = await supabase.from("health_logs").insert({
      date: today,
      weight: Number(weight),
      sleep_hours: Number(sleepHours),
      mood: Number(mood),
    });

    if (!error) {
      setWeight("");
      setSleepHours("");
      setMood("3");
      fetchLogs();
    }

    setSaving(false);
  }

  // Emoji representations for mood levels 1-5
  const moodEmojis = ["\ud83d\ude22", "\ud83d\ude1f", "\ud83d\ude10", "\ud83d\ude42", "\ud83d\ude0a"];

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link href="/" className="text-pink-600 hover:underline">
        \u2190 Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-blue-700 mt-4">
        \ud83d\udcca Health Tracker
      </h1>
      <p className="text-gray-600 mt-2">
        Log your daily health metrics to track your recovery.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 bg-white p-4 rounded-xl shadow">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Weight (kg)
          </label>
          <input
            type="number"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg"
            placeholder="e.g., 65.5"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sleep (hours)
          </label>
          <input
            type="number"
            step="0.5"
            value={sleepHours}
            onChange={(e) => setSleepHours(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg"
            placeholder="e.g., 6"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Mood (1-5)
          </label>
          <div className="flex gap-2 mt-1">
            {moodEmojis.map((emoji, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setMood(String(i + 1))}
                className={`text-2xl p-2 rounded-lg ${
                  mood === String(i + 1) ? "bg-blue-100 ring-2 ring-blue-400" : ""
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Log Today's Health"}
        </button>
      </form>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-700">Recent Logs</h2>
        {logs.length === 0 ? (
          <p className="text-gray-400 mt-2">No logs yet. Start tracking today!</p>
        ) : (
          <div className="mt-2 space-y-2">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm"
              >
                <span className="text-sm text-gray-600">{log.date}</span>
                <span className="text-sm">{log.weight} kg</span>
                <span className="text-sm">{log.sleep_hours}h sleep</span>
                <span className="text-xl">{moodEmojis[log.mood - 1]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}