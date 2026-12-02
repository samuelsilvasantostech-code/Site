"use client";

import {
  CopyIcon,
  FileTextIcon,
  FileIcon,
  SendIcon,
  MessageCircleIcon,
  MoonIcon,
  SquareArrowOutUpRightIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { finalCta, links, nav, primaryCta, projects, ui } from "@/content/data";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/format";

import { InstagramIcon, LinkedinIcon } from "./brand-icons";
import { copyEmail } from "./copy-email-button";

/** Conteúdo do menu de comandos: carregado sob demanda (cmdk + Dialog). */
export default function CommandMenuDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const run = useCallback(
    (action: () => void) => {
      onOpenChange(false);
      action();
    },
    [onOpenChange],
  );

  const openExternal = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={ui.commandTitle}
      description={ui.commandDescription}
      showCloseButton={false}
    >
      <CommandInput placeholder={ui.commandPlaceholder} />
      <CommandList>
        <CommandEmpty>{ui.commandEmpty}</CommandEmpty>

        <CommandGroup heading={ui.commandGroups.pages}>
          {[
            { href: "/", label: "Início" },
            ...nav,
            { href: "/privacidade", label: "Aviso de Privacidade" },
          ].map((item) => (
            <CommandItem key={item.href} onSelect={() => run(() => router.push(item.href))}>
              <FileIcon aria-hidden="true" />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading={ui.commandGroups.projects}>
          {projects.items.map((item) => (
            <CommandItem
              key={item.slug}
              value={`${item.title} ${item.summary}`}
              onSelect={() => run(() => router.push(`/projetos/${item.slug}`))}
            >
              <FileTextIcon aria-hidden="true" />
              {item.title}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading={ui.commandGroups.actions}>
          <CommandItem onSelect={() => run(() => router.push(primaryCta.href))}>
            <SendIcon aria-hidden="true" />
            {primaryCta.label}
          </CommandItem>
          <CommandItem onSelect={() => run(() => void copyEmail())}>
            <CopyIcon aria-hidden="true" />
            {ui.copyEmail}
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/curriculo"))}>
            <FileTextIcon aria-hidden="true" />
            {ui.resume}
          </CommandItem>
          {links.whatsapp && (
            <CommandItem
              onSelect={() =>
                run(() => {
                  track("whatsapp_click", { source: "command-menu" });
                  openExternal(whatsappUrl(links.whatsapp, finalCta.whatsappMessage));
                })
              }
            >
              <MessageCircleIcon aria-hidden="true" />
              {ui.whatsapp}
            </CommandItem>
          )}
          <CommandItem
            onSelect={() => run(() => setTheme(resolvedTheme === "light" ? "dark" : "light"))}
          >
            <MoonIcon aria-hidden="true" />
            {ui.toggleTheme}
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading={ui.commandGroups.links}>
          <CommandItem onSelect={() => run(() => openExternal(links.linkedin))}>
            <LinkedinIcon />
            LinkedIn
            <SquareArrowOutUpRightIcon className="ml-auto" aria-hidden="true" />
          </CommandItem>
          <CommandItem onSelect={() => run(() => openExternal(links.instagram))}>
            <InstagramIcon />
            Instagram
            <SquareArrowOutUpRightIcon className="ml-auto" aria-hidden="true" />
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
