import { useState } from "react";
import { User, Target, Bell, Lock, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function Profile() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const profileSections = [
    {
      title: "Account",
      items: [
        { label: "Personal Info", icon: User, action: "navigate" },
        { label: "Goals & Preferences", icon: Target, action: "navigate" },
      ],
    },
    {
      title: "Settings",
      items: [
        { label: "Notifications", icon: Bell, action: "toggle", value: notificationsEnabled },
        { label: "Privacy & Data", icon: Lock, action: "navigate" },
        { label: "Accessibility", icon: HelpCircle, action: "navigate" },
      ],
    },
  ];

  const goals = [
    { label: "Daily sessions", current: 2, target: 3, unit: "sessions" },
    { label: "Weekly minutes", current: 120, target: 180, unit: "min" },
    { label: "Posture score", current: 85, target: 90, unit: "%" },
  ];

  return (
    <div className="space-y-6 p-6 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-light text-slate-900">Profile</h1>
      </motion.div>

      {/* User Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 shadow-lg"
      >
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-light text-white">Alex Johnson</h2>
            <p className="text-teal-100 text-sm">Member since Jan 2024</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-teal-400/30">
          <div className="text-center">
            <p className="text-2xl font-light text-white">47</p>
            <p className="text-teal-100 text-xs mt-1">Total workouts</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-light text-white">18</p>
            <p className="text-teal-100 text-xs mt-1">Day streak</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-light text-white">642</p>
            <p className="text-teal-100 text-xs mt-1">Total minutes</p>
          </div>
        </div>
      </motion.div>

      {/* Goals Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-light text-slate-900">Your Goals</h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-5">
          {goals.map((goal, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{goal.label}</span>
                <span className="text-sm font-medium text-slate-900">
                  {goal.current} / {goal.target} {goal.unit}
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-500 rounded-full transition-all"
                  style={{ width: `${(goal.current / goal.target) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Settings Sections */}
      {profileSections.map((section, sectionIndex) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 + sectionIndex * 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-light text-slate-900">{section.title}</h2>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
            {section.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  onClick={() => {
                    if (item.action === "toggle" && item.label === "Notifications") {
                      setNotificationsEnabled(!notificationsEnabled);
                    }
                  }}
                  className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-slate-600" />
                    </div>
                    <span className="text-slate-900 font-medium text-sm">{item.label}</span>
                  </div>

                  {item.action === "toggle" && item.label === "Notifications" ? (
                    <div
                      className={`relative w-11 h-6 rounded-full transition-colors ${
                        item.value ? "bg-teal-600" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          item.value ? "right-0.5" : "left-0.5"
                        }`}
                      />
                    </div>
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      ))}

      {/* Additional Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="space-y-3"
      >
        <button className="w-full bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-slate-600" />
              </div>
              <span className="text-slate-900 font-medium text-sm">Help & Support</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:bg-red-50 transition-colors">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <LogOut className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-red-600 font-medium text-sm">Log Out</span>
          </div>
        </button>
      </motion.div>

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-center space-y-2 pt-4"
      >
        <p className="text-slate-400 text-xs">DeskFit v1.0.0</p>
        <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
          <button className="hover:text-slate-700 transition-colors">Privacy Policy</button>
          <span>•</span>
          <button className="hover:text-slate-700 transition-colors">Terms of Service</button>
        </div>
      </motion.div>
    </div>
  );
}
