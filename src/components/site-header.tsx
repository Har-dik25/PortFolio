"use client";

import Link from "next/link";

import { asset } from "@/lib/site";
import { useEffect, useRef, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [onBlack, setOnBlack] = useState(false);
  useEffect(() => {
    if (path !== "/") return;
    const sections = document.querySelectorAll(".motion-hero,.dark-band,.site-footer");
    function update() {
      setScrolled(window.scrollY > 72);
      setOnBlack(
        Array.from(sections).some((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= 44 && bottom >= 44;
        }),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <header
      className="site-header"
      data-home={path === "/"}
      data-top={path === "/" && !scrolled}
      data-inverse={path === "/" && (!scrolled || onBlack)}
    >
      <noscript>
        <style>{'.site-header[data-home="true"]{position:absolute}'}</style>
      </noscript>
      <div className="shell header-inner">
        <a className="wordmark" href={asset("/#top")} aria-label="Hardik Choudhary, home">
          <svg viewBox="0 0 32 32" width="36" height="36" fill="currentColor" aria-hidden="true">
            <path d="M1 5q0-3 3-3h5q3 0 3 3v5l17 10q2 1 2 4v3q0 3-3 3h-5q-3 0-3-3v-4l-8-5v9q0 3-3 3H4q-3 0-3-3ZM20 5q0-3 3-3h5q3 0 3 3v13l-11-6.5Z" />
          </svg>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {destinations.map((item) => (
            <Link
              prefetch={false}
              key={item.label}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
            >
              <span className="roll">
                <span>{item.label}</span>
                <span aria-hidden="true">{item.label}</span>
              </span>
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <CommandPalette />

          <ThemeSwitch />
        </div>
        <Link prefetch={false} className="nav-resume" href="/resume/">
          <span className="roll">
            <span>Résumé</span>
            <span aria-hidden="true">Résumé</span>
          </span>{" "}
          <ArrowUpRight size={15} />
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
