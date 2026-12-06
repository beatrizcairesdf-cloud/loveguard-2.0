import { Accessibility, Moon, Sun } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getSelectedText, SelectionReader } from "./selection-reader";

type Theme = "light" | "dark";
const textSizes = [
  { value: "default", label: "Padrão" },
  { value: "large", label: "Grande (112%)" },
  { value: "extra-large", label: "Muito grande (125%)" },
] as const;
type TextSize = (typeof textSizes)[number]["value"];
const themeKey = "loveguard-theme";
const textSizeKey = "loveguard-text-size";
const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
  textSize: TextSize;
  changeTextSize: (size: TextSize) => void;
} | null>(null);

function applyTextSize(size: TextSize) {
  document.documentElement.setAttribute("data-text-size", size);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [textSize, setTextSize] = useState<TextSize>("default");

  useEffect(() => {
    try {
      if (localStorage.getItem(themeKey) === "dark") {
        document.documentElement.classList.add("dark");
        setTheme("dark");
      }
      const savedSize = textSizes.find(({ value }) => value === localStorage.getItem(textSizeKey));
      if (savedSize) {
        applyTextSize(savedSize.value);
        setTextSize(savedSize.value);
      }
    } catch {
      // O seletor continua funcionando quando o navegador bloqueia o armazenamento.
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setTheme(nextTheme);
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // O tema escolhido ainda vale até a página ser recarregada.
    }
  }

  function changeTextSize(size: TextSize) {
    applyTextSize(size);
    setTextSize(size);
    try {
      localStorage.setItem(textSizeKey, size);
    } catch {
      // O tamanho continua disponível nesta página.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, textSize, changeTextSize }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  const controls = useContext(ThemeContext);
  if (!controls) return null;

  const dark = controls.theme === "dark";
  const Icon = dark ? Sun : Moon;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="theme-toggle"
      aria-label="Modo escuro"
      aria-pressed={dark}
      title={dark ? "Ativar modo claro" : "Ativar modo escuro"}
      onClick={controls.toggleTheme}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}

export function AccessibilitySettings() {
  const controls = useContext(ThemeContext);
  const fieldName = useId();
  const selectionBeforeFocus = useRef("");
  const [selectedText, setSelectedText] = useState("");
  if (!controls) return null;

  return (
    <Dialog
      onOpenChange={(open) => {
        setSelectedText(open ? selectionBeforeFocus.current || getSelectedText() : "");
        selectionBeforeFocus.current = "";
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="accessibility-toggle"
          aria-label="Acessibilidade"
          onPointerDown={() => {
            selectionBeforeFocus.current = getSelectedText();
          }}
          onPointerCancel={() => {
            selectionBeforeFocus.current = "";
          }}
        >
          <Accessibility aria-hidden="true" />
          <span>Acessibilidade</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="accessibility-dialog">
        <DialogTitle>Acessibilidade</DialogTitle>
        <DialogDescription>
          Ajuste o tamanho do texto ou ouça um trecho selecionado.
        </DialogDescription>
        <fieldset className="accessibility-sizes">
          <legend>Tamanho do texto</legend>
          {textSizes.map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name={fieldName}
                checked={controls.textSize === value}
                onChange={() => controls.changeTextSize(value)}
              />
              {label}
            </label>
          ))}
        </fieldset>
        <SelectionReader text={selectedText} />
      </DialogContent>
    </Dialog>
  );
}
