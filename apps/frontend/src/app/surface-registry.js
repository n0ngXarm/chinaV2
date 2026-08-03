import { lazy } from "react";

function lazySurface(surfaceLoader, styleLoader) {
  return lazy(async () => {
    const [surface] = await Promise.all([surfaceLoader(), styleLoader()]);
    return surface;
  });
}

const loadCentralStyles = () => import("../shared/styles/global.css");
const loadGroupStyles = () => import("../shared/features/group-portal/group-portal.css");
const loadGroup3Styles = () => import("../surfaces/group-3-8104/group-3-story.css");

export function resolveSurfaceComponent(rawGroupId) {
  const groupId = Number(rawGroupId || 0);

  if (groupId === 1) {
    return lazySurface(() => import("../surfaces/group-1-8102/index.js"), loadGroupStyles);
  }
  if (groupId === 2) {
    return lazySurface(() => import("../surfaces/group-2-8103/index.js"), loadGroupStyles);
  }
  if (groupId === 3) {
    return lazySurface(() => import("../surfaces/group-3-8104/index.js"), loadGroup3Styles);
  }
  if (groupId === 4) {
    return lazySurface(() => import("../surfaces/group-4-8105/index.js"), loadGroupStyles);
  }
  if (groupId === 5) {
    return lazySurface(() => import("../surfaces/group-5-8106/index.js"), loadGroupStyles);
  }

  return lazySurface(() => import("../surfaces/central-8101/index.js"), loadCentralStyles);
}
