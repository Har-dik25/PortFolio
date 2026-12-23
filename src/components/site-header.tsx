"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { ThemeSwitch } from "./theme-switch";
import { CommandPalette } from "./command-palette";
import { profile } from "@/content/profile";

const destinations = [
  { label: "Work", href: "/#projects" },
  { label: "Playground", href: "/playground/" },
  { label: "Experience", href: "/#experience" },
  { label: "Notes", href: "/notes/" },
  { label: "About", href: "/about/" },
  { label: "For recruiters", href: "/hire/" },
];

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link prefetch={false} className="wordmark" href="/" aria-label="Hardik Choudhary, home">
          <svg className="hc-mark" viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
            <rect width="40" height="40" rx="11" fill="var(--cta)" />
            <path
              d="M8 10v20M8 20h10m0-10v20m14-17a8 10 0 1 0 0 14"
              fill="none"
              stroke="white"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>
          <b>{profile.name}</b>
          <span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {destinations.map((item) => (
            <Link
              prefetch={false}
              key={item.label}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <CommandPalette />
          <a
            className="nav-email"
            href={"mailto:" + profile.email}
            aria-label="Email Hardik"
            title={profile.email}
          >
            <Mail size={18} />
          </a>
          <ThemeSwitch />
        </div>
        <Link prefetch={false} className="nav-resume" href="/resume/">
          Résumé <ArrowUpRight size={15} />
        </Link>
        <details
          className="mobile-menu"
          ref={menu}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && menu.current?.open) {
              close();
              menu.current.querySelector("summary")?.focus();
            }
          }}
        >
          <summary aria-label="Navigation menu">
            <Menu className="open-icon" />
            <X className="close-icon" />
          </summary>
          <nav aria-label="Mobile primary">
            <Link prefetch={false} href="/dashboard/" onClick={close}>
              Engineering dashboard
            </Link>
            {destinations.map((item) => (
              <Link prefetch={false} key={item.label} onClick={close} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href={"mailto:" + profile.email} onClick={close}>
              Email Hardik <Mail size={16} />
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
