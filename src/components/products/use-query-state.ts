"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const read = (key: string) => new URLSearchParams(window.location.search).get(key) ?? "";

/**
 * State kept in the address (`?status=prototype`), so a reload, a shared link
 * and a change of language keep the visitor's filters. The page is static, so
 * the first render always uses the empty value and the address is read right
 * after hydration.
 */
export function useQueryState(key: string): [string, (value: string) => void] {
  const fromAddress = useSyncExternalStore(subscribe, () => read(key), () => "");
  const [local, setLocal] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const set = useCallback(
    (value: string) => {
      setLocal(value);
      // Browsers limit how often the address may change, and people type fast.
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        const url = new URL(window.location.href);
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
        window.history.replaceState(null, "", url);
      }, 150);
    },
    [key],
  );
  return [local ?? fromAddress, set];
}
