"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ROUTES = [
  "/",
  "/contact",
  "/services",
  "/portfolio",
  "/blog",
  "/industries",
  "/about-us",
  "/about-company",
];

export function PrefetchRoutes() {
  const router = useRouter();

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: IdleRequestCallback) => window.setTimeout(cb, 1));

    const id = idle(() => {
      ROUTES.forEach((route) => router.prefetch(route));
    });

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(id as number);
      } else {
        window.clearTimeout(id as number);
      }
    };
  }, [router]);

  return null;
}
