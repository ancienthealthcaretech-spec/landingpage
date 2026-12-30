import { useEffect, type RefObject } from "react";

/**
 * Keeps a pop-up inside the part of the screen that can be seen. When a phone's keyboard opens it covers the page
 * without resizing it, so the box is told how much height is left (--seen), where that starts (--from) and how much is covered below (--under).
 */
export function useFitPhone(box: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const fit = () => {
      // Ignore pinch zoom: only the keyboard should change the size.
      if (!box.current || view.scale > 1.05) return;
      const under = Math.max(0, innerHeight - view.height - view.offsetTop);
      box.current.style.setProperty("--seen", `${view.height}px`);
      box.current.style.setProperty("--from", `${view.offsetTop}px`);
      box.current.style.setProperty("--under", `${under}px`);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => { view.removeEventListener("resize", fit); view.removeEventListener("scroll", fit); };
  }, [box]);
}
