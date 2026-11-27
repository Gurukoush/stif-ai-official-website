import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { SEARCH_INDEX } from '../data/search';
import './SearchModal.css';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 7);
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.keywords.some((kw) => kw.includes(q))
    );
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex].route);
    }
  };

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search STIF AI"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="search-panel">
        <div className="search-panel__header">
          <div>
            <span className="eyebrow">Search</span>
            <h2 className="search-panel__title">Search STIF AI</h2>
          </div>
          <button
            type="button"
            className="search-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div className="search-input-wrap">
          <Search size={16} className="text-violet" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="Search products, industries, solutions, work..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search STIF AI pages"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="search-results" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div className="search-empty">
              No matching pages for &ldquo;{query}&rdquo;. Try &ldquo;FIT LOOP&rdquo;, &ldquo;Safe Circle&rdquo;, &ldquo;Healthcare&rdquo;, or &ldquo;Strategy&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`search-result-item ${idx === activeIndex ? 'search-result-item--active' : ''}`}
                onClick={() => handleSelect(item.route)}
                style={{ width: '100%', textAlign: 'left' }}
              >
                <div className="search-result-item__left">
                  <img
                    src={item.thumbnail}
                    alt=""
                    className="search-result-item__thumb"
                    loading="lazy"
                  />
                  <div>
                    <div className="search-result-item__title">{item.title}</div>
                    <div className="search-result-item__meta">
                      {item.category} / {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-violet" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
