import { useCallback, useSyncExternalStore } from "react";

function themeController() {
  return window.__HUAYUN_THEME__;
}

function subscribe(onStoreChange) {
  return themeController()?.subscribe(onStoreChange) ?? (() => {});
}

function getThemeSnapshot() {
  return themeController()?.get() ?? "light";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "light");
  const setTheme = useCallback((nextTheme) => themeController()?.set(nextTheme), []);
  const toggleTheme = useCallback(() => themeController()?.toggle(), []);

  return { setTheme, theme, toggleTheme };
}

export default useTheme;
