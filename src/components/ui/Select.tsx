"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

export type SelectOption = { value: string; label: string };

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  disabled?: boolean;
  invalid?: boolean;
  onBlur?: () => void;
  className?: string;
};

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <path d="M5 8l5 5 5-5" />
  </svg>
);

const CheckIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-primary">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  </svg>
);

export default function Select({ id, value, onChange, options, placeholder, disabled = false, invalid = false, onBlur, className = "" }: Props) {
  const reactId = useId();
  const listId = `${reactId}-list`;
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"down" | "up">("down");
  const [active, setActive] = useState(-1);
  const [listStyle, setListStyle] = useState<{ top?: number; bottom?: number; left: number; width: number; maxHeight: number }>({ top: 0, left: 0, width: 0, maxHeight: 280 });
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.findIndex((o) => o.value === value);
  const selectedLabel = selected >= 0 ? options[selected].label : "";

  const close = (focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  };

  const updatePosition = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const headerH = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 8;
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const spaceAbove = rect.top - headerH;
    const openUp = spaceBelow < 260 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(160, Math.min(288, openUp ? spaceAbove : spaceBelow));
    setPlacement(openUp ? "up" : "down");
    setListStyle(
      openUp
        ? { bottom: window.innerHeight - rect.top + 8, left: rect.left, width: rect.width, maxHeight }
        : { top: rect.bottom + 8, left: rect.left, width: rect.width, maxHeight },
    );
  };

  const openList = () => {
    if (disabled) return;
    updatePosition();
    setActive(selected >= 0 ? selected : 0);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus({ preventScroll: true });
    const onPointer = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      // Ignore clicks on the trigger/root or inside this list (portal-rendered).
      if (rootRef.current?.contains(t)) return;
      if (listRef.current?.contains(t)) return;
      if (t.closest(`[data-select-list="${CSS.escape(listId)}"]`)) return;
      if (t.closest('[role="listbox"]')) return;
      close(false);
    };
    const onReposition = () => updatePosition();
    // Use click (not pointerdown) so option pointerdown handlers run first and can select.
    document.addEventListener("click", onPointer);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      document.removeEventListener("click", onPointer);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) {
      document.getElementById(`${reactId}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [active, open, reactId]);

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    close();
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        close(false);
        break;
    }
  };

  const list = (
    <AnimatePresence>
      {open && (
        <motion.ul
          ref={listRef}
          id={listId}
          data-select-list={listId}
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={active >= 0 ? `${reactId}-opt-${active}` : undefined}
          onKeyDown={onListKey}
          initial={{ opacity: 0, y: placement === "down" ? -6 : 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: placement === "down" ? -4 : 4, scale: 0.98 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          style={{
            position: "fixed",
            top: listStyle.top,
            bottom: listStyle.bottom,
            left: listStyle.left,
            width: listStyle.width,
            maxHeight: listStyle.maxHeight,
            zIndex: 80,
          }}
          className="overflow-y-auto overscroll-contain rounded-2xl border border-white/70 bg-white/95 p-1.5 shadow-xl shadow-primary/15 ring-1 ring-primary/5 backdrop-blur-xl focus:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === active;
            return (
              <li
                key={option.value}
                id={`${reactId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(index)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  choose(index);
                }}
                className={`flex min-h-11 cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-3 text-sm transition-colors ${
                  isSelected ? "font-semibold text-primary-dark" : "text-foreground"
                } ${isActive ? "bg-primary/10" : ""}`}
              >
                <span className="min-w-0 truncate">{option.label}</span>
                {isSelected && <CheckIcon />}
              </li>
            );
          })}
        </motion.ul>
      )}
    </AnimatePresence>
  );

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onTriggerKey}
        onBlur={onBlur}
        className={`flex h-12 w-full min-w-0 items-center justify-between gap-3 rounded-2xl border bg-white/95 px-4 text-start text-base shadow-sm transition duration-200 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60 ${
          invalid ? "border-destructive/60" : open ? "border-primary ring-2 ring-primary/20" : "border-border"
        }`}
      >
        <span className={`min-w-0 truncate ${selectedLabel ? "text-foreground" : "text-muted-foreground"}`}>
          {selectedLabel || placeholder}
        </span>
        <ChevronIcon open={open} />
      </button>
      {typeof document !== "undefined" ? createPortal(list, document.body) : null}
    </div>
  );
}
