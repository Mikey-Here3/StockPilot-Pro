import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface ShortcutConfig {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  action: () => void;
  description: string;
}

export function useKeyboardShortcuts(shortcuts: ShortcutConfig[]): void {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }

      for (const shortcut of shortcuts) {
        const ctrlMatch =
          shortcut.ctrlKey === undefined ||
          shortcut.ctrlKey === (event.ctrlKey || event.metaKey);
        const shiftMatch =
          shortcut.shiftKey === undefined ||
          shortcut.shiftKey === event.shiftKey;

        if (
          event.key.toLowerCase() === shortcut.key.toLowerCase() &&
          ctrlMatch &&
          shiftMatch
        ) {
          event.preventDefault();
          shortcut.action();
          return;
        }
      }
    },
    [shortcuts]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}

export function useDashboardShortcuts(): void {
  const router = useRouter();

  const shortcuts: ShortcutConfig[] = [
    {
      key: "d",
      shiftKey: true,
      action: () => router.push("/dashboard"),
      description: "Go to Dashboard",
    },
    {
      key: "p",
      shiftKey: true,
      action: () => router.push("/dashboard/products"),
      description: "Go to Products",
    },
    {
      key: "i",
      shiftKey: true,
      action: () => router.push("/dashboard/inventory"),
      description: "Go to Inventory",
    },
    {
      key: "s",
      shiftKey: true,
      action: () => router.push("/dashboard/sales"),
      description: "Go to Sales",
    },
    {
      key: "r",
      shiftKey: true,
      action: () => router.push("/dashboard/reports"),
      description: "Go to Reports",
    },
  ];

  useKeyboardShortcuts(shortcuts);
}