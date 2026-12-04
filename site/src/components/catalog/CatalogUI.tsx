import { useEffect, useRef } from "react";
import type { CollectionId } from "../../data/types";
import { SearchIcon } from "../Icons";

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  shortcut = true,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  shortcut?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        onChange("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onChange, shortcut]);

  return (
    <label className="search-box">
      <SearchIcon size={16} />
      <input
        ref={inputRef}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={label}
        aria-keyshortcuts={shortcut ? "/" : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <button type="button" className="search-clear" onClick={() => onChange("")}>
          Clear
        </button>
      ) : (
        shortcut && <kbd>/</kbd>
      )}
    </label>
  );
}

const collectionOrder: CollectionId[] = [
  "engineering",
  "security",
  "testing",
  "media",
  "research",
  "workflow",
];

export function CollectionChips({
  collections,
  active,
  onChange,
}: {
  collections: { id: CollectionId; label: string; count: number }[];
  active: "all" | CollectionId;
  onChange: (value: "all" | CollectionId) => void;
}) {
  const ordered = collectionOrder
    .map((id) => collections.find((collection) => collection.id === id))
    .filter((collection): collection is { id: CollectionId; label: string; count: number } =>
      Boolean(collection)
    );

  return (
    <div className="collection-chips" role="group" aria-label="Filter by collection">
      <button
        type="button"
        aria-pressed={active === "all"}
        className={active === "all" ? "is-active" : undefined}
        onClick={() => onChange("all")}
      >
        <span className="chip-dot chip-dot-all" aria-hidden="true" />
        All
        <b>{ordered.reduce((sum, collection) => sum + collection.count, 0)}</b>
      </button>
      {ordered.map((collection) => (
        <button
          type="button"
          key={collection.id}
          aria-pressed={active === collection.id}
          className={active === collection.id ? "is-active" : undefined}
          onClick={() => onChange(collection.id)}
        >
          <span className={`chip-dot chip-dot-${collection.id}`} aria-hidden="true" />
          {collection.label}
          <b>{collection.count}</b>
        </button>
      ))}
    </div>
  );
}

export function EmptyState({
  query,
  suggestions,
  onSuggestion,
  onReset,
}: {
  query: string;
  suggestions: string[];
  onSuggestion: (value: string) => void;
  onReset: () => void;
}) {
  return (
    <div className="catalog-empty">
      <p>
        Nothing matches <strong>“{query}”</strong>.
      </p>
      <span>Try a broader word or one of these:</span>
      <div className="empty-suggestions">
        {suggestions.map((suggestion) => (
          <button key={suggestion} type="button" onClick={() => onSuggestion(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>
      <button type="button" className="text-button" onClick={onReset}>
        Reset the filters
      </button>
    </div>
  );
}

export function PanelStatus({
  left,
  right,
}: {
  left: string;
  right?: string;
}) {
  return (
    <div className="panel-status">
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}
