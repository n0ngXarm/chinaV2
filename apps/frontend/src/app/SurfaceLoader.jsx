import { resolveSurfaceComponent } from "./surface-registry.js";

const ActiveSurface = resolveSurfaceComponent(import.meta.env.VITE_GROUP_ID);

export function SurfaceLoader() {
  return <ActiveSurface />;
}

export default SurfaceLoader;
