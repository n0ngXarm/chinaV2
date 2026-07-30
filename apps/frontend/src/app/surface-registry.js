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

const CentralSurface = lazySurface(
  () => import("../surfaces/central-8101/index.js"),
  loadCentralStyles,
);
const Group1Surface = lazySurface(
  () => import("../surfaces/group-1-8102/index.js"),
  loadGroupStyles,
);
const Group2Surface = lazySurface(
  () => import("../surfaces/group-2-8103/index.js"),
  loadGroupStyles,
);
const Group3Surface = lazySurface(
  () => import("../surfaces/group-3-8104/index.js"),
  loadGroup3Styles,
);
const Group4Surface = lazySurface(
  () => import("../surfaces/group-4-8105/index.js"),
  loadGroupStyles,
);
const Group5Surface = lazySurface(
  () => import("../surfaces/group-5-8106/index.js"),
  loadGroupStyles,
);

export const SURFACE_REGISTRY = Object.freeze({
  0: CentralSurface,
  1: Group1Surface,
  2: Group2Surface,
  3: Group3Surface,
  4: Group4Surface,
  5: Group5Surface,
});

export function resolveSurfaceComponent(rawGroupId) {
  const groupId = Number(rawGroupId || 0);
  const isGroupBuild = Number.isInteger(groupId) && groupId >= 1 && groupId <= 5;

  return isGroupBuild ? SURFACE_REGISTRY[groupId] : SURFACE_REGISTRY[0];
}
