'use client';

import { useState, useCallback, useMemo } from 'react';
import { paginate, filterBySearch, getTotalPages } from '@/lib/utils';

// ─── useSearch ────────────────────────────────────────────────────────────────
export function useSearch<T extends Record<string, unknown>>(
  items: T[],
  searchKeys: (keyof T)[]
) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterBySearch(items, query, searchKeys),
    [items, query, searchKeys]
  );

  return { query, setQuery, filtered };
}

// ─── usePagination ────────────────────────────────────────────────────────────
export function usePagination<T>(items: T[], pageSize = 10) {
  const [page, setPage] = useState(1);

  const total = items.length;
  const totalPages = getTotalPages(total, pageSize);
  const paged = useMemo(() => paginate(items, page, pageSize), [items, page, pageSize]);

  const goTo = useCallback((p: number) => setPage(Math.max(1, Math.min(p, totalPages))), [totalPages]);
  const next = useCallback(() => goTo(page + 1), [goTo, page]);
  const prev = useCallback(() => goTo(page - 1), [goTo, page]);

  // Reset to page 1 when items change
  const reset = useCallback(() => setPage(1), []);

  return { page, totalPages, total, paged, goTo, next, prev, reset };
}

// ─── useFilter ────────────────────────────────────────────────────────────────
export function useFilter<T>(initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const reset = useCallback(() => setValue(initialValue), [initialValue]);
  return { value, setValue, reset };
}

// ─── useToggle ────────────────────────────────────────────────────────────────
export function useToggle(initial = false) {
  const [state, setState] = useState(initial);
  const toggle = useCallback(() => setState((s) => !s), []);
  const setTrue = useCallback(() => setState(true), []);
  const setFalse = useCallback(() => setState(false), []);
  return { state, toggle, setTrue, setFalse };
}

// ─── useSort ──────────────────────────────────────────────────────────────────
export function useSort<T>(items: T[], defaultKey: keyof T) {
  const [key, setKey] = useState<keyof T>(defaultKey);
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');

  const sorted = useMemo(() => {
    return [...items].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return direction === 'asc' ? cmp : -cmp;
    });
  }, [items, key, direction]);

  const sortBy = useCallback(
    (newKey: keyof T) => {
      if (newKey === key) {
        setDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setKey(newKey);
        setDirection('asc');
      }
    },
    [key]
  );

  return { sorted, sortKey: key, sortDirection: direction, sortBy };
}

// ─── useFileUpload ────────────────────────────────────────────────────────────
export function useFileUpload(accept: string[]) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndSet = useCallback(
    (f: File) => {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
      if (!accept.includes(ext)) {
        setError(`Unsupported file type. Please upload ${accept.join(', ').toUpperCase()}.`);
        return;
      }
      setError(null);
      setFile(f);
    },
    [accept]
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) validateAndSet(dropped);
    },
    [validateAndSet]
  );

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => setIsDragging(false), []);

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) validateAndSet(f);
    },
    [validateAndSet]
  );

  const clear = useCallback(() => {
    setFile(null);
    setError(null);
  }, []);

  return { file, isDragging, error, onDrop, onDragOver, onDragLeave, onInputChange, clear };
}
