import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Leaf, Plus, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";

import bowlBerry from "@/assets/bowl-berry.jpg";
import bowlChoco from "@/assets/bowl-choco.jpg";
import bowlTropical from "@/assets/bowl-tropical.jpg";
import heroImage from "@/assets/hero.jpg";
import { TOPPING_IMAGES } from "@/components/BowlPreview";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { bowlPrice, PRESETS, TOPPING_IDS, type PresetId } from "@/lib/menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acai House — Build Your Own Acai Bowl (Demo)" },
      {
        name: "description",
        content:
          "Build your own acai bowl with fresh fruit, granola and sauces. A fictional ordering demo by HM.websites.",
      },
      { property: "og:title", content: "Acai House — Build Your Own Acai Bowl (Demo)" },
      {
        property: "og:description",
        content:
          "Build your own acai bowl with fresh fruit, granola and sauces. A fictional ordering demo by HM.websites.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SIGNATURES: { id: PresetId; image: string }[] = [
  { id: "berry", image: bowlBerry },
  { id: "tropical", image: bowlTropical },
  { id: "choco", image: bowlChoco },
];

function Index() {
  const { t, money } = useI18n();
  const { addItem } = useCart();

  const steps = [
    { title: t("how.1.title"), text: t("how.1.text") },
    { title: t("how.2.title"), text: t("how.2.text") },
    { title: t("how.3.title"), text: t("how.3.text") },
  ];

  return (
    <main className="overflow-x-clip">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-12 pt-8 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pb-20 lg:pt-16">
        <div>
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground">
            <Sparkles className="size-3.5" />
            {t("home.eyebrow")}
          </p>
          <h1
            className="animate-fade-up mt-4 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-primary sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {t("home.title")}
          </h1>
          <p
            className="animate-fade-up mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {t("home.subtitle")}
          </p>
          <div
            className="animate-fade-up mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Button asChild variant="berry" size="xl" className="w-full sm:w-auto">
              <Link to="/build">
                {t("home.cta")}
                <ArrowRight className="rtl:rotate-180" />
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl" className="w-full sm:w-auto">
              <a href="#signature">{t("home.secondary")}</a>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up relative" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/5] lg:aspect-[4/5]">
            <img
              src={heroImage}
              alt={t("home.heroAlt")}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
          <div className="absolute start-4 top-4 flex items-center gap-2 rounded-full bg-card/90 px-3.5 py-2 text-xs font-semibold text-primary shadow-soft backdrop-blur-md">
            <Clock className="size-3.5 text-berry" />
            {t("home.badge.time")}
          </div>
          <div className="absolute bottom-4 end-4 flex items-center gap-2 rounded-full bg-primary/90 px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-soft backdrop-blur-md">
            <Leaf className="size-3.5" />
            {t("home.badge.fresh")}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6">
        <dl className="grid grid-cols-3 divide-x divide-border rounded-3xl border border-border bg-card py-5 text-center shadow-soft rtl:divide-x-reverse">
          {[
            { value: t("home.stat.timeValue"), label: t("home.stat.time") },
            { value: t("home.stat.freshValue"), label: t("home.stat.fresh") },
            { value: t("home.stat.ratingValue"), label: t("home.stat.rating"), star: true },
          ].map((stat) => (
            <div key={stat.label} className="px-2">
              <dd className="flex items-center justify-center gap-1 font-display text-2xl font-semibold text-primary">
                {stat.value}
                {stat.star && <Star className="size-4 fill-sauce-honey text-sauce-honey" />}
              </dd>
              <dt className="mt-1 text-[11px] font-medium text-muted-foreground sm:text-sm">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          {t("how.title")}
        </h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 sm:flex-col"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-berry font-display text-lg font-semibold text-berry-foreground">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Signature bowls */}
      <section id="signature" className="scroll-mt-20 bg-secondary/60 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {t("sig.title")}
          </h2>
          <p className="mt-2 text-muted-foreground">{t("sig.subtitle")}</p>
        </div>
        <div className="mx-auto mt-6 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-6">
          {SIGNATURES.map(({ id, image }) => {
            const name = t(`sig.${id}.name`);
            return (
              <article
                key={id}
                className="w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl border border-border bg-card shadow-soft sm:w-auto"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                    <h3 className="truncate font-display text-xl font-semibold text-primary">
                      {name}
                    </h3>
                    <span className="shrink-0 font-semibold text-berry">
                      {money(bowlPrice(PRESETS[id]))}
                    </span>
                  </div>
                  <p className="mt-1 min-h-10 text-sm text-muted-foreground">{t(`sig.${id}.desc`)}</p>
                  <Button
                    variant="soft"
                    className="mt-3 h-11 w-full"
                    onClick={() => {
                      addItem(PRESETS[id]);
                      toast.success(t("sig.added", { name }));
                    }}
                  >
                    <Plus />
                    {t("sig.add")}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ingredients */}
      <section className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-6 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          {t("ing.title")}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">{t("ing.text")}</p>
        <ul className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-6">
          {TOPPING_IDS.map((id, i) => (
            <li key={id} className="flex flex-col items-center gap-2">
              <img
                src={TOPPING_IMAGES[id]}
                alt=""
                loading="lazy"
                className="animate-float-soft size-16 food-shadow sm:size-20"
                style={{
                  ["--rot" as string]: `${(i % 2 === 0 ? -1 : 1) * 8}deg`,
                  animationDelay: `${i * -0.8}s`,
                  fontSize: "1rem",
                }}
              />
              <span className="text-sm font-medium text-foreground">{t(`topping.${id}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-6">
        <div className="rounded-[2rem] bg-gradient-berry px-6 py-10 text-center text-berry-foreground shadow-berry sm:py-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("cta.title")}
          </h2>
          <p className="mt-2 opacity-85">{t("cta.text")}</p>
          <Button
            asChild
            size="xl"
            className="mt-6 rounded-full bg-background font-semibold text-primary hover:bg-background/90"
          >
            <Link to="/build">
              {t("home.cta")}
              <ArrowRight className="rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-8 text-center text-xs leading-relaxed text-muted-foreground">
        <p className="mx-auto max-w-md">{t("footer.demo")}</p>
        <p className="mt-1">{t("footer.prices")}</p>
      </footer>
    </main>
  );
}
