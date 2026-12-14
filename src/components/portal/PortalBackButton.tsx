import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import "@/styles/internal-pages.css";

// Keep the existing route boundary so callers do not need to change. Browser
// history remains native; the portal no longer renders a back-navigation button.
export function PortalNavigationHistory({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const internal = pathname !== "/" && pathname !== "/inicio-original";
  return <div className={internal ? "portal-internal-page" : "portal-home-page"}>{children}</div>;
}

// Compatibility export for pages that already use this shared component.
// Return no DOM node: there is no hidden or keyboard-focusable control.
export function PortalBackButton(_props: { className: string }) {
  return null;
}
