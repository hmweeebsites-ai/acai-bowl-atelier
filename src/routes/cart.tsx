import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { BowlPreview } from "@/components/BowlPreview";
import { Totals, useBowlText } from "@/components/OrderLines";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { bowlPrice, cartTotals } from "@/lib/menu";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Acai House (Demo)" },
      { name: "description", content: "Review the bowls in your Acai House demo cart." },
      { property: "og:title", content: "Your Cart — Acai House (Demo)" },
      { property: "og:description", content: "Review the bowls in your Acai House demo cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { t, money } = useI18n();
  const { items, setQuantity, removeItem } = useCart();
  const bowlText = useBowlText();
  const totals = cartTotals(items);

  if (items.length === 0) {
    return (
      <main className="animate-fade-up mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-accent text-primary">
          <ShoppingBag className="size-8" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold text-primary">
          {t("cart.empty.title")}
        </h1>
        <p className="mt-2 text-muted-foreground">{t("cart.empty.text")}</p>
        <Button asChild variant="berry" size="xl" className="mt-8 w-full">
          <Link to="/build">
            {t("home.cta")}
            <ArrowRight className="rtl:rotate-180" />
          </Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pb-36 pt-6 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-primary">
        {t("cart.title")}
      </h1>

      <ul className="mt-5 space-y-3">
        {items.map((item) => {
          const text = bowlText(item.config);
          return (
            <li
              key={item.id}
              className="animate-fade-up grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-3xl border border-border bg-card p-3 shadow-soft"
            >
              <BowlPreview config={item.config} label={text.title} still className="w-24 shrink-0" />
              <div className="flex min-w-0 flex-col">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <h2 className="truncate font-semibold text-foreground">{text.title}</h2>
                  <button
                    type="button"
                    aria-label={t("cart.remove")}
                    onClick={() => removeItem(item.id)}
                    className="-me-1 -mt-1 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {text.details}
                </p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full bg-secondary p-0.5">
                    <button
                      type="button"
                      aria-label={t("cart.decrease")}
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-card active:scale-90"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold" data-testid="quantity">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={t("cart.increase")}
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      className="flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-card active:scale-90"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <span className="font-semibold text-berry">
                    {money(bowlPrice(item.config) * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Button asChild variant="soft" className="mt-4 h-12 w-full">
        <Link to="/build">
          <Plus />
          {t("cart.addAnother")}
        </Link>
      </Button>

      <div className="mt-6 rounded-3xl border border-border bg-card p-5">
        <Totals {...totals} />
        <p className="mt-3 text-center text-[11px] text-muted-foreground">{t("footer.prices")}</p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-card/95 px-5 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md">
        <Button asChild variant="berry" size="xl" className="mx-auto flex w-full max-w-2xl">
          <Link to="/checkout">
            {t("cart.checkout")} · {money(totals.total)}
            <ArrowRight className="rtl:rotate-180" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
