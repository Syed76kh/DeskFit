import { Link } from "react-router";
import { Clock, Zap, ChevronLeft, Play } from "lucide-react";
import { motion } from "motion/react";

const workoutExercises = [
  {
    name: "Neck Stretch",
    sets: 2,
    reps: "30s hold",
    rest: "10s",
    difficulty: "Easy",
    tips: "Keep shoulders relaxed and avoid forcing the stretch. Move slowly and breathe deeply.",
  },
  {
    name: "Shoulder Rolls",
    sets: 3,
    reps: "10 rolls",
    rest: "10s",
    difficulty: "Easy",
    tips: "Make full, controlled circles. Focus on loosening tight shoulder muscles.",
  },
  {
    name: "Overhead Stretch",
    sets: 2,
    reps: "30s hold",
    rest: "10s",
    difficulty: "Easy",
    tips: "Stand up straight. Reach overhead and slightly back. Feel the stretch in your chest.",
  },
  {
    name: "Wrist Circles",
    sets: 2,
    reps: "10 each way",
    rest: "10s",
    difficulty: "Easy",
    tips: "Gentle circular motions. Great for preventing repetitive strain injury.",
  },
];

export function WorkoutDetail() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with gradient */}
      <div className="bg-gradient-to-br from-teal-500 to-teal-600 px-6 pt-6 pb-12">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/app"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h1 className="text-3xl font-light text-white">Neck & Shoulder Relief</h1>
          <div className="flex items-center space-x-6 text-teal-50 text-sm">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>5 minutes</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>Low intensity</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 space-y-6 pb-24">
        {/* Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4"
        >
          <h2 className="text-lg font-light text-slate-900">Overview</h2>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            This targeted routine helps relieve tension in the neck and shoulders, common problem areas for
            desk workers. Perform these exercises every 2-3 hours for best results.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="text-center">
              <p className="text-2xl font-light text-slate-900">4</p>
              <p className="text-slate-500 text-xs mt-1">Exercises</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-light text-slate-900">9</p>
              <p className="text-slate-500 text-xs mt-1">Total sets</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-light text-slate-900">25</p>
              <p className="text-slate-500 text-xs mt-1">Calories</p>
            </div>
          </div>
        </motion.div>

        {/* Exercise Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-light text-slate-900">Exercise Breakdown</h2>

          {workoutExercises.map((exercise, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="text-slate-900 font-medium">{exercise.name}</h3>
                  <div className="flex items-center space-x-4 text-xs text-slate-500">
                    <span>{exercise.sets} sets</span>
                    <span>•</span>
                    <span>{exercise.reps}</span>
                    <span>•</span>
                    <span>{exercise.rest} rest</span>
                  </div>
                </div>
                <div className="px-3 py-1 bg-teal-50 rounded-full">
                  <span className="text-teal-600 text-xs font-medium">{exercise.difficulty}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-slate-600 text-sm font-light leading-relaxed">{exercise.tips}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            to="/app/exercise"
            className="flex items-center justify-center space-x-2 w-full bg-teal-600 hover:bg-teal-500 text-white py-4 rounded-2xl font-medium shadow-lg transition-all"
          >
            <Play className="w-5 h-5" />
            <span>Start Workout</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
