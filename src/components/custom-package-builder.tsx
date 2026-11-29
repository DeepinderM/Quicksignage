"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type CustomPackageItem = string | { title: string; description?: string };

export type CustomPackageBuilderProps = {
  items: CustomPackageItem[];
  quoteBaseUrl: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
};

const itemLabel = (item: CustomPackageItem) => (typeof item === "string" ? item : item.title);
const itemDescription = (item: CustomPackageItem) => (typeof item === "string" ? undefined : item.description);

export default function CustomPackageBuilder({
  items,
  quoteBaseUrl,
  heading = "Build your own package",
  description = "Tick exactly what your business needs. We'll scope and quote it as one coordinated package — nothing you don't need, nothing missing.",
  ctaLabel = "Talk to us about your custom package",
}: CustomPackageBuilderProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (label: string) => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const quoteHref = useMemo(() => {
    const separator = quoteBaseUrl.includes("?") ? "&" : "?";
    const base = `${quoteBaseUrl}${separator}tier=customized`;
    if (selected.size === 0) return base;
    return `${base}&items=${encodeURIComponent(Array.from(selected).join("|"))}`;
  }, [selected, quoteBaseUrl]);

  return (
    <div className="custom-package-builder">
      <div className="custom-package-heading">
        <p className="eyebrow">Prefer to build it yourself?</p>
        <h3>{heading}</h3>
        <p>{description}</p>
      </div>
      <ul className={`custom-package-list${items.some((item) => itemDescription(item)) ? " has-descriptions" : ""}`}>
        {items.map((item) => {
          const label = itemLabel(item);
          const note = itemDescription(item);
          const active = selected.has(label);
          return (
            <li key={label}>
              <button
                type="button"
                className={active ? "is-selected" : ""}
                onClick={() => toggle(label)}
                aria-pressed={active}
              >
                <span className="custom-package-checkbox">
                  {active && <Check size={13} />}
                </span>
                <span>
                  <strong>{label}</strong>
                  {note && <small>{note}</small>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="custom-package-footer">
        <span className="custom-package-count">
          {selected.size} item{selected.size === 1 ? "" : "s"} selected
        </span>
        <a className="custom-package-cta" href={quoteHref}>
          {ctaLabel} <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
