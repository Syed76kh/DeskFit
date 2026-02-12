import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Flame, Award, Calendar } from "lucide-react";
import { motion } from "motion/react";

const weeklyData = [
  { day: "Mon", minutes: 16, calories: 45 },
  { day: "Tue", minutes: 8, calories: 24 },
  { day: "Wed", minutes: 24, calories: 68 },
  { day: "Thu", minutes: 16, calories: 45 },
  { day: "Fri", minutes: 8, calories: 24 },
  { day: "Sat", minutes: 32, calories: 89 },
  { day: "Sun", minutes: 16, calories: 45 },
];

const monthlyData = [
  { week: "W1", minutes: 72 },
  { week: "W2", minutes: 96 },
  { week: "W3", minutes: 120 },
  { week: "W4", minutes: 88 },
];

const achievements = [
  { name: "7-Day Streak", icon: Flame, color: "text-orange-500", bgColor: "bg-orange-50" },
  { name: "100 Minutes", icon: TrendingUp, color: "text-blue-500", bgColor: "bg-blue-50" },
  { name: "Early Bird", icon: Award, color: "text-teal-500", bgColor: "bg-teal-50" },
];

export function Analytics() {
  const [timeframe, setTimeframe] = useState<"week" | "month">("week");

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-light text-slate-900">Progress</h1>
      </motion.div>

      {/* Timeframe Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex space-x-3"
      >
        <button
          onClick={() => setTimeframe("week")}
          className={`flex-1 py-3 rounded-xl font-medium transition-all ${
            timeframe === "week"
              ? "bg-teal-600 text-white shadow-md"
              : "bg-white text-slate-600 border border-slate-200"
          }`}
        >
          This Week
        </button>
        <button
          onClick={() => setTimeframe("month")}
          className={`flex-1 py-3 rounded-xl font-medium transition-all ${
            timeframe === "month"
              ? "bg-teal-600 text-white shadow-md"
              : "bg-white text-slate-600 border border-slate-200"
          }`}
        >
          This Month
        </button>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-2">
          <div className="flex items-center space-x-2 text-teal-600">
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Streak</span>
          </div>
          <p className="text-3xl font-light text-slate-900">7 days</p>
          <p className="text-slate-500 text-xs">Personal best!</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-2">
          <div className="flex items-center space-x-2 text-orange-600">
            <Flame className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Total</span>
          </div>
          <p className="text-3xl font-light text-slate-900">311 kcal</p>
          <p className="text-slate-500 text-xs">This week</p>
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <h2 className="text-lg font-light text-slate-900 mb-6">
          {timeframe === "week" ? "Daily Activity" : "Weekly Activity"}
        </h2>
        <div className="h-64">
          {timeframe === "week" ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  width={30}
                />
                <Bar dataKey="minutes" radius={[8, 8, 0, 0]}>
                  {weeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#14b8a6" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  width={30}
                />
                <Line
                  type="monotone"
                  dataKey="minutes"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  dot={{ fill: "#14b8a6", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

      {/* Body Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Body Insights</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Posture Score</span>
              <span className="text-sm font-medium text-slate-900">85%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: "85%" }} />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Flexibility</span>
              <span className="text-sm font-medium text-slate-900">72%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: "72%" }} />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Consistency</span>
              <span className="text-sm font-medium text-slate-900">92%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: "92%" }} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Achievements</h2>

        <div className="grid grid-cols-3 gap-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center space-y-2"
              >
                <div className={`w-12 h-12 ${achievement.bgColor} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${achievement.color}`} />
                </div>
                <p className="text-xs text-slate-600 text-center font-medium">{achievement.name}</p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Weekly Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">This Week</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs">Total sessions</p>
            <p className="text-2xl font-light text-slate-900">7</p>
          </div>
          <div className="space-y-1">
            <p className="text-slate-500 text-xs">Active time</p>
            <p className="text-2xl font-light text-slate-900">120 min</p>
          </div>
          <div className="space-y-1">
            <p className="text-slate-500 text-xs">Avg. session</p>
            <p className="text-2xl font-light text-slate-900">17 min</p>
          </div>
          <div className="space-y-1">
            <p className="text-slate-500 text-xs">Completion</p>
            <p className="text-2xl font-light text-slate-900">100%</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
