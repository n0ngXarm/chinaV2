import { SUBUNIT_IDS, UNITS } from "../../shared/data/constants.js";

export function parseRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return { view: "home", unitId: null, subUnitId: null, scrollToUnits: false };
  }

  if (path === "/units") {
    return { view: "home", unitId: null, subUnitId: null, scrollToUnits: true };
  }

  const unitMatch = path.match(/^\/units\/(\d+)(?:\/(\d+\.\d+))?$/);
  if (unitMatch) {
    const unitId = Number(unitMatch[1]);
    const subUnitId = unitMatch[2] ?? null;
    const subUnits = SUBUNIT_IDS[unitId] ?? [];
    const unitExists = UNITS.some((unit) => unit.id === unitId);
    const subUnitExists = !subUnitId || subUnits.includes(subUnitId);

    if (unitExists && subUnitExists) {
      return { view: "unit", unitId, subUnitId, scrollToUnits: false };
    }
  }

  const simpleRoutes = new Set([
    "about",
    "review",
    "final",
    "practice",
    "dictionary",
    "settings",
    "report",
    "games",
  ]);
  const simpleView = path.slice(1);

  if (simpleRoutes.has(simpleView)) {
    return { view: simpleView, unitId: null, subUnitId: null, scrollToUnits: false };
  }

  return { view: "home", unitId: null, subUnitId: null, scrollToUnits: false };
}

