import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Play, Pause, SkipForward, X } from "lucide-react";
import { motion } from "motion/react";

const exercises = [
  {
    id: 1,
    name: "Neck Stretch",
    instruction: "Gently tilt your head to the right, bringing your ear toward your shoulder. Hold for 30 seconds, then switch sides.",
    duration: 60,
    reps: 2,
    restTime: 10,
  },
  {
    id: 2,
    name: "Shoulder Rolls",
    instruction: "Roll your shoulders backward in a circular motion. Focus on smooth, controlled movements.",
    duration: 45,
    reps: 3,
    restTime: 10,
  },
  {
    id: 3,
    name: "Overhead Stretch",
    instruction: "Stand up and stretch arms overhead. Reach up and slightly back, feeling the stretch in your chest.",
    duration: 60,
    reps: 2,
    restTime: 10,
  },
  {
    id: 4,
    name: "Wrist Circles",
    instruction: "Rotate your wrists in gentle circles, both directions. Keep movements smooth and pain-free.",
    duration: 45,
    reps: 2,
    restTime: 10,
  },
  {
    id: 5,
    name: "Seated Spinal Twist",
    instruction: "Sit up straight and gently twist your upper body to the right. Hold for 20 seconds, then switch.",
    duration: 60,
    reps: 2,
    restTime: 10,
  },
  {
    id: 6,
    name: "Standing Quad Stretch",
    instruction: "Stand on one leg and bring your heel toward your glutes. Hold for 30 seconds per leg.",
    duration: 60,
    reps: 2,
    restTime: 0,
  },
];

export function ExerciseFlow() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(exercises[0].duration);
  const [isPaused, setIsPaused] = useState(false);
  const [currentRep, setCurrentRep] = useState(1);
  const [isResting, setIsResting] = useState(false);

  const currentExercise = exercises[currentIndex];
  const progress = ((currentIndex + 1) / exercises.length) * 100;

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (isResting) {
            setIsResting(false);
            return currentExercise.duration;
          } else if (currentRep < currentExercise.reps) {
            setCurrentRep((r) => r + 1);
            setIsResting(true);
            return currentExercise.restTime;
          } else {
            handleNext();
            return exercises[currentIndex + 1]?.duration || 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, currentRep, isResting]);

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setCurrentRep(1);
      setIsResting(false);
      setTimeRemaining(exercises[currentIndex + 1].duration);
    } else {
      navigate("/app");
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  const handleClose = () => {
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-slate-400 text-sm">
            Exercise {currentIndex + 1} of {exercises.length}
          </p>
          <div className="flex items-center space-x-2 mt-1">
            <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-teal-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="text-slate-400 text-xs">{Math.round(progress)}%</span>
          </div>
        </div>
        <button
          onClick={handleClose}
          className="ml-4 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Exercise Name */}
      <motion.div
        key={currentExercise.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-2"
      >
        <h1 className="text-3xl font-light">{currentExercise.name}</h1>
        {isResting ? (
          <p className="text-teal-400 text-sm">Rest</p>
        ) : (
          <p className="text-slate-400 text-sm">
            Set {currentRep} of {currentExercise.reps}
          </p>
        )}
      </motion.div>

      {/* Timer Circle */}
      <div className="flex justify-center">
        <div className="relative w-64 h-64">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgb(30 41 59)"
              strokeWidth="1.5"
            />
            {/* Progress circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={isResting ? "rgb(251 191 36)" : "rgb(20 184 166)"}
              strokeWidth="1.5"
              strokeDasharray={`${(timeRemaining / (isResting ? currentExercise.restTime : currentExercise.duration)) * 283} 283`}
              strokeLinecap="round"
              initial={{ strokeDasharray: "0 283" }}
              animate={{
                strokeDasharray: `${(timeRemaining / (isResting ? currentExercise.restTime : currentExercise.duration)) * 283} 283`,
              }}
              transition={{ duration: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={timeRemaining}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl font-light"
            >
              {timeRemaining}
            </motion.span>
            <span className="text-slate-400 text-sm mt-1">seconds</span>
          </div>
        </div>
      </div>

      {/* Live Form Indicator */}
      <div className="bg-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Form Check</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            <span className="text-teal-400 text-xs">Good</span>
          </div>
        </div>
        <p className="text-slate-300 text-sm font-light leading-relaxed">
          {currentExercise.instruction}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-6">
        <button
          onClick={handleSkip}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <SkipForward className="w-5 h-5" />
        </button>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="w-16 h-16 flex items-center justify-center rounded-full bg-teal-600 hover:bg-teal-500 transition-colors shadow-lg"
        >
          {isPaused ? <Play className="w-6 h-6 ml-1" /> : <Pause className="w-6 h-6" />}
        </button>
        <button
          onClick={handleNext}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <span className="text-sm">Next</span>
        </button>
      </div>

      {/* Stats Footer */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-2xl font-light">{currentIndex + 1}</p>
          <p className="text-slate-400 text-xs mt-1">Exercise</p>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-2xl font-light">{currentRep}/{currentExercise.reps}</p>
          <p className="text-slate-400 text-xs mt-1">Sets</p>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-2xl font-light">42</p>
          <p className="text-slate-400 text-xs mt-1">Calories</p>
        </div>
      </div>
    </div>
  );
}
