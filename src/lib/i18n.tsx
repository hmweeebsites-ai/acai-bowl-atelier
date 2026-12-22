import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "ar";

const en = {
  "brand": "Acai House",
  "demo": "Demo",
  "nav.cart": "Cart",
  "nav.home": "Acai House home",
  "lang.switch": "العربية",
  "lang.switchLabel": "Switch to Arabic",
  "currency.note": "Demo prices",

  "home.eyebrow": "Fresh açaí, made your way",
  "home.title": "Your perfect bowl, built in a minute.",
  "home.subtitle":
    "Thick, frosty açaí layered with real fruit, crunchy granola and a silky drizzle. Design it exactly how you like it.",
  "home.cta": "Build Your Bowl",
  "home.secondary": "Signature bowls",
  "home.badge.time": "Ready in 25 min",
  "home.badge.fresh": "Blended to order",
  "home.stat.time": "Average delivery",
  "home.stat.timeValue": "25 min",
  "home.stat.fresh": "Fresh toppings",
  "home.stat.freshValue": "6",
  "home.stat.rating": "Demo rating",
  "home.stat.ratingValue": "4.9",
  "home.heroAlt": "Açaí bowl topped with strawberries, banana, blueberries, mango and granola",

  "how.title": "Three steps to your bowl",
  "how.1.title": "Pick your size",
  "how.1.text": "Small, medium or large. Every bowl is blended fresh.",
  "how.2.title": "Add base and toppings",
  "how.2.text": "Watch your bowl come together as you tap.",
  "how.3.title": "Drizzle and enjoy",
  "how.3.text": "Finish with a sauce and we bring it to your door.",

  "sig.title": "Signature bowls",
  "sig.subtitle": "Short on time? Start with a house favourite.",
  "sig.berry.name": "Berry Crush",
  "sig.berry.desc": "Strawberries, blueberries, granola and honey.",
  "sig.tropical.name": "Tropical Sunrise",
  "sig.tropical.desc": "Mango, banana, granola and honey.",
  "sig.choco.name": "Choco Crunch",
  "sig.choco.desc": "Banana, nuts, granola, chocolate and peanut butter.",
  "sig.add": "Add to cart",
  "sig.added": "{name} added to your cart",
  "sig.view": "View cart",

  "ing.title": "Real fruit. Nothing fake.",
  "ing.text": "Six fresh toppings and three silky sauces, ready to pile on.",

  "cta.title": "Ready to build yours?",
  "cta.text": "It takes less than a minute.",

  "footer.demo":
    "Acai House is a fictional brand. This is a demo website by HM.websites. No real orders, payments or deliveries are made.",
  "footer.prices": "All prices shown are fictional demo prices.",

  "build.step": "Step {n} of 3",
  "build.steps.size": "Size",
  "build.steps.toppings": "Base & toppings",
  "build.steps.sauces": "Sauces",
  "build.size.title": "Choose your size",
  "build.size.sub": "How hungry are you?",
  "build.base.title": "Choose your base",
  "build.toppings.title": "Add toppings",
  "build.toppings.sub": "Pick as many as you like.",
  "build.sauces.title": "Finish with a drizzle",
  "build.sauces.sub": "Optional, but highly recommended.",
  "build.total": "Your bowl",
  "build.next": "Next",
  "build.back": "Back",
  "build.add": "Add to cart",
  "build.added": "Your bowl is in the cart",
  "build.included": "Included",
  "build.previewAlt": "Live preview of your bowl",
  "build.summary.none": "No toppings yet",
  "unit.ml": "ml",

  "size.small": "Small",
  "size.medium": "Medium",
  "size.large": "Large",
  "base.classic": "Classic Açaí",
  "base.classic.desc": "Deep, rich and pure",
  "base.pitaya": "Pink Pitaya",
  "base.pitaya.desc": "Açaí with dragon fruit",
  "base.coconut": "Coconut Açaí",
  "base.coconut.desc": "Creamy and mellow",
  "topping.strawberries": "Strawberries",
  "topping.banana": "Banana",
  "topping.blueberries": "Blueberries",
  "topping.mango": "Mango",
  "topping.granola": "Granola",
  "topping.nuts": "Nuts",
  "sauce.chocolate": "Chocolate",
  "sauce.chocolate.desc": "Warm dark chocolate",
  "sauce.honey": "Honey",
  "sauce.honey.desc": "Golden wildflower honey",
  "sauce.peanut": "Peanut butter",
  "sauce.peanut.desc": "Smooth roasted peanut",

  "cart.title": "Your cart",
  "cart.empty.title": "Your cart is empty",
  "cart.empty.text": "Build your first bowl and it will show up here.",
  "cart.bowl": "{size} bowl",
  "cart.noExtras": "No extras",
  "cart.subtotal": "Subtotal",
  "cart.delivery": "Delivery",
  "cart.total": "Total",
  "cart.checkout": "Checkout",
  "cart.addAnother": "Add another bowl",
  "cart.remove": "Remove bowl",
  "cart.increase": "Increase quantity",
  "cart.decrease": "Decrease quantity",

  "checkout.title": "Checkout",
  "checkout.back": "Back to cart",
  "checkout.contact": "Your details",
  "checkout.fillDemo": "Fill demo details",
  "checkout.name": "Full name",
  "checkout.phone": "Phone number",
  "checkout.email": "Email (optional)",
  "checkout.address": "Delivery address",
  "checkout.area": "Area",
  "checkout.street": "Street",
  "checkout.building": "Building or villa",
  "checkout.apartment": "Apartment or floor (optional)",
  "checkout.notes": "Notes for the rider (optional)",
  "checkout.payment": "Payment",
  "pay.cash": "Cash on delivery",
  "pay.card": "Card on delivery",
  "checkout.payNote": "Demo only. No payment is taken.",
  "checkout.summary": "Order summary",
  "checkout.place": "Place demo order",
  "checkout.placing": "Placing your order…",
  "checkout.required": "Please fill in this field",

  "confirm.title": "Order confirmed!",
  "confirm.text": "Thank you, {name}. We are getting your bowl ready.",
  "confirm.number": "Order number",
  "confirm.eta": "Estimated delivery",
  "confirm.etaValue": "25–35 min",
  "confirm.deliverTo": "Delivering to",
  "confirm.status.confirmed": "Confirmed",
  "confirm.status.preparing": "Preparing",
  "confirm.status.onway": "On the way",
  "confirm.status.delivered": "Delivered",
  "confirm.again": "Order another bowl",
  "confirm.home": "Back to home",
  "confirm.demo": "This is a demo confirmation. No real order was placed.",
  "confirm.none.title": "No recent order",
  "confirm.none.text": "Build a bowl and place a demo order to see the confirmation.",

  "demo.name": "Layla Hassan",
  "demo.phone": "+971 50 000 0000",
  "demo.email": "layla@example.com",
  "demo.area": "Palm Garden District",
  "demo.street": "Berry Street 12",
  "demo.building": "Plum Tower",
  "demo.apartment": "Apartment 804",
  "demo.notes": "Please ring the bell.",
};

export type TKey = keyof typeof en;

const ar: Record<TKey, string> = {
  "brand": "Acai House",
  "demo": "تجريبي",
  "nav.cart": "السلة",
  "nav.home": "الصفحة الرئيسية",
  "lang.switch": "English",
  "lang.switchLabel": "التبديل إلى الإنجليزية",
  "currency.note": "أسعار تجريبية",

  "home.eyebrow": "أساي طازج على ذوقك",
  "home.title": "وعاؤك المثالي، جاهز في دقيقة.",
  "home.subtitle":
    "أساي كثيف ومثلّج مع فواكه طازجة وجرانولا مقرمشة ولمسة صوص ناعمة. صمّمه كما تحب تماماً.",
  "home.cta": "اصنع وعاءك",
  "home.secondary": "الأوعية المميزة",
  "home.badge.time": "جاهز خلال 25 دقيقة",
  "home.badge.fresh": "يُحضَّر عند الطلب",
  "home.stat.time": "متوسط التوصيل",
  "home.stat.timeValue": "25 دقيقة",
  "home.stat.fresh": "إضافات طازجة",
  "home.stat.freshValue": "6",
  "home.stat.rating": "تقييم تجريبي",
  "home.stat.ratingValue": "4.9",
  "home.heroAlt": "وعاء أساي مع الفراولة والموز والتوت الأزرق والمانجو والجرانولا",

  "how.title": "ثلاث خطوات إلى وعائك",
  "how.1.title": "اختر الحجم",
  "how.1.text": "صغير، وسط أو كبير. كل وعاء يُحضَّر طازجاً.",
  "how.2.title": "أضف القاعدة والإضافات",
  "how.2.text": "شاهد وعاءك يكتمل مع كل لمسة.",
  "how.3.title": "أضف الصوص واستمتع",
  "how.3.text": "اختم بالصوص ونوصله إلى بابك.",

  "sig.title": "الأوعية المميزة",
  "sig.subtitle": "مستعجل؟ ابدأ بأحد خياراتنا المفضلة.",
  "sig.berry.name": "بيري كرَش",
  "sig.berry.desc": "فراولة، توت أزرق، جرانولا وعسل.",
  "sig.tropical.name": "شروق استوائي",
  "sig.tropical.desc": "مانجو، موز، جرانولا وعسل.",
  "sig.choco.name": "شوكو كرانش",
  "sig.choco.desc": "موز، مكسرات، جرانولا، شوكولاتة وزبدة الفول السوداني.",
  "sig.add": "أضف إلى السلة",
  "sig.added": "تمت إضافة {name} إلى سلتك",
  "sig.view": "عرض السلة",

  "ing.title": "فواكه حقيقية. لا شيء مصطنع.",
  "ing.text": "ست إضافات طازجة وثلاثة أنواع من الصوص بانتظارك.",

  "cta.title": "جاهز لتصنع وعاءك؟",
  "cta.text": "الأمر يستغرق أقل من دقيقة.",

  "footer.demo":
    "Acai House علامة تجارية خيالية. هذا موقع تجريبي من HM.websites. لا توجد طلبات أو مدفوعات أو توصيل حقيقي.",
  "footer.prices": "جميع الأسعار المعروضة أسعار تجريبية خيالية.",

  "build.step": "الخطوة {n} من 3",
  "build.steps.size": "الحجم",
  "build.steps.toppings": "القاعدة والإضافات",
  "build.steps.sauces": "الصوص",
  "build.size.title": "اختر الحجم",
  "build.size.sub": "ما مدى جوعك؟",
  "build.base.title": "اختر القاعدة",
  "build.toppings.title": "أضف الإضافات",
  "build.toppings.sub": "اختر ما تشاء.",
  "build.sauces.title": "اختم بلمسة صوص",
  "build.sauces.sub": "اختياري، لكننا ننصح به.",
  "build.total": "وعاؤك",
  "build.next": "التالي",
  "build.back": "رجوع",
  "build.add": "أضف إلى السلة",
  "build.added": "وعاؤك أصبح في السلة",
  "build.included": "مشمول",
  "build.previewAlt": "معاينة مباشرة لوعائك",
  "build.summary.none": "لا إضافات بعد",
  "unit.ml": "مل",

  "size.small": "صغير",
  "size.medium": "وسط",
  "size.large": "كبير",
  "base.classic": "أساي كلاسيك",
  "base.classic.desc": "غني وعميق ونقي",
  "base.pitaya": "بيتايا وردي",
  "base.pitaya.desc": "أساي مع فاكهة التنين",
  "base.coconut": "أساي جوز الهند",
  "base.coconut.desc": "كريمي وناعم",
  "topping.strawberries": "فراولة",
  "topping.banana": "موز",
  "topping.blueberries": "توت أزرق",
  "topping.mango": "مانجو",
  "topping.granola": "جرانولا",
  "topping.nuts": "مكسرات",
  "sauce.chocolate": "شوكولاتة",
  "sauce.chocolate.desc": "شوكولاتة داكنة دافئة",
  "sauce.honey": "عسل",
  "sauce.honey.desc": "عسل زهور ذهبي",
  "sauce.peanut": "زبدة الفول السوداني",
  "sauce.peanut.desc": "فول سوداني محمّص ناعم",

  "cart.title": "سلتك",
  "cart.empty.title": "سلتك فارغة",
  "cart.empty.text": "اصنع وعاءك الأول وسيظهر هنا.",
  "cart.bowl": "وعاء {size}",
  "cart.noExtras": "بدون إضافات",
  "cart.subtotal": "المجموع الفرعي",
  "cart.delivery": "التوصيل",
  "cart.total": "الإجمالي",
  "cart.checkout": "إتمام الطلب",
  "cart.addAnother": "أضف وعاءً آخر",
  "cart.remove": "حذف الوعاء",
  "cart.increase": "زيادة الكمية",
  "cart.decrease": "تقليل الكمية",

  "checkout.title": "إتمام الطلب",
  "checkout.back": "العودة إلى السلة",
  "checkout.contact": "بياناتك",
  "checkout.fillDemo": "تعبئة بيانات تجريبية",
  "checkout.name": "الاسم الكامل",
  "checkout.phone": "رقم الهاتف",
  "checkout.email": "البريد الإلكتروني (اختياري)",
  "checkout.address": "عنوان التوصيل",
  "checkout.area": "المنطقة",
  "checkout.street": "الشارع",
  "checkout.building": "المبنى أو الفيلا",
  "checkout.apartment": "الشقة أو الطابق (اختياري)",
  "checkout.notes": "ملاحظات للمندوب (اختياري)",
  "checkout.payment": "الدفع",
  "pay.cash": "الدفع نقداً عند الاستلام",
  "pay.card": "الدفع بالبطاقة عند الاستلام",
  "checkout.payNote": "للعرض فقط. لن يتم تحصيل أي مبلغ.",
  "checkout.summary": "ملخص الطلب",
  "checkout.place": "تأكيد الطلب التجريبي",
  "checkout.placing": "جارٍ إرسال طلبك…",
  "checkout.required": "يرجى تعبئة هذا الحقل",

  "confirm.title": "تم تأكيد الطلب!",
  "confirm.text": "شكراً لك، {name}. نحضّر وعاءك الآن.",
  "confirm.number": "رقم الطلب",
  "confirm.eta": "وقت التوصيل المتوقع",
  "confirm.etaValue": "25–35 دقيقة",
  "confirm.deliverTo": "التوصيل إلى",
  "confirm.status.confirmed": "تم التأكيد",
  "confirm.status.preparing": "قيد التحضير",
  "confirm.status.onway": "في الطريق",
  "confirm.status.delivered": "تم التوصيل",
  "confirm.again": "اطلب وعاءً آخر",
  "confirm.home": "العودة إلى الرئيسية",
  "confirm.demo": "هذا تأكيد تجريبي. لم يتم إرسال أي طلب حقيقي.",
  "confirm.none.title": "لا يوجد طلب حديث",
  "confirm.none.text": "اصنع وعاءً وأكّد طلباً تجريبياً لترى صفحة التأكيد.",

  "demo.name": "ليلى حسن",
  "demo.phone": "+971 50 000 0000",
  "demo.email": "layla@example.com",
  "demo.area": "حي حدائق النخيل",
  "demo.street": "شارع التوت 12",
  "demo.building": "برج البرقوق",
  "demo.apartment": "شقة 804",
  "demo.notes": "يرجى قرع الجرس.",
};

const dictionaries: Record<Lang, Record<TKey, string>> = { en, ar };

interface I18nValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  toggle: () => void;
  t: (key: TKey, vars?: Record<string, string | number>) => string;
  money: (amount: number) => string;
}

const I18nContext = createContext<I18nValue | null>(null);
const STORAGE_KEY = "acai-house-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "ar") setLang("ar");
    } catch {
      // Keep English when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "ar" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Not saved; the switch still works for this visit.
      }
      return next;
    });
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = dictionaries[lang];
    return {
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      toggle,
      t: (key, vars) => {
        let text = dict[key];
        if (vars) {
          for (const [name, v] of Object.entries(vars)) text = text.replace(`{${name}}`, String(v));
        }
        return text;
      },
      money: (amount) => (lang === "ar" ? `${amount} د.إ` : `AED ${amount}`),
    };
  }, [lang, toggle]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}
