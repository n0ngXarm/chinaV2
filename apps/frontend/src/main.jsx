import React from "react";
import { createRoot } from "react-dom/client";
import "./shared/styles/global.css";
import "./shared/features/group-portal/group-portal.css";
import SurfaceLoader from "./app/SurfaceLoader.jsx";

const ThreeBackdrop = React.lazy(() => import("./shared/components/three/ThreeBackdrop.jsx"));

// Remove data left by the retired account/progress system. Nothing recreates
// these values; theme and language now live only in the current page session.
try {
  ["huayun_client_id", "huayun_learner", "huayun_p", "huayun_theme", "huayun_language"]
    .forEach((key) => localStorage.removeItem(key));
  const cleanUrl = new URL(window.location.href);
  if (cleanUrl.searchParams.has("learner")) {
    cleanUrl.searchParams.delete("learner");
    window.history.replaceState(window.history.state, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
  }
} catch {
  // Storage can be unavailable in privacy-focused browsers; the app still works.
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <React.Suspense fallback={<div className="three-container three-container-fallback" aria-hidden="true" />}>
      <ThreeBackdrop />
    </React.Suspense>
    <React.Suspense fallback={<div className="app-loading" role="status">กำลังโหลด...</div>}>
      <SurfaceLoader />
    </React.Suspense>
  </React.StrictMode>,
);
