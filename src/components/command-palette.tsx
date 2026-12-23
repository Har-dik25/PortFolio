"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { profile, resumes } from "@/content/profile";
import { projects } from "@/content/projects";
import { labs, labPath } from "@/content/labs";
import { toggleTheme } from "./theme-switch";

const commands = [
  ...[
    ["Compare projects", "/compare/"],
    ["Interview mode", "/interview/"],
    ["AI & ML work", "/focus/ai/"],
    ["Data analytics work", "/focus/analytics/"],
    ["Data engineering work", "/focus/engineering/"],
    ["AI Playground", "/playground/"],
    ["Recruiter overview", "/hire/"],
    ["Engineering dashboard", "/dashboard/"],
    ["All projects", "/work/"],
    ["Choose a résumé", "/resume/"],
    ["Engineering notes", "/notes/"],
    ["About Hardik", "/about/"],
    ["Experience", "/#experience"],
    ["Capabilities", "/#skills"],
    ["Home", "/"],
  ].map(([name, path]) => ({
    name,
    path,
    type: "Page",
    tags: path === "/resume/" ? "cv resume" : path === "/hire/" ? "hire hiring" : "",
  })),
  { name: "Copy email address", type: "Action", path: "copy", tags: profile.email },
  { name: "Switch theme", type: "Action", path: "theme", tags: "dark light" },
  ...resumes.map((r) => ({
    name: "Download " + r.title + " résumé",
    path: r.href,
    type: "PDF",
    tags: "cv resume",
  })),
  ...labs.map((l) => ({ name: l.name, path: labPath(l.key), type: "Experiment", tags: l.title })),
  ...projects.map((p) => ({
    name: p.title,
    path:
      p.featuredOrder || p.caseStudy
        ? "/work/" + p.slug + "/"
        : "/work/?q=" + encodeURIComponent(p.title),
    type: "Project",
    tags: p.stack.join(" "),
  })),
];

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  const [activated, setActivated] = useState(false),
    [query, setQuery] = useState(""),
    [index, setIndex] = useState(0),
    [status, setStatus] = useState("");
  const router = useRouter();
  const words = query.toLowerCase().trim().split(/\s+/);
  const results = activated
    ? commands.filter((c) =>
        words.every((w) => (c.name + " " + c.tags + " " + c.type).toLowerCase().includes(w)),
      )
    : [];
  function open() {
    setActivated(true);
    setIndex(0);
    setQuery("");
    setStatus("");
    dialog.current?.showModal();
    input.current?.focus();
    dialog.current?.querySelector(".command-list")?.scrollTo(0, 0);
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else if (!document.querySelector("dialog[open]")) open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  async function select(path: string) {
    if (path === "copy") {
      try {
        await navigator.clipboard.writeText(profile.email);
        setStatus("Copied " + profile.email);
      } catch {
        setStatus("Copy this address manually — " + profile.email);
      }
      return;
    }
    dialog.current?.close();
    if (path === "theme") toggleTheme();
    else if (path.startsWith("https://")) window.location.assign(path);
    else if (path.startsWith("/work/?") && location.pathname.endsWith("/work/")) {
      history.pushState(null, "", path.slice(path.indexOf("?")));
      window.dispatchEvent(new Event("archivechange"));
      document.querySelector(".archive-tools")?.scrollIntoView();
    } else if (path.startsWith("/playground/?") && location.pathname.endsWith("/playground/")) {
      history.pushState(null, "", path.slice(path.indexOf("?")));
      window.dispatchEvent(new Event("labselect"));
      document.getElementById("experiment")?.scrollIntoView();
    } else router.push(path);
  }
  return (
    <>
      <button
        className="open-search enhance"
        onClick={open}
        aria-label="Open command palette"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search size={18} />
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        className="commands"
        ref={dialog}
        aria-label="Command palette"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="command-title">
            <Search size={20} />
            <input
              ref={input}
              type="text"
              role="combobox"
              aria-label="Search commands"
              aria-expanded="true"
              aria-controls="command-list"
              aria-autocomplete="list"
              aria-activedescendant={results.length ? "cmd-" + index : undefined}
              placeholder="Search projects, skills or pages…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
                setStatus("");
              }}
              onKeyDown={(e) => {
                if (!results.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  void select(results[index].path);
                }
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  const next =
                    (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
                  setIndex(next);
                  document.getElementById("cmd-" + next)?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button aria-label="Close command palette" onClick={() => dialog.current?.close()}>
              <X size={19} />
            </button>
          </div>
          <div className="command-list" id="command-list" role="listbox" aria-label="Results">
            {results.map((item, i) => (
              <button
                key={item.name}
                id={"cmd-" + i}
                role="option"
                aria-selected={i === index}
                tabIndex={-1}
                onMouseMove={() => setIndex(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => select(item.path)}
              >
                <span>{item.name}</span>
                <small>{item.type}</small>
              </button>
            ))}
          </div>
          {activated && !results.length && (
            <p className="command-empty">No matches. Try “Python” or “résumé”.</p>
          )}
          <div role="status" className="key-guide">
            {status || (
              <>
                ↑ ↓ Navigate <CornerDownLeft size={14} /> Select <kbd>Esc</kbd> Close
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
