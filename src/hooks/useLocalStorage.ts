"use client";

import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(
  read: () => T,
  write: (value: T) => void,
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(read);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setValue(read());
    setHydrated(true);
  }, [read]);

  const setStored = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        write(resolved);
        return resolved;
      });
    },
    [write],
  );

  return [value, setStored, hydrated];
}
