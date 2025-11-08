"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui";

export default function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <Button
        
        size="icon"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="rounded-full  focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <Sun className="absolute h-10 w-10 rotate-0 scale-100 dark:rotate-90 dark:scale-0" />

        <Moon className="absolute h-10 w-10 rotate-100 scale-0 dark:rotate-0 dark:scale-100" />
      </Button>
    </>
  );
}
