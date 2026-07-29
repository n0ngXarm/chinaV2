import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./shared/styles/global.css";
import "./shared/features/group-portal/group-portal.css";
import SurfaceLoader from "./app/SurfaceLoader.jsx";
import { getBrowserAdaptiveThreePolicy } from "./shared/lib/adaptive-performance.js";

const ThreeBackdrop = React.lazy(() => import("./shared/components/three/ThreeBackdrop.jsx"));

function DeferredThreeBackdrop() {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const policy = getBrowserAdaptiveThreePolicy();
    if (!policy.allowDecorativeWebGL) return undefined;

    const mountBackdrop = () => setShouldMount(true);
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(mountBackdrop, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = window.setTimeout(mountBackdrop, 320);
    return () => window.clearTimeout(timerId);
  }, []);

  if (!shouldMount) {
    return <div className="three-container three-container-fallback" aria-hidden="true" />;
  }

  return (
    <React.Suspense fallback={<div className="three-container three-container-fallback" aria-hidden="true" />}>
      <ThreeBackdrop />
    </React.Suspense>
  );
}

// Remove data left by the retired account/progress system. Nothing recreates
// these values; theme and language now live only in the current page session.
try {
  ["huayun_client_id", "huayun_learner", "huayun_p", "huayun_theme", "huayun_language"]
    .forEach((key) => localStorage.removeItem(key));
  const cleanUrl = new URL(window.location.href);
  const retiredParams = ["learner", "level", "lesson"];
  if (retiredParams.some((parameter) => cleanUrl.searchParams.has(parameter))) {
    retiredParams.forEach((parameter) => cleanUrl.searchParams.delete(parameter));
    window.history.replaceState(window.history.state, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
  }
} catch {
  // Storage can be unavailable in privacy-focused browsers; the app still works.
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <DeferredThreeBackdrop />
    <React.Suspense fallback={<div className="app-loading" role="status">กำลังโหลด...</div>}>
      <SurfaceLoader />
    </React.Suspense>
  </React.StrictMode>,
);
