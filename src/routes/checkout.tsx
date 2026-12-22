import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Banknote, CreditCard, Loader2, Lock, Wand2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { OrderLines, Totals } from "@/components/OrderLines";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart, type Customer } from "@/lib/cart";
import { useI18n, type TKey } from "@/lib/i18n";
import { cartTotals } from "@/lib/menu";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Acai House (Demo)" },
      { name: "description", content: "Demo checkout for Acai House. No real payment is taken." },
      { property: "og:title", content: "Checkout — Acai House (Demo)" },
      {
        property: "og:description",
        content: "Demo checkout for Acai House. No real payment is taken.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

type TextField = Exclude<keyof Customer, "payment">;

const EMPTY: Customer = {
  name: "",
  phone: "",
  email: "",
  area: "",
  street: "",
  building: "",
  apartment: "",
  notes: "",
  payment: "cash",
};

const REQUIRED: TextField[] = ["name", "phone", "area", "street", "building"];

function CheckoutPage() {
  const { t, money } = useI18n();
  const { items, placeOrder } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<Customer>(EMPTY);
  const [errors, setErrors] = useState<TextField[]>([]);
  const [placing, setPlacing] = useState(false);
  const totals = cartTotals(items);

  useEffect(() => {
    if (!placing) return;
    // Short pause so the demo feels like a real order being sent.
    const timer = window.setTimeout(() => {
      placeOrder(form);
      void navigate({ to: "/confirmation" });
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [placing, form, placeOrder, navigate]);

  const set = (field: TextField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => prev.filter((f) => f !== field));
  };

  const fillDemo = () => {
    setForm((prev) => ({
      ...prev,
      name: t("demo.name"),
      phone: t("demo.phone"),
      email: t("demo.email"),
      area: t("demo.area"),
      street: t("demo.street"),
      building: t("demo.building"),
      apartment: t("demo.apartment"),
      notes: t("demo.notes"),
    }));
    setErrors([]);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const missing = REQUIRED.filter((field) => form[field].trim() === "");
    setErrors(missing);
    const first = missing[0];
    if (first) {
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setPlacing(true);
  };

  if (items.length === 0 && !placing) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-primary">
          {t("cart.empty.title")}
        </h1>
        <p className="mt-2 text-muted-foreground">{t("cart.empty.text")}</p>
        <Button asChild variant="berry" size="xl" className="mt-8 w-full">
          <Link to="/build">{t("home.cta")}</Link>
        </Button>
      </main>
    );
  }

  const field = (
    name: TextField,
    label: TKey,
    props: { type?: string; inputMode?: "tel" | "email" | "text"; autoComplete?: string } = {},
  ) => {
    const invalid = errors.includes(name);
    return (
      <div>
        <Label htmlFor={`field-${name}`} className="text-xs font-semibold text-muted-foreground">
          {t(label)}
        </Label>
        <Input
          id={`field-${name}`}
          value={form[name]}
          onChange={(e) => set(name, e.target.value)}
          aria-invalid={invalid}
          dir={name === "phone" || name === "email" ? "ltr" : undefined}
          className={cn(
            "mt-1.5 h-12 rounded-xl bg-background text-base",
            (name === "phone" || name === "email") && "rtl:text-end",
            invalid && "border-destructive",
          )}
          {...props}
        />
        {invalid && <p className="mt-1 text-xs text-destructive">{t("checkout.required")}</p>}
      </div>
    );
  };

  const payments = [
    { id: "cash" as const, icon: Banknote, label: t("pay.cash") },
    { id: "card" as const, icon: CreditCard, label: t("pay.card") },
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 pb-36 pt-4 sm:px-6">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {t("checkout.back")}
      </Link>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-primary">
        {t("checkout.title")}
      </h1>

      <form id="checkout-form" onSubmit={submit} noValidate className="mt-5 space-y-4">
        <section className="animate-fade-up rounded-3xl border border-border bg-card p-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 className="truncate font-display text-xl font-semibold text-primary">
              {t("checkout.contact")}
            </h2>
            <Button type="button" variant="soft" size="sm" className="h-9 px-3.5" onClick={fillDemo}>
              <Wand2 />
              {t("checkout.fillDemo")}
            </Button>
          </div>
          <div className="mt-4 space-y-4">
            {field("name", "checkout.name", { autoComplete: "name" })}
            {field("phone", "checkout.phone", { type: "tel", inputMode: "tel" })}
            {field("email", "checkout.email", { type: "email", inputMode: "email" })}
          </div>
        </section>

        <section
          className="animate-fade-up rounded-3xl border border-border bg-card p-5"
          style={{ animationDelay: "80ms" }}
        >
          <h2 className="font-display text-xl font-semibold text-primary">
            {t("checkout.address")}
          </h2>
          <div className="mt-4 space-y-4">
            {field("area", "checkout.area")}
            {field("street", "checkout.street")}
            <div className="grid grid-cols-2 gap-3">
              {field("building", "checkout.building")}
              {field("apartment", "checkout.apartment")}
            </div>
            <div>
              <Label htmlFor="field-notes" className="text-xs font-semibold text-muted-foreground">
                {t("checkout.notes")}
              </Label>
              <Textarea
                id="field-notes"
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={2}
                className="mt-1.5 rounded-xl bg-background text-base"
              />
            </div>
          </div>
        </section>

        <section
          className="animate-fade-up rounded-3xl border border-border bg-card p-5"
          style={{ animationDelay: "160ms" }}
        >
          <h2 className="font-display text-xl font-semibold text-primary">
            {t("checkout.payment")}
          </h2>
          <div className="mt-4 grid gap-3" role="radiogroup" aria-label={t("checkout.payment")}>
            {payments.map(({ id, icon: Icon, label }) => {
              const on = form.payment === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setForm((prev) => ({ ...prev, payment: id }))}
                  className={cn(
                    "grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 p-3.5 text-start transition-all active:scale-[0.98]",
                    on ? "border-berry bg-accent/50" : "border-border bg-background",
                  )}
                >
                  <Icon className="size-5 text-primary" />
                  <span className="truncate text-sm font-semibold">{label}</span>
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full border-2",
                      on ? "border-berry" : "border-input",
                    )}
                  >
                    <span
                      className={cn(
                        "size-2.5 rounded-full bg-berry transition-transform",
                        on ? "scale-100" : "scale-0",
                      )}
                    />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3.5 shrink-0" />
            {t("checkout.payNote")}
          </p>
        </section>

        <section
          className="animate-fade-up rounded-3xl border border-border bg-card p-5"
          style={{ animationDelay: "240ms" }}
        >
          <h2 className="font-display text-xl font-semibold text-primary">
            {t("checkout.summary")}
          </h2>
          <OrderLines items={items} />
          <div className="mt-2">
            <Totals {...totals} />
          </div>
        </section>
      </form>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-card/95 px-5 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md">
        <Button
          type="submit"
          form="checkout-form"
          variant="berry"
          size="xl"
          disabled={placing}
          className="mx-auto flex w-full max-w-2xl disabled:opacity-90"
        >
          {placing ? (
            <>
              <Loader2 className="animate-spin" />
              {t("checkout.placing")}
            </>
          ) : (
            <>
              {t("checkout.place")} · {money(totals.total)}
            </>
          )}
        </Button>
      </div>
    </main>
  );
}
