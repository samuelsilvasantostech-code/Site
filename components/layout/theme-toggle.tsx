"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { ui } from "@/content/data";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const label = mounted
    ? resolvedTheme === "light"
      ? "Mudar para tema escuro"
      : "Mudar para tema claro"
    : ui.toggleTheme;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      className="max-md:size-11"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
    >
      {/* Os dois ícones são renderizados; o CSS mostra o certo antes da hidratação. */}
      <SunIcon className="hidden dark:block" aria-hidden="true" />
      <MoonIcon className="dark:hidden" aria-hidden="true" />
    </Button>
  );
}
