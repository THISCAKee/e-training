"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Building2, Check, ChevronDown } from "lucide-react";
import { isFacultyOrCollege } from "@/lib/faculties";

interface FacultyComboboxProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  grouped: boolean;
}

export default function FacultyCombobox({
  id,
  value,
  onChange,
  options,
  grouped,
}: FacultyComboboxProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLLIElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const groups = grouped
    ? [
        { label: "คณะ / วิทยาลัย", items: options.filter(isFacultyOrCollege) },
        { label: "หน่วยงาน", items: options.filter((option) => !isFacultyOrCollege(option)) },
      ]
    : [{ label: undefined, items: options }];
  const orderedOptions = groups.flatMap(({ items }) => items);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setActiveIndex(null);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const open = () => setActiveIndex(Math.max(0, orderedOptions.indexOf(value)));
  const choose = (option: string) => {
    onChange(option);
    setActiveIndex(null);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-required="true"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen && orderedOptions[activeIndex] !== undefined
            ? `${listId}-${activeIndex}`
            : undefined
        }
        className="flex h-12 w-full items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 text-left text-sm text-gray-900 hover:border-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20"
        onClick={() => (isOpen ? setActiveIndex(null) : open())}
        onBlur={(event) => {
          if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
            setActiveIndex(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            setActiveIndex(null);
          }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!isOpen) return open();
            const step = event.key === "ArrowDown" ? 1 : -1;
            setActiveIndex(Math.max(0, Math.min(orderedOptions.length - 1, activeIndex + step)));
          }
          if ((event.key === "Enter" || event.key === " ") && isOpen) {
            event.preventDefault();
            const option = orderedOptions[activeIndex];
            if (option !== undefined) choose(option);
          }
        }}
      >
        <Building2 aria-hidden className="size-5 shrink-0 text-gray-400" />
        <span className={`flex-1 truncate ${value ? "" : "text-gray-500"}`}>
          {value || "กรุณาเลือกจากรายการ"}
        </span>
        <ChevronDown aria-hidden className={`size-5 shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        id={listId}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-20 mt-2 max-h-64 overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
      >
        {groups.map(({ label, items }) => (
          <ul key={label ?? id} role={label ? "group" : "presentation"} aria-label={label}>
            {label && <li role="presentation" aria-hidden className="px-3 pb-1 pt-2 text-xs font-semibold text-gray-500">{label}</li>}
            {items.map((option) => {
              const index = orderedOptions.indexOf(option);
              const isActive = activeIndex === index;
              return (
                <li
                  key={option}
                  id={`${listId}-${index}`}
                  ref={isActive ? activeRef : undefined}
                  role="option"
                  tabIndex={-1}
                  aria-selected={option === value}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-blue-50 hover:text-blue-700 ${isActive ? "bg-blue-50 text-blue-700" : "text-gray-700"}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(option)}
                >
                  {option}
                  {option === value && <Check aria-hidden className="size-4 shrink-0 text-blue-600" />}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
