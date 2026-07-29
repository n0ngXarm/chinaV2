import { surfaceAssetPath } from "../../shared/lib/surface-url.js";

export const surfaceConfig = Object.freeze({
  key: "group-3-8104",
  groupId: 3,
  port: 8104,
});

export function group3AssetPath(path) {
  return surfaceAssetPath(surfaceConfig.groupId, path);
}
