import { createBrowserRouter } from "react-router";
import { Splash } from "@/app/screens/Splash";
import { Dashboard } from "@/app/screens/Dashboard";
import { ExerciseFlow } from "@/app/screens/ExerciseFlow";
import { WorkoutDetail } from "@/app/screens/WorkoutDetail";
import { Analytics } from "@/app/screens/Analytics";
import { Recommendations } from "@/app/screens/Recommendations";
import { Profile } from "@/app/screens/Profile";
import { Layout } from "@/app/components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "exercise", Component: ExerciseFlow },
      { path: "workout/:id", Component: WorkoutDetail },
      { path: "analytics", Component: Analytics },
      { path: "recommendations", Component: Recommendations },
      { path: "profile", Component: Profile },
    ],
  },
]);
