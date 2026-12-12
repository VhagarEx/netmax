"use client";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Viewer, Entry } from "./types";
const Context = createContext<{ user: Viewer | null; entries: Entry[] }>({
  user: null,
  entries: [],
});
export const useViewer = () => useContext(Context);
export function ViewerProvider({
  children,
  user,
  entries,
}: {
  children: ReactNode;
  user: Viewer | null;
  entries: Entry[];
}) {
  const router = useRouter();
  useEffect(() => {
    function sync() {
      router.refresh();
    }
    function restore(e: PageTransitionEvent) {
      if (e.persisted) window.location.reload();
    }
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, [router]);
  return (
    <Context.Provider value={{ user, entries }}>{children}</Context.Provider>
  );
}
