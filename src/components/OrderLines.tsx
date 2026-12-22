import { BowlPreview } from "@/components/BowlPreview";
import type { CartItem } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { bowlPrice, type BowlConfig } from "@/lib/menu";

export function useBowlText() {
  const { t } = useI18n();
  return (config: BowlConfig) => {
    const extras = [
      ...config.toppings.map((id) => t(`topping.${id}`)),
      ...config.sauces.map((id) => t(`sauce.${id}`)),
    ];
    return {
      title: t("cart.bowl", { size: t(`size.${config.size}`) }),
      details: [t(`base.${config.base}`), ...(extras.length > 0 ? extras : [t("cart.noExtras")])].join(
        " · ",
      ),
    };
  };
}

/** Compact read-only list of bowls, used on checkout and confirmation. */
export function OrderLines({ items }: { items: CartItem[] }) {
  const { money } = useI18n();
  const bowlText = useBowlText();

  return (
    <ul className="divide-y divide-border">
      {items.map((item) => {
        const text = bowlText(item.config);
        return (
          <li
            key={item.id}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3"
          >
            <BowlPreview config={item.config} label={text.title} still className="w-14 shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {item.quantity} × {text.title}
              </p>
              <p className="line-clamp-2 text-xs text-muted-foreground">{text.details}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-primary">
              {money(bowlPrice(item.config) * item.quantity)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function Totals({
  subtotal,
  delivery,
  total,
}: {
  subtotal: number;
  delivery: number;
  total: number;
}) {
  const { t, money } = useI18n();
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between text-muted-foreground">
        <dt>{t("cart.subtotal")}</dt>
        <dd>{money(subtotal)}</dd>
      </div>
      <div className="flex justify-between text-muted-foreground">
        <dt>{t("cart.delivery")}</dt>
        <dd>{money(delivery)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-border pt-3">
        <dt className="font-semibold text-foreground">{t("cart.total")}</dt>
        <dd className="font-display text-2xl font-semibold text-primary" data-testid="order-total">
          {money(total)}
        </dd>
      </div>
    </dl>
  );
}
