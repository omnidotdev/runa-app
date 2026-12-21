import { useHotkey } from "@omnidotdev/thornberry/use-hotkeys";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Hotkeys } from "@/lib/constants/hotkeys";
import { useTheme } from "@/providers/ThemeProvider";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () =>
    theme === "dark" ? setTheme("light") : setTheme("dark");

  // The landing demo board also listens for this key on the window, so let the
  // event reach it as before
  useHotkey(Hotkeys.ToggleTheme, toggleTheme, { stopPropagation: false });

  return (
    <Button onClick={toggleTheme} variant="ghost" aria-label="Toggle theme">
      <Moon className="hidden size-4 dark:block" />
      <Sun className="size-4 dark:hidden" />
    </Button>
  );
};

export default ThemeToggle;
