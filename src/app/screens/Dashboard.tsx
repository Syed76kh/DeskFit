import { Link } from "react-router";
import { Activity, Zap, Clock, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export function Dashboard() {
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  const stats = [
    { label: "Calories", value: "247", unit: "kcal", icon: Zap, color: "text-orange-500" },
    { label: "Active time", value: "24", unit: "min", icon: Clock, color: "text-blue-500" },
    { label: "Posture", value: "85", unit: "%", icon: Activity, color: "text-teal-500" },
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <p className="text-slate-500 text-sm font-light">{greeting}</p>
        <h1 className="text-3xl font-light text-slate-900">Dashboard</h1>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
            >
              <div className={`${stat.color}`}>
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <p className="text-2xl font-light text-slate-900">
                  {stat.value}
                  <span className="text-sm text-slate-500 ml-1">{stat.unit}</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Quick Start Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 shadow-lg"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-light text-white">Quick Stretch</h2>
              <p className="text-teal-100 text-sm">8 minutes • Light intensity</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-teal-50 text-sm font-light">
            Quick desk routine to reduce stiffness and improve focus
          </p>
          <Link
            to="/app/exercise"
            className="block w-full bg-white text-teal-600 text-center py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
          >
            Start Workout
          </Link>
        </div>
      </motion.div>

      {/* Today's Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Today's Activity</h2>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-900 font-medium">Morning Desk Routine</p>
              <p className="text-slate-500 text-sm">Completed at 9:30 AM</p>
            </div>
            <div className="text-right">
              <p className="text-slate-900 font-medium">8 min</p>
              <p className="text-slate-500 text-sm">6 exercises</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: "100%" }} />
            </div>
            <span className="text-slate-600 text-xs">100%</span>
          </div>
        </div>
      </motion.div>

      {/* Posture Alert */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-amber-50 border border-amber-100 rounded-2xl p-5"
      >
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-slate-900 font-medium text-sm">Posture reminder</h3>
            <p className="text-slate-600 text-sm font-light">
              You've been sitting for 90 minutes. Stand up and stretch for better posture.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Recommended Workouts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-light text-slate-900">Recommended for You</h2>
          <Link to="/app/recommendations" className="text-teal-600 text-sm font-medium">
            See all
          </Link>
        </div>

        <div className="space-y-3">
          <Link
            to="/app/workout/1"
            className="block bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-teal-200 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-slate-900 font-medium">Neck & Shoulder Relief</h3>
                <p className="text-slate-500 text-sm">5 min • 4 exercises</p>
              </div>
              <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-teal-600" />
              </div>
            </div>
          </Link>

          <Link
            to="/app/workout/2"
            className="block bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-teal-200 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-slate-900 font-medium">Eye Strain Relief</h3>
                <p className="text-slate-500 text-sm">3 min • 3 exercises</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
