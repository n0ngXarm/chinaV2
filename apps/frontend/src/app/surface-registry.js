import { lazy } from "react";

const CentralSurface = lazy(() => import("../surfaces/central-8101/index.js"));
const Group1Surface = lazy(() => import("../surfaces/group-1-8102/index.js"));
const Group2Surface = lazy(() => import("../surfaces/group-2-8103/index.js"));
const Group3Surface = lazy(() => import("../surfaces/group-3-8104/index.js"));
const Group4Surface = lazy(() => import("../surfaces/group-4-8105/index.js"));
const Group5Surface = lazy(() => import("../surfaces/group-5-8106/index.js"));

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
