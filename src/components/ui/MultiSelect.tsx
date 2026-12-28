"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { normalizeText } from "@/lib/subjects";

export type MultiSelectOption = { value: string; label: string };

type Props = {
  id?: string;
  value: string[];
  onChange: (values: string[]) => void;
  options: MultiSelectOption[];
  placeholder: string;
  searchPlaceholder?: string;
  clearLabel?: string;
  noResultsLabel?: string;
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
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-white">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  </svg>
);

const SearchIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-4 w-4 shrink-0 text-muted-foreground">
    <circle cx="9" cy="9" r="5.5" />
    <path d="M13.2 13.2L17 17" />
  </svg>
);

export default function MultiSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  searchPlaceholder,
  clearLabel = "Clear",
  noResultsLabel = "No matches",
  disabled = false,
  invalid = false,
  onBlur,
  className = "",
}: Props) {
  const reactId = useId();
  const listId = `${reactId}-list`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<"down" | "up">("down");
  const [listStyle, setListStyle] = useState<{ top?: number; bottom?: number; left: number; width: number; maxHeight: number }>({
    top: 0,
    left: 0,
    width: 0,
    maxHeight: 272,
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return q ? options.filter((o) => normalizeText(o.label).includes(q)) : options;
  }, [options, query]);

  const selectedSet = useMemo(() => new Set(value), [value]);
  const selectedLabels = useMemo(
    () => value.map((v) => options.find((o) => o.value === v)?.label ?? v),
    [value, options],
  );

  const close = (focusTrigger = true) => {
    setOpen(false);
    setQuery("");
    if (focusTrigger) triggerRef.current?.focus();
  };

  const updatePosition = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const headerH = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 8;
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const spaceAbove = rect.top - headerH;
    const openUp = spaceBelow < 320 && spaceAbove > spaceBelow;
    const searchRowHeight = 56;
    const maxHeight = Math.max(200, Math.min(360, (openUp ? spaceAbove : spaceBelow) - searchRowHeight));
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
    setActive(0);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus({ preventScroll: true });
    const onPointer = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (rootRef.current?.contains(t)) return;
      if (listRef.current?.contains(t)) return;
      if (t.closest(`[data-select-list="${CSS.escape(listId)}"]`)) return;
      close(false);
    };
    const onReposition = () => updatePosition();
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

  const toggle = (optionValue: string) => {
    onChange(selectedSet.has(optionValue) ? value.filter((v) => v !== optionValue) : [...value, optionValue]);
    close(false);
  };

  const onSearchKey = (e: KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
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
        setActive(Math.max(0, filtered.length - 1));
        break;
      case "Enter":
      case " ":
        if (e.key === " " && query) return;
        e.preventDefault();
        if (filtered[active]) toggle(filtered[active].value);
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

  const panel = (
    <AnimatePresence>
      {open && (
        <motion.div
          data-select-list={listId}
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
            zIndex: 80,
          }}
          className="flex flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-xl shadow-primary/15 ring-1 ring-primary/5 backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2">
            <SearchIcon />
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={filtered[active] ? `${reactId}-opt-${active}` : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKey}
              placeholder={searchPlaceholder ?? placeholder}
              className="h-8 min-w-0 flex-1 bg-transparent px-2 text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
            {value.length > 0 && (
              <button
                type="button"
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => onChange([])}
                className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10"
              >
                {clearLabel}
              </button>
            )}
            <button
              type="button"
              aria-label="Close"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => close()}
              className="shrink-0 rounded-lg px-2 py-1 text-lg leading-none text-muted-foreground hover:bg-muted"
            >
              ×
            </button>
          </div>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            style={{ maxHeight: listStyle.maxHeight }}
            className="min-h-0 overflow-y-auto overscroll-contain p-1.5"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-sm text-muted-foreground">
                {noResultsLabel}
              </li>
            ) : (
              filtered.map((option, index) => {
                const isSelected = selectedSet.has(option.value);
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
                      toggle(option.value);
                    }}
                    className={`flex min-h-11 cursor-pointer select-none items-center gap-3 rounded-xl px-3 text-sm transition-colors ${
                      isSelected ? "font-semibold text-primary-dark" : "text-foreground"
                    } ${isActive ? "bg-primary/10" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        isSelected ? "border-primary bg-primary" : "border-border bg-white"
                      }`}
                    >
                      {isSelected && <CheckIcon />}
                    </span>
                    <span className="min-w-0 truncate">{option.label}</span>
                  </li>
                );
              })
            )}
          </ul>
        </motion.div>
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
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            openList();
          }
        }}
        onBlur={onBlur}
        className={`flex min-h-12 w-full min-w-0 flex-wrap items-center justify-between gap-2 rounded-2xl border bg-white/95 px-4 py-2 text-start text-base shadow-sm transition duration-200 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60 ${
          invalid ? "border-destructive/60" : open ? "border-primary ring-2 ring-primary/20" : "border-border"
        }`}
      >
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          {selectedLabels.length === 0 ? (
            <span className="text-muted-foreground">{placeholder}</span>
          ) : selectedLabels.length <= 3 ? (
            selectedLabels.map((label, i) => (
              <span
                key={value[i]}
                className="inline-flex max-w-full items-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-dark"
              >
                <span className="truncate">{label}</span>
              </span>
            ))
          ) : (
            <>
              {selectedLabels.slice(0, 2).map((label, i) => (
                <span
                  key={value[i]}
                  className="inline-flex max-w-full items-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-dark"
                >
                  <span className="truncate">{label}</span>
                </span>
              ))}
              <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-dark">
                +{selectedLabels.length - 2}
              </span>
            </>
          )}
        </span>
        <ChevronIcon open={open} />
      </button>
      {typeof document !== "undefined" ? createPortal(panel, document.body) : null}
    </div>
  );
}
