"use client";

import { usePathname } from "next/navigation";

const PUBLIC_ROUTES = [
  "/colleges",
  "/courses",
  "/compare",
  "/about",
  "/contact",
  "/counselling",
  "/privacy-policy",
  "/terms",
];

export default function FooterVisibility({
  children,
}) {
  const pathname = usePathname();

  if (!pathname) {
    return null;
  }

  const isPublicPage =
    pathname === "/" ||
    PUBLIC_ROUTES.some(
      (route) =>
        pathname === route ||
        pathname.startsWith(`${route}/`)
    );

  if (!isPublicPage) {
    return null;
  }

  return children;
}