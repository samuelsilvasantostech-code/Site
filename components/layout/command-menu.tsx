"use client";

import { SearchIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { ui } from "@/content/data";

const loadDialog = () => import("./command-menu-dialog");
const CommandMenuDialog = dynamic(loadDialog, { ssr: false });

const subscribeNoop = () => () => {};

/** "⌘" no Mac, "Ctrl" nos demais. No servidor assume "Ctrl". */
function useModifierKey() {
  return useSyncExternalStore(
    subscribeNoop,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

/**
 * Menu de comandos (Ctrl+K / ⌘K): navegar pelas páginas, abrir um projeto,
 * copiar o e-mail, trocar o tema e abrir os perfis. Aqui só ficam o botão e o
 * atalho; o diálogo (cmdk + Dialog) é carregado na primeira abertura.
 */
export function CommandMenu({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const modifier = useModifierKey();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setLoaded(true);
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        onPointerEnter={() => void loadDialog()}
        onFocus={() => void loadDialog()}
        size={compact ? "icon" : "default"}
        className={
          compact
            ? "text-muted-foreground hover:text-foreground max-md:size-11"
            : "gap-2 px-2.5 text-muted-foreground hover:text-foreground max-md:h-11"
        }
        aria-label={compact ? `${ui.search} (${modifier} K)` : undefined}
        aria-keyshortcuts="Control+K Meta+K"
      >
        <SearchIcon aria-hidden="true" />
        {!compact && (
          <>
            {ui.search}
            <kbd className="hidden rounded-sm border border-line px-1.5 font-sans text-sm leading-5 font-medium sm:inline pointer-coarse:hidden">
              {modifier} K
            </kbd>
          </>
        )}
      </Button>

      {loaded && <CommandMenuDialog open={open} onOpenChange={setOpen} />}
    </>
  );
}
