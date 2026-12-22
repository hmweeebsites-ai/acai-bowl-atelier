import { createFileRoute, Link } from "@tanstack/react-router";
import { Bike, Check, ChefHat, Clock, Home, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

import { OrderLines, Totals } from "@/components/OrderLines";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/confirmation")({
  head: () => ({
    meta: [
      { title: "Order Confirmed — Acai House (Demo)" },
      { name: "description", content: "Demo order confirmation for Acai House." },
      { property: "og:title", content: "Order Confirmed — Acai House (Demo)" },
      { property: "og:description", content: "Demo order confirmation for Acai House." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmationPage,
});

const CONFETTI = [
  { x: -42, y: -30, c: "bg-berry", d: 0 },
  { x: 40, y: -36, c: "bg-sauce-honey", d: 120 },
  { x: -56, y: 14, c: "bg-primary-glow", d: 240 },
  { x: 58, y: 8, c: "bg-berry", d: 80 },
  { x: -24, y: -54, c: "bg-sauce-honey", d: 300 },
  { x: 22, y: -58, c: "bg-primary-glow", d: 180 },
];

function ConfirmationPage() {
  const { t } = useI18n();
  const { lastOrder } = useCart();
  // The demo tracker moves one stage forward by itself, then stops.
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setStage(1), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!lastOrder) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-primary">
          {t("confirm.none.title")}
        </h1>
        <p className="mt-2 text-muted-foreground">{t("confirm.none.text")}</p>
        <Button asChild variant="berry" size="xl" className="mt-8 w-full">
          <Link to="/build">{t("home.cta")}</Link>
        </Button>
      </main>
    );
  }

  const { customer } = lastOrder;
  const stages = [
    { label: t("confirm.status.confirmed"), icon: Check },
    { label: t("confirm.status.preparing"), icon: ChefHat },
    { label: t("confirm.status.onway"), icon: Bike },
    { label: t("confirm.status.delivered"), icon: Home },
  ];
  const address = [customer.building, customer.apartment, customer.street, customer.area]
    .filter((part) => part.trim() !== "")
    .join(", ");

  return (
    <main className="mx-auto max-w-2xl px-5 pb-12 pt-10 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <div className="relative flex size-24 items-center justify-center">
          <span className="animate-ring-pulse absolute inset-0 rounded-full bg-berry/30" />
          {CONFETTI.map((dot, i) => (
            <span
              key={i}
              className={cn("animate-scale-in absolute size-2.5 rounded-full", dot.c)}
              style={{
                left: `calc(50% + ${dot.x}px)`,
                top: `calc(50% + ${dot.y}px)`,
                animationDelay: `${300 + dot.d}ms`,
              }}
            />
          ))}
          <span className="animate-scale-in relative flex size-24 items-center justify-center rounded-full bg-gradient-berry text-berry-foreground shadow-berry">
            <Check className="size-11" strokeWidth={3} />
          </span>
        </div>
        <h1
          className="animate-fade-up mt-6 font-display text-4xl font-semibold tracking-tight text-primary"
          style={{ animationDelay: "200ms" }}
        >
          {t("confirm.title")}
        </h1>
        <p className="animate-fade-up mt-2 text-muted-foreground" style={{ animationDelay: "280ms" }}>
          {t("confirm.text", { name: customer.name })}
        </p>
      </div>

      <div
        className="animate-fade-up mt-8 grid grid-cols-2 gap-3"
        style={{ animationDelay: "360ms" }}
      >
        <div className="rounded-3xl border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">{t("confirm.number")}</p>
          <p
            className="mt-1 font-display text-2xl font-semibold text-primary"
            dir="ltr"
            data-testid="order-number"
          >
            {lastOrder.number}
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-4">
          <p className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Clock className="size-3.5" />
            {t("confirm.eta")}
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-primary">
            {t("confirm.etaValue")}
          </p>
        </div>
      </div>

      <section
        className="animate-fade-up mt-3 rounded-3xl border border-border bg-card p-5"
        style={{ animationDelay: "440ms" }}
      >
        <ol className="grid grid-cols-4">
          {stages.map(({ label, icon: Icon }, i) => (
            <li key={label} className="relative flex flex-col items-center text-center">
              {i > 0 && (
                <span
                  className={cn(
                    "absolute end-1/2 top-5 h-0.5 w-full transition-colors duration-700",
                    i <= stage ? "bg-berry" : "bg-border",
                  )}
                />
              )}
              <span
                className={cn(
                  "relative flex size-10 items-center justify-center rounded-full transition-colors duration-700",
                  i <= stage
                    ? "bg-berry text-berry-foreground"
                    : "bg-secondary text-muted-foreground",
                )}
              >
                <Icon className="size-[18px]" />
              </span>
              <span
                className={cn(
                  "mt-2 text-[11px] font-semibold leading-tight",
                  i <= stage ? "text-primary" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="animate-fade-up mt-3 rounded-3xl border border-border bg-card p-5"
        style={{ animationDelay: "520ms" }}
      >
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <MapPin className="size-3.5" />
          {t("confirm.deliverTo")}
        </p>
        <p className="mt-1 font-semibold text-foreground">{address}</p>
        <p className="text-sm text-muted-foreground" dir="ltr">
          <span className="block rtl:text-end">{customer.phone}</span>
        </p>
        <div className="mt-3 border-t border-border">
          <OrderLines items={lastOrder.items} />
        </div>
        <Totals
          subtotal={lastOrder.subtotal}
          delivery={lastOrder.delivery}
          total={lastOrder.total}
        />
        <p className="mt-3 text-xs text-muted-foreground">
          {t(customer.payment === "cash" ? "pay.cash" : "pay.card")}
        </p>
      </section>

      <div className="mt-6 grid gap-3">
        <Button asChild variant="berry" size="xl">
          <Link to="/build">{t("confirm.again")}</Link>
        </Button>
        <Button asChild variant="soft" size="xl">
          <Link to="/">{t("confirm.home")}</Link>
        </Button>
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">{t("confirm.demo")}</p>
    </main>
  );
}
