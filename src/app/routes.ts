import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { Analytics } from "./pages/Analytics";
import { FunnelAnalysis } from "./pages/FunnelAnalysis";
import { UserSegments } from "./pages/UserSegments";
import { AIRecommendations } from "./pages/AIRecommendations";
import { ClustersPatterns } from "./pages/ClustersPatterns";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Overview },
      { path: "analytics", Component: Analytics },
      { path: "funnel-analysis", Component: FunnelAnalysis },
      { path: "user-segments", Component: UserSegments },
      { path: "ai-recommendations", Component: AIRecommendations },
      { path: "clusters-patterns", Component: ClustersPatterns },
      { path: "settings", Component: Settings },
    ],
  },
]);
