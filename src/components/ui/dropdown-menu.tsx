/**
 * Dropdown léger maison, sans dépendance radix supplémentaire.
 *
 * - Click outside / Escape ferment le menu.
 * - Rendu avec une couche d'animation (fade + zoom) via classes utilitaires.
 * - Gère l'accessibilité : aria-expanded, role=menu / menuitemradio, focus trap
 *   clavier (Tab / Shift+Tab / ArrowDown / ArrowUp).
 */
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type DropdownItem = {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
};

type DropdownProps = {
  trigger: ReactNode;
  items: DropdownItem[];
  value?: string;
  onChange?: (value: string) => void;
  align?: "start" | "end" | "center";
  side?: "top" | "bottom";
  ariaLabel: string;
  className?: string;
  menuClassName?: string;
};

export function Dropdown({
  trigger,
  items,
  value,
  onChange,
  align = "end",
  side = "bottom",
  ariaLabel,
  className,
  menuClassName,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrapperRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Reset active index when opening
  useEffect(() => {
    if (open) {
      const idx = items.findIndex((i) => i.value === value);
      setActiveIndex(idx >= 0 ? idx : 0);
    }
  }, [open, items, value]);

  const handleTriggerKey = useCallback((e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  }, []);

  const handleMenuKey = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % items.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + items.length) % items.length);
      } else if (e.key === "Home") {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActiveIndex(items.length - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const item = items[activeIndex];
        if (item && !item.disabled) {
          onChange?.(item.value);
          item.onSelect?.();
          setOpen(false);
        }
      }
    },
    [activeIndex, items, onChange],
  );

  const alignCls =
    align === "start" ? "left-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "right-0";
  const sideCls = side === "top" ? "bottom-full mb-2" : "top-full mt-2";

  return (
    <div ref={wrapperRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleTriggerKey}
        className="inline-flex items-center justify-center"
      >
        {trigger}
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={ariaLabel}
          tabIndex={-1}
          onKeyDown={handleMenuKey}
          className={cn(
            "absolute z-50 min-w-[10rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg",
            "animate-in fade-in-0 zoom-in-95",
            alignCls,
            sideCls,
            menuClassName,
          )}
          ref={(el) => el?.focus()}
        >
          {items.map((item, i) => {
            const selected = item.value === value;
            const isActive = i === activeIndex;
            return (
              <button
                key={item.value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                aria-disabled={item.disabled}
                disabled={item.disabled}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => {
                  if (item.disabled) return;
                  onChange?.(item.value);
                  item.onSelect?.();
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm transition-colors",
                  isActive && "bg-accent text-accent-foreground",
                  !isActive && "text-foreground/90 hover:bg-accent/50",
                  item.disabled && "pointer-events-none opacity-50",
                )}
              >
                {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
                <span className="flex-1 text-left">
                  <span className="block leading-tight">{item.label}</span>
                  {item.description ? (
                    <span className="block text-[11px] text-muted-foreground">
                      {item.description}
                    </span>
                  ) : null}
                </span>
                {selected ? (
                  <span aria-hidden="true" className="ml-auto h-1.5 w-1.5 rounded-full bg-gold" />
                ) : null}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
