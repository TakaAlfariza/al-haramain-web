"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Utility to smoothly scroll the viewport to the top of the page or container.
 * Handles window, documentElement, document body, and scrollable <main> container.
 */
export function scrollToTop(smooth: boolean = true) {
  if (typeof window === "undefined") return;

  const behavior: ScrollBehavior = smooth ? "smooth" : "auto";

  try {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior,
    });
  } catch {
    window.scrollTo(0, 0);
  }

  if (document.documentElement && document.documentElement.scrollTop > 0) {
    try {
      document.documentElement.scrollTo({
        top: 0,
        left: 0,
        behavior,
      });
    } catch {
      document.documentElement.scrollTop = 0;
    }
  }

  if (document.body && document.body.scrollTop > 0) {
    try {
      document.body.scrollTo({
        top: 0,
        left: 0,
        behavior,
      });
    } catch {
      document.body.scrollTop = 0;
    }
  }

  const mainEl = document.querySelector("main");
  if (mainEl && mainEl.scrollTop > 0) {
    try {
      mainEl.scrollTo({
        top: 0,
        left: 0,
        behavior,
      });
    } catch {
      mainEl.scrollTop = 0;
    }
  }
}

/**
 * Custom hook to ensure pagination always resets to page 1
 * whenever leaving the page, navigating to home/another route,
 * or returning via browser back/forward (bfcache / popstate).
 */
export function useResetPageOnNavigation(setCurrentPage: (page: number) => void) {
  const pathname = usePathname();

  useEffect(() => {
    // 1. Reset to page 1 on mount or pathname change
    setCurrentPage(1);

    // 2. Reset on unmount so cached component state in memory resets to 1
    return () => {
      setCurrentPage(1);
    };
  }, [pathname, setCurrentPage]);

  useEffect(() => {
    // 3. Reset on browser bfcache restore (e.g. mobile back button)
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setCurrentPage(1);
        scrollToTop(false);
      }
    };

    // 4. Reset on popstate / hashchange (back/forward or anchor navigation)
    const handlePopState = () => {
      setCurrentPage(1);
    };

    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("hashchange", handlePopState);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("hashchange", handlePopState);
    };
  }, [setCurrentPage]);
}
