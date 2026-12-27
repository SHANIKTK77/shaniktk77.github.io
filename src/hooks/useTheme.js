import { useCallback, useState } from "react";

const STORAGE_KEY = "theme";

function storedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

// Dark unless the visitor has picked light. public/index.html applies the same choice before
// first paint so there's no flash.
export default function useTheme() {
  const [theme, setTheme] = useState(storedTheme);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Private mode or blocked storage: the switch still works for this visit
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
