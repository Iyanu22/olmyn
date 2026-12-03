"use client";

import { useEffect } from "react";
import { track } from "../lib/analytics";

/** Records clicks on any link or button that has a data-event attribute. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-event]") : null;
      if (target?.dataset.event) track(target.dataset.event, { page: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
