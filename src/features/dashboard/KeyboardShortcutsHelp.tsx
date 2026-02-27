"use client";

import { useState } from "react";
import { Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const SHORTCUTS = [
  { keys: ["Shift", "D"], description: "Go to Dashboard" },
  { keys: ["Shift", "P"], description: "Go to Products" },
  { keys: ["Shift", "I"], description: "Go to Inventory" },
  { keys: ["Shift", "S"], description: "Go to Sales" },
  { keys: ["Shift", "R"], description: "Go to Reports" },
];

export function KeyboardShortcutsHelp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="text-surface-400 hover:text-white"
        title="Keyboard shortcuts"
      >
        <Keyboard className="h-5 w-5" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-surface-900 border-white/[0.08] text-white sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Keyboard Shortcuts</DialogTitle>
          </DialogHeader>

          <div className="mt-4 space-y-2">
            {SHORTCUTS.map((shortcut) => (
              <div
                key={shortcut.description}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 
                           bg-white/[0.02] border border-white/[0.04]"
              >
                <span className="text-sm text-surface-300">
                  {shortcut.description}
                </span>
                <div className="flex items-center gap-1">
                  {shortcut.keys.map((key) => (
                    <kbd
                      key={key}
                      className="inline-flex h-6 min-w-[24px] items-center justify-center rounded 
                                 bg-white/[0.06] border border-white/[0.1] px-1.5 text-xs 
                                 font-medium text-surface-300"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}