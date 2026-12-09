import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Internal link. Uses Next's client-side navigation normally; in the static
 * preview build (served from a sub-path) it renders a plain anchor so every
 * page loads as a regular document.
 */
export default function AppLink(props: ComponentProps<typeof Link>) {
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") {
    const { href, prefetch: _prefetch, replace: _replace, scroll: _scroll, shallow: _shallow, passHref: _passHref, legacyBehavior: _legacy, locale: _locale, ...rest } = props;
    void _prefetch; void _replace; void _scroll; void _shallow; void _passHref; void _legacy; void _locale;
    return <a href={typeof href === "string" ? href : String(href.pathname ?? "/")} {...rest} />;
  }
  return <Link {...props} />;
}
