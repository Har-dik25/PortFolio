"use client";

import { useSyncExternalStore } from "react";

import Link from "next/link";
import {
  ArrowUpRight,
  ScanSearch,
  SlidersHorizontal,
  ChartScatter,
  FilePenLine,
} from "lucide-react";
import { labs } from "@/content/labs";
import { LabModels } from "./lab-models";
import { LabWeights } from "./lab-weights";
import { LabSearch } from "./lab-search";
import { NoteDemo } from "./note-demo";

const icons = [ScanSearch, SlidersHorizontal, ChartScatter, FilePenLine];
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("labselect", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("labselect", notify);
  };
}
export function Playground({ source }: { source: string }) {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );

  const lab = labs.find((l) => l.key === new URLSearchParams(search).get("lab")) ?? labs[0];
  function choose(key: string) {
    if (key === lab.key) return;
    const url = new URL(location.href);
    url.search = "?lab=" + key;
    url.hash = "experiment";
    history.pushState(null, "", url);
    window.dispatchEvent(new Event("labselect"));
  }
  return (
    <section id="experiment" className="enhance">
      <div className="lab-nav" role="group" aria-label="Choose an experiment">
        {labs.map((l, i) => {
          const Icon = icons[i];
          return (
            <button key={l.key} aria-pressed={lab.key === l.key} onClick={() => choose(l.key)}>
              <Icon size={19} />
              {l.name}
            </button>
          );
        })}
      </div>
      <div className="lab-heading">
        <div>
          <h2>{lab.title}</h2>
          <p>{lab.summary}</p>
        </div>
        <Link className="text-link" href={"/work/" + lab.project + "/"}>
          Case study <ArrowUpRight />
        </Link>
      </div>
      <div className="demo-frame">
        {lab.key === "search" ? (
          <LabSearch source={source} />
        ) : lab.key === "weights" ? (
          <LabWeights key={search} search={search} />
        ) : lab.key === "models" ? (
          <LabModels />
        ) : (
          <NoteDemo />
        )}
      </div>
      <Link className="text-link" href="/dashboard/">
        See benchmarks and repository activity <ArrowUpRight />
      </Link>
    </section>
  );
}
