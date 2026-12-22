import { Link } from "@tanstack/react-router";
import { Globe, ShoppingBag } from "lucide-react";

import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" className="fill-primary" />
      <circle cx="24" cy="23" r="5" className="fill-berry" />
      <circle cx="34" cy="19" r="5" className="fill-sauce-honey" />
      <circle cx="43" cy="24" r="4.5" className="fill-berry" />
      <path d="M12 29h40a20 20 0 0 1-40 0z" className="fill-primary-foreground" />
      <rect x="24" y="48" width="16" height="4" rx="2" className="fill-primary-foreground" />
    </svg>
  );
}

export function SiteHeader() {
  const { t, toggle } = useI18n();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label={t("nav.home")} className="flex min-w-0 items-center gap-2">
          <BrandMark className="size-8 shrink-0" />
          <span className="truncate font-display text-xl font-semibold tracking-tight text-primary">
            {t("brand")}
          </span>
          <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
            {t("demo")}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={t("lang.switchLabel")}
            data-testid="lang-switch"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-primary transition-colors hover:bg-accent active:scale-95"
          >
            <Globe className="size-4" />
            {t("lang.switch")}
          </button>
          <Link
            to="/cart"
            aria-label={t("nav.cart")}
            className="relative inline-flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
          >
            <ShoppingBag className="size-[18px]" />
            {count > 0 && (
              <span
                key={count}
                data-testid="cart-count"
                className="animate-scale-in absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-berry px-1 text-[11px] font-bold text-berry-foreground ring-2 ring-background"
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
