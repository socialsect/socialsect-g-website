"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface NavDropdownItem {
  href: string;
  label: string;
}

interface NavDropdownProps {
  label: string;
  items: NavDropdownItem[];
  viewAll?: { href: string; label: string };
  columns?: 1 | 2;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function NavDropdown({
  label,
  items,
  viewAll,
  columns = 1,
  mobileOpen,
  onMobileClose,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  useEffect(() => {
    if (!mobileOpen) setMobileExpanded(false);
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop dropdown */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          type="button"
          className="link-underline flex items-center gap-1 text-body-sm font-medium text-charcoal"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((prev) => !prev)}
        >
          {label}
          <svg
            className={cn("w-3.5 h-3.5 transition-transform duration-200", open && "rotate-180")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div
          className={cn(
            "absolute left-1/2 top-full z-50 pt-3 -translate-x-1/2 transition-all duration-200",
            open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1 pointer-events-none"
          )}
        >
          <div className="min-w-[220px] rounded-sm border border-gray bg-white shadow-lg">
            <ul
              className={cn(
                "p-2",
                columns === 2 ? "grid grid-cols-2 gap-x-1 min-w-[420px]" : "min-w-[200px]"
              )}
            >
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-sm px-3 py-2 text-body-sm text-charcoal transition-colors hover:bg-surface hover:text-primary"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {viewAll && (
              <div className="border-t border-gray px-4 py-3">
                <Link
                  href={viewAll.href}
                  className="text-body-sm font-medium text-primary hover:underline"
                  onClick={() => setOpen(false)}
                >
                  {viewAll.label} →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile accordion */}
      <div className="lg:hidden">
        <button
          type="button"
          className="flex w-full items-center justify-between py-2 text-body-md font-medium text-charcoal"
          aria-expanded={mobileExpanded}
          onClick={() => setMobileExpanded((prev) => !prev)}
        >
          {label}
          <svg
            className={cn("w-4 h-4 transition-transform duration-200", mobileExpanded && "rotate-180")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            mobileExpanded ? "max-h-[600px] pb-2" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-1 pl-3 border-l-2 border-gray ml-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-body-sm text-gray-dark hover:text-primary transition-colors"
                onClick={onMobileClose}
              >
                {item.label}
              </Link>
            ))}
            {viewAll && (
              <Link
                href={viewAll.href}
                className="py-2 text-body-sm font-medium text-primary"
                onClick={onMobileClose}
              >
                {viewAll.label} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
