import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("caddiction-theme");

    if (saved) {
      return saved === "dark";
    }

    return true;
  });

  useEffect(() => {
    const theme = dark ? "dark" : "light";

    document.documentElement.dataset.theme = theme;
    localStorage.setItem("caddiction-theme", theme);
  }, [dark]);

  return (
    <button
      type="button"
      // onClick={() => setDark((value) => !value)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="
        relative
        flex h-9 w-9
        items-center justify-center
        overflow-hidden
        rounded-full
        border border-white/[0.10]
        bg-white/[0.045]
        text-white/55
        transition-all duration-300
        hover:bg-white/[0.09]
        hover:text-white
        dark-mode-control
      "
    >
      <span
        className={`
          transition-all duration-300
          flex items-center justify-center
          absolute
          inset-0
          ${
            dark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }
        `}
      >
        <Moon size={15} />
      </span>

      <span
        className={`
          transition-all duration-300
          flex items-center justify-center
          absolute
          inset-0
          ${
            dark
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }
        `}
      >
        <Sun size={16} />
      </span>
    </button>
  );
}