import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { BASE_IMAGES, BowlPreview, TOPPING_IMAGES } from "@/components/BowlPreview";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import {
  BASE_IDS,
  BASE_PRICES,
  bowlPrice,
  DEFAULT_BOWL,
  SAUCE_IDS,
  SAUCE_PRICES,
  SIZE_IDS,
  SIZES,
  TOPPING_IDS,
  TOPPING_PRICES,
  type BowlConfig,
  type SauceId,
  type ToppingId,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/build")({
  validateSearch: (search: Record<string, unknown>): { step?: number } => {
    const step = Number(search["step"]);
    return step === 2 || step === 3 ? { step } : {};
  },
  head: () => ({
    meta: [
      { title: "Build Your Bowl — Acai House (Demo)" },
      {
        name: "description",
        content:
          "Pick a size, an acai base, toppings and sauces, and watch your bowl come together live.",
      },
      { property: "og:title", content: "Build Your Bowl — Acai House (Demo)" },
      {
        property: "og:description",
        content:
          "Pick a size, an acai base, toppings and sauces, and watch your bowl come together live.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BuildPage,
});

const SAUCE_SWATCH: Record<SauceId, string> = {
  chocolate: "bg-sauce-chocolate",
  honey: "bg-sauce-honey",
  peanut: "bg-sauce-peanut",
};

function SelectedMark({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
        on
          ? "scale-100 border-berry bg-berry text-berry-foreground"
          : "scale-75 border-input bg-card text-transparent opacity-0",
      )}
    >
      <Check className="size-3.5" strokeWidth={3} />
    </span>
  );
}

function BuildPage() {
  const { t, money } = useI18n();
  const { addItem } = useCart();
  const search = Route.useSearch();
  const stepNavigate = Route.useNavigate();
  const navigate = useNavigate();
  const step = search.step ?? 1;

  const [config, setConfig] = useState<BowlConfig>(DEFAULT_BOWL);
  const total = bowlPrice(config);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const goTo = (next: number) => {
    void stepNavigate({ search: next === 1 ? {} : { step: next } });
  };

  const toggleTopping = (id: ToppingId) =>
    setConfig((prev) => ({
      ...prev,
      toppings: prev.toppings.includes(id)
        ? prev.toppings.filter((x) => x !== id)
        : [...prev.toppings, id],
    }));

  const toggleSauce = (id: SauceId) =>
    setConfig((prev) => ({
      ...prev,
      sauces: prev.sauces.includes(id) ? prev.sauces.filter((x) => x !== id) : [...prev.sauces, id],
    }));

  const addToCart = () => {
    addItem(config);
    toast.success(t("build.added"));
    void navigate({ to: "/cart" });
  };

  const stepNames = [t("build.steps.size"), t("build.steps.toppings"), t("build.steps.sauces")];
  const extras = [
    ...config.toppings.map((id) => t(`topping.${id}`)),
    ...config.sauces.map((id) => t(`sauce.${id}`)),
  ];

  return (
    <main className="mx-auto max-w-6xl pb-32 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-6 lg:pb-16 lg:pt-10">
      {/* Live preview: stays in view while choosing */}
      <div className="sticky top-14 z-30 border-b border-border/60 bg-background px-5 pb-3 pt-3 lg:top-24 lg:self-start lg:rounded-[2rem] lg:border lg:bg-card lg:p-8 lg:shadow-soft">
        <div className="flex items-center gap-2" aria-label={t("build.step", { n: step })}>
          {stepNames.map((name, i) => (
            <button
              key={name}
              type="button"
              onClick={() => goTo(i + 1)}
              aria-current={step === i + 1 ? "step" : undefined}
              className="group flex-1 cursor-pointer text-start"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-colors duration-500",
                  i + 1 <= step ? "bg-gradient-berry" : "bg-border",
                )}
              />
              <span
                className={cn(
                  "mt-1.5 block truncate text-[11px] font-semibold transition-colors",
                  i + 1 === step ? "text-primary" : "text-muted-foreground",
                )}
              >
                {name}
              </span>
            </button>
          ))}
        </div>

        <BowlPreview
          config={config}
          label={t("build.previewAlt")}
          className="mx-auto mt-1 w-[min(56vw,230px)] lg:mt-6 lg:w-full lg:max-w-[420px]"
        />

        <p className="mt-1 truncate text-center text-xs text-muted-foreground lg:mt-6 lg:text-sm">
          <span className="font-semibold text-primary">
            {t(`size.${config.size}`)} · {t(`base.${config.base}`)}
          </span>
          {" · "}
          {extras.length > 0 ? extras.join(" · ") : t("build.summary.none")}
        </p>
      </div>

      {/* Options */}
      <div className="px-5 pt-6 lg:px-0 lg:pt-0">
        <div key={step} className="animate-fade-up">
          {step === 1 && (
            <section>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-primary">
                {t("build.size.title")}
              </h1>
              <p className="mt-1 text-muted-foreground">{t("build.size.sub")}</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {SIZE_IDS.map((id) => {
                  const on = config.size === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setConfig((prev) => ({ ...prev, size: id }))}
                      className={cn(
                        "flex cursor-pointer flex-col items-center rounded-3xl border-2 bg-card px-2 pb-4 pt-5 text-center transition-all duration-200 active:scale-95",
                        on ? "border-berry shadow-berry" : "border-border",
                      )}
                    >
                      <span className="flex h-16 items-end">
                        <img
                          src={BASE_IMAGES[config.base]}
                          alt=""
                          className="food-shadow"
                          style={{ width: `${SIZES[id].scale * 4}rem`, fontSize: "0.9rem" }}
                        />
                      </span>
                      <span className="mt-3 font-semibold text-foreground">{t(`size.${id}`)}</span>
                      <span className="text-xs text-muted-foreground">
                        {SIZES[id].ml} {t("unit.ml")}
                      </span>
                      <span className="mt-2 text-sm font-bold text-berry">
                        {money(SIZES[id].price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 2 && (
            <section>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-primary">
                {t("build.base.title")}
              </h1>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {BASE_IDS.map((id) => {
                  const on = config.base === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setConfig((prev) => ({ ...prev, base: id }))}
                      className={cn(
                        "flex cursor-pointer flex-col items-center rounded-3xl border-2 bg-card px-2 py-4 text-center transition-all duration-200 active:scale-95",
                        on ? "border-berry shadow-berry" : "border-border",
                      )}
                    >
                      <img
                        src={BASE_IMAGES[id]}
                        alt=""
                        className="size-14 food-shadow"
                        style={{ fontSize: "0.9rem" }}
                      />
                      <span className="mt-2 text-sm font-semibold leading-tight text-foreground">
                        {t(`base.${id}`)}
                      </span>
                      <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                        {t(`base.${id}.desc`)}
                      </span>
                      <span className="mt-2 text-xs font-bold text-berry">
                        {BASE_PRICES[id] === 0
                          ? t("build.included")
                          : `+ ${money(BASE_PRICES[id])}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-primary">
                {t("build.toppings.title")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{t("build.toppings.sub")}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {TOPPING_IDS.map((id) => {
                  const on = config.toppings.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleTopping(id)}
                      className={cn(
                        "relative grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-2xl border-2 bg-card p-3 text-start transition-all duration-200 active:scale-95",
                        on ? "border-berry bg-accent/50" : "border-border",
                      )}
                    >
                      <img
                        src={TOPPING_IMAGES[id]}
                        alt=""
                        className={cn(
                          "size-11 food-shadow transition-transform duration-300",
                          on && "-rotate-12 scale-110",
                        )}
                        style={{ fontSize: "0.8rem" }}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-tight text-foreground">
                          {t(`topping.${id}`)}
                        </span>
                        <span className="block text-xs font-medium text-berry">
                          + {money(TOPPING_PRICES[id])}
                        </span>
                      </span>
                      <span className="absolute -end-1.5 -top-1.5">
                        <SelectedMark on={on} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 3 && (
            <section>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-primary">
                {t("build.sauces.title")}
              </h1>
              <p className="mt-1 text-muted-foreground">{t("build.sauces.sub")}</p>
              <div className="mt-5 grid gap-3">
                {SAUCE_IDS.map((id) => {
                  const on = config.sauces.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleSauce(id)}
                      className={cn(
                        "grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-2xl border-2 bg-card p-3.5 text-start transition-all duration-200 active:scale-[0.98]",
                        on ? "border-berry bg-accent/50" : "border-border",
                      )}
                    >
                      <span
                        className={cn(
                          "size-11 shrink-0 rounded-full shadow-soft ring-4 ring-card",
                          SAUCE_SWATCH[id],
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-foreground">
                          {t(`sauce.${id}`)}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {t(`sauce.${id}.desc`)}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-bold text-berry">
                        + {money(SAUCE_PRICES[id])}
                      </span>
                      <SelectedMark on={on} />
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Price and navigation bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-card/95 px-5 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-muted-foreground">
              {t("build.total")} · {t("currency.note")}
            </p>
            <p className="font-display text-2xl font-semibold text-primary" data-testid="bowl-total">
              <span key={total} className="animate-price-bump">
                {money(total)}
              </span>
            </p>
          </div>
          {step > 1 && (
            <Button
              variant="soft"
              size="icon"
              className="size-12 shrink-0"
              aria-label={t("build.back")}
              onClick={() => goTo(step - 1)}
            >
              <ArrowLeft className="rtl:rotate-180" />
            </Button>
          )}
          {step < 3 ? (
            <Button variant="berry" className="h-12 shrink-0 px-7" onClick={() => goTo(step + 1)}>
              {t("build.next")}
              <ArrowRight className="rtl:rotate-180" />
            </Button>
          ) : (
            <Button variant="berry" className="h-12 shrink-0 px-6" onClick={addToCart}>
              <ShoppingBag />
              {t("build.add")}
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}
