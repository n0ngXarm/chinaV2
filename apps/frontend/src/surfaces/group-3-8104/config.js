import { surfaceAssetPath } from "../../shared/lib/surface-url.js";

export const surfaceConfig = Object.freeze({
  key: "group-3-8104",
  groupId: 3,
  port: 8104,
});

export const GROUP3_PLAYBACK_CONFIG = Object.freeze({
  audioTimeoutMs: 14000,
  challengeDelayMs: 420,
  defaultSpeed: 1,
  lineGapMs: 480,
  silentLineMs: 1350,
  speedOptions: Object.freeze([0.85, 1, 1.15]),
});

export function group3AssetPath(path) {
  return surfaceAssetPath(surfaceConfig.groupId, path);
}
