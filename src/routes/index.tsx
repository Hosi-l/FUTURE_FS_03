import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cake, HeartHandshake, Sparkles, Wheat, Clock, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ProductCard } from "@/components/product-card";
import { useLang } from "@/lib/i18n";
import { categories, products } from "@/lib/products";
import heroCake from "@/assets/hero-cake.jpg";
import bakeryInterior from "@/assets/bakery-interior.jpg";
import customCake from "@/assets/custom-cake.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Golden Bakery — Freshly Baked for Every Celebration" },
      {
        name: "description",
        content:
          "Golden Bakery is a local Ethiopian bakery offering fresh cakes, bread, pastries, desserts and custom celebration cakes. Order online.",
      },
      { property: "og:title", content: "Golden Bakery — Freshly Baked for Every Celebration" },
      {
        property: "og:description",
        content: "Fresh cakes, bread, pastries and custom cake orders from your local Ethiopian bakery.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, lang } = useLang();
  const featured = products.filter((p) => ["p1", "p3", "p9", "p11"].includes(p.id));

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroCake}
          alt="Ethiopian-style birthday cake on a bakery counter"
          width={1600}
          height={1104}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
        <div className="relative mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:py-36">
          <span className="fade-up inline-flex items-center gap-2 rounded-full border border-accent/40 bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            {t("Freshly Baked. Made for Every Celebration.", "ትኩስ ጋግረን። ለሁሉም በዓል የተሠራ።")}
          </span>
          <h1 className="fade-up mt-6 font-display text-4xl leading-tight font-semibold sm:text-6xl">
            {t("Freshly Baked for Every Celebration", "ለሁሉም በዓል ትኩስ ጋግረን")}
          </h1>
          <p className="fade-up mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t(
              "Delicious cakes, fresh bread, pastries, and desserts prepared for birthdays, celebrations, and everyday moments.",
              "ለልደት፣ ለበዓላትና ለዕለት ተዕለት ጊዜያት የሚዘጋጁ ጣፋጭ ኬኮች፣ ትኩስ ዳቦ፣ ፓስትሪና ጣፋጮች።",
            )}
          </p>
          <div className="fade-up mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              {t("Explore Products", "ምርቶችን ይመልከቱ")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/order-cake"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              {t("Order a Cake", "ኬክ ይዘዙ")}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("Featured", "የተመረጡ")}
          title={t("Featured Products", "የተመረጡ ምርቶች")}
          subtitle={t(
            "A small taste of what comes out of our ovens every day.",
            "በየቀኑ ከምድጃችን ከሚወጡት ጥቂቶቹ።",
          )}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("Categories", "ምድቦች")}
            title={t("Popular Categories", "ተወዳጅ ምድቦች")}
            subtitle={t("Tap a category to see everything inside.", "ምድብ ይንኩና ሁሉንም ይመልከቱ።")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/products"
                search={{ category: c.id }}
                className="card-hover group relative block overflow-hidden rounded-3xl"
              >
                <img
                  src={c.image}
                  alt={c.label}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-xs tracking-wide text-accent uppercase">{c.group}</p>
                  <p className="font-display text-lg font-semibold text-background">
                    {lang === "am" ? c.labelAm : c.label}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow={t("Why us", "ለምን እኛ")}
              title={t("Why Choose Golden Bakery", "ለምን ጎልደን ቤከሪ")}
            />
            <div className="mt-8 space-y-6">
              {[
                {
                  icon: Wheat,
                  en: "Fresh ingredients",
                  am: "ትኩስ ግብዓቶች",
                  d: "We bake daily with quality flour, butter and real fruit.",
                  dAm: "በየቀኑ በጥራት ዱቄት፣ ቅቤና ትኩስ ፍራፍሬ እንጋግራለን።",
                },
                {
                  icon: Cake,
                  en: "Custom designs",
                  am: "ልዩ ንድፎች",
                  d: "Tell us your theme, colors and message — we build the cake around it.",
                  dAm: "ጭብጥዎን፣ ቀለምዎንና መልዕክትዎን ይንገሩን — ኬኩን በዚያ መሠረት እንሠራለን።",
                },
                {
                  icon: HeartHandshake,
                  en: "Customer-focused service",
                  am: "ለደንበኛ ያተኮረ አገልግሎት",
                  d: "We confirm every order by phone before we start baking.",
                  dAm: "ከመጋገራችን በፊት እያንዳንዱን ትዕዛዝ በስልክ እናረጋግጣለን።",
                },
              ].map((f) => (
                <div key={f.en} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/20">
                    <f.icon className="h-5 w-5 text-accent-foreground" />
                  </span>
                  <div>
                    <p className="font-semibold">{lang === "am" ? f.am : f.en}</p>
                    <p className="text-sm text-muted-foreground">{lang === "am" ? f.dAm : f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <img
            src={bakeryInterior}
            alt="Golden Bakery interior with display cases of cakes and bread"
            loading="lazy"
            width={1400}
            height={900}
            className="rounded-[2rem] object-cover shadow-soft"
          />
        </div>
      </section>

      {/* Custom cake feature */}
      <section className="bg-cocoa py-20 text-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <img
            src={customCake}
            alt="Custom celebration cake with gold details"
            loading="lazy"
            width={900}
            height={700}
            className="rounded-[2rem] object-cover shadow-soft"
          />
          <div>
            <p className="text-xs tracking-[0.2em] text-accent uppercase">
              {t("Custom Cake Ordering", "ልዩ ኬክ ትዕዛዝ")}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              {t("Design your celebration cake", "የበዓል ኬክዎን ይንደፉ")}
            </h2>
            <p className="mt-4 max-w-lg text-sm/relaxed opacity-80">
              {t(
                "Choose the occasion, size, budget and the message you want written on top. Submit the request and our team calls you to confirm the details.",
                "በዓሉን፣ መጠኑን፣ በጀትዎንና በኬኩ ላይ የሚጻፈውን መልዕክት ይምረጡ። ጥያቄውን ካስገቡ በኋላ ቡድናችን ደውሎ ያረጋግጣል።",
              )}
            </p>
            <Link
              to="/order-cake"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              {t("Order Now", "አሁን ይዘዙ")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-border bg-card p-8 shadow-soft sm:grid-cols-3">
          <div className="flex gap-3">
            <Phone className="h-5 w-5 text-accent" />
            <div>
              <p className="font-semibold">{t("Call us", "ይደውሉልን")}</p>
              <p className="text-sm text-muted-foreground">+251 900 000 000</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Clock className="h-5 w-5 text-accent" />
            <div>
              <p className="font-semibold">{t("Opening hours", "የስራ ሰዓት")}</p>
              <p className="text-sm text-muted-foreground">Mon–Sat 7:00 AM – 8:00 PM</p>
            </div>
          </div>
          <div className="flex items-center sm:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-secondary"
            >
              {t("Contact page", "የመገናኛ ገጽ")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="text-xs tracking-[0.2em] text-accent uppercase">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
