import { Link } from "react-router";
import { Clock, Bell, Heart, Eye, Zap } from "lucide-react";
import { motion } from "motion/react";

const recommendations = [
  {
    title: "Eye Strain Relief",
    description: "You've been looking at screens for 6 hours today",
    duration: "3 min",
    exercises: 3,
    icon: Eye,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    priority: "high",
  },
  {
    title: "Neck & Shoulder Relief",
    description: "Recommended after 2 hours of sitting",
    duration: "5 min",
    exercises: 4,
    icon: Heart,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    priority: "medium",
  },
  {
    title: "Lower Back Stretch",
    description: "Great for relieving tension from sitting",
    duration: "6 min",
    exercises: 5,
    icon: Zap,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    priority: "medium",
  },
];

const reminders = [
  {
    time: "10:00 AM",
    title: "Morning desk stretch",
    completed: true,
  },
  {
    time: "2:00 PM",
    title: "Afternoon posture check",
    completed: false,
  },
  {
    time: "5:00 PM",
    title: "End-of-day movement",
    completed: false,
  },
];

const fatigueTips = [
  {
    title: "Take micro-breaks",
    description: "Stand up and move every 30 minutes to boost energy and circulation.",
  },
  {
    title: "Adjust your workspace",
    description: "Ensure your monitor is at eye level and chair supports your lower back.",
  },
  {
    title: "Stay hydrated",
    description: "Drink water regularly throughout the day to maintain focus and energy.",
  },
];

export function Recommendations() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-light text-slate-900">For You</h1>
        <p className="text-slate-500 text-sm mt-1">Personalized recommendations</p>
      </motion.div>

      {/* Priority Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg"
      >
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Eye className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-medium text-white">Take an eye break</h2>
                <span className="px-2 py-0.5 bg-white/20 rounded-full text-white text-xs">Priority</span>
              </div>
              <p className="text-blue-100 text-sm font-light">
                You've been looking at screens for 6 hours. Rest your eyes with the 20-20-20 rule.
              </p>
            </div>
            <Link
              to="/app/workout/2"
              className="inline-block bg-white text-blue-600 px-5 py-2.5 rounded-xl text-sm font-medium shadow-md hover:shadow-lg transition-all"
            >
              Start Exercise
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Recommended Exercises */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Recommended Exercises</h2>

        <div className="space-y-3">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <Link
                key={index}
                to={`/app/workout/${index + 1}`}
                className="block bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-teal-200 transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${rec.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${rec.color}`} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="space-y-1">
                      <h3 className="text-slate-900 font-medium">{rec.title}</h3>
                      <p className="text-slate-500 text-sm font-light">{rec.description}</p>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{rec.duration}</span>
                      </div>
                      <span>•</span>
                      <span>{rec.exercises} exercises</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* Stretch Reminders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-light text-slate-900">Today's Reminders</h2>
          <button className="text-teal-600 text-sm font-medium">Edit</button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
          {reminders.map((reminder, index) => (
            <div key={index} className="p-5 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  reminder.completed ? "bg-teal-50" : "bg-slate-50"
                }`}>
                  <Bell className={`w-5 h-5 ${reminder.completed ? "text-teal-600" : "text-slate-400"}`} />
                </div>
                <div className="space-y-0.5">
                  <p className={`text-sm font-medium ${reminder.completed ? "text-slate-400 line-through" : "text-slate-900"}`}>
                    {reminder.title}
                  </p>
                  <p className="text-xs text-slate-500">{reminder.time}</p>
                </div>
              </div>
              {!reminder.completed && (
                <button className="text-teal-600 text-sm font-medium">Start</button>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Fatigue Recovery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Fatigue Recovery Tips</h2>

        <div className="space-y-3">
          {fatigueTips.map((tip, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
            >
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-teal-600 text-sm font-medium">{index + 1}</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-slate-900 font-medium text-sm">{tip.title}</h3>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">{tip.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-slate-100 rounded-2xl p-5"
      >
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-slate-900 font-medium text-sm">Smart Reminders</h3>
            <p className="text-slate-600 text-sm font-light">
              Get personalized notifications based on your activity patterns
            </p>
          </div>
          <button className="relative w-12 h-6 rounded-full bg-teal-600 flex-shrink-0">
            <span className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
