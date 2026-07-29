const DIRECT_SURFACE_PORTS = Object.freeze({
  central: "8101",
  group1: "8102",
  group2: "8103",
  group3: "8104",
  group4: "8105",
  group5: "8106",
});

const GATEWAY_SURFACE_PATTERN = /^\/(central|group[1-5])(?:\/|$)/i;

function currentLocation() {
  if (typeof window === "undefined") {
    return {
      hash: "",
      hostname: "localhost",
      pathname: "/",
      port: "",
      protocol: "http:",
      search: "",
    };
  }
  return window.location;
}

function normalizePath(path = "/") {
  const value = String(path || "/");
  return `/${value.replace(/^\/+/, "")}`;
}

function surfaceKey(groupId) {
  if (groupId === "central" || Number(groupId) === 0) return "central";
  const numericGroupId = Number(groupId);
  if (!Number.isInteger(numericGroupId) || numericGroupId < 1 || numericGroupId > 5) {
    throw new RangeError(`Unknown HuaYun surface: ${groupId}`);
  }
  return `group${numericGroupId}`;
}

function isDirectSurface(location) {
  return Object.values(DIRECT_SURFACE_PORTS).includes(String(location.port || ""));
}

function gatewaySurface(location) {
  if (isDirectSurface(location)) return null;
  return location.pathname?.match(GATEWAY_SURFACE_PATTERN)?.[1]?.toLowerCase() || null;
}

function withTheme(path, theme) {
  if (theme !== "light" && theme !== "dark") return path;
  const url = new URL(path, "http://huayun.local");
  url.searchParams.set("theme", theme);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function surfacePath(groupId, path = "/", location = currentLocation()) {
  const target = surfaceKey(groupId);
  const normalizedPath = normalizePath(path);
  return gatewaySurface(location) ? `/${target}${normalizedPath}` : normalizedPath;
}

export function surfaceAssetPath(groupId, assetPath, location = currentLocation()) {
  const normalizedAssetPath = normalizePath(assetPath);
  if (!normalizedAssetPath.startsWith("/assets/") && !normalizedAssetPath.startsWith("/covers/")) {
    throw new TypeError(`Surface asset must start with /assets/ or /covers/: ${assetPath}`);
  }
  return surfacePath(groupId, normalizedAssetPath, location);
}

export function surfaceHref(
  targetGroupId,
  path = "/",
  {
    location = currentLocation(),
    sourceGroupId = null,
    theme = null,
  } = {},
) {
  const target = surfaceKey(targetGroupId);
  const source = sourceGroupId === null ? null : surfaceKey(sourceGroupId);
  const normalizedPath = normalizePath(path);

  if (gatewaySurface(location)) {
    return withTheme(`/${target}${normalizedPath}`, theme);
  }

  if (!isDirectSurface(location) || target === source) {
    const localPath = target === source || isDirectSurface(location)
      ? normalizedPath
      : `/${target}${normalizedPath}`;
    return withTheme(localPath, theme);
  }

  const targetUrl = new URL(`${location.protocol || "http:"}//${location.hostname || "localhost"}`);
  targetUrl.port = DIRECT_SURFACE_PORTS[target];
  targetUrl.pathname = normalizedPath;
  if (theme === "light" || theme === "dark") targetUrl.searchParams.set("theme", theme);
  return targetUrl.href;
}

export function canonicalSurfaceLocation(
  groupId,
  path,
  {
    hash = "",
    location = currentLocation(),
    scene = null,
    theme = null,
  } = {},
) {
  const url = new URL(surfacePath(groupId, path, location), "http://huayun.local");
  if (theme === "light" || theme === "dark") url.searchParams.set("theme", theme);
  if (scene !== null && Number.isInteger(Number(scene))) url.searchParams.set("scene", String(scene));
  url.hash = hash;
  return `${url.pathname}${url.search}${url.hash}`;
}

export function removeLegacyLearningParams(location = currentLocation()) {
  const url = new URL(
    `${location.pathname || "/"}${location.search || ""}${location.hash || ""}`,
    "http://huayun.local",
  );
  url.searchParams.delete("learner");
  url.searchParams.delete("level");
  url.searchParams.delete("lesson");
  return `${url.pathname}${url.search}${url.hash}`;
}
