import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { useLang } from "@/lib/i18n";
import bakeryInterior from "@/assets/bakery-interior.jpg";
import bread from "@/assets/bread.jpg";
import { Award, Cake, HeartHandshake, Wheat } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Golden Bakery — Local Ethiopian Bakery" },
      {
        name: "description",
        content:
          "Golden Bakery is a local Ethiopian bakery providing fresh cakes, bread, pastries, desserts and customized cakes for birthdays and special occasions.",
      },
      { property: "og:title", content: "About Golden Bakery" },
      {
        property: "og:description",
        content: "Fresh ingredients, quality baking, custom designs and customer-focused service.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, lang } = useLang();

  const values = [
    {
      icon: Wheat,
      en: "Fresh ingredients",
      am: "ትኩስ ግብዓቶች",
      d: "Flour, butter, eggs and fruit sourced fresh and used the same week.",
      dAm: "ዱቄት፣ ቅቤ፣ እንቁላልና ፍራፍሬ ትኩስ ሆነው ይገዛሉ በዚያው ሳምንት ይጠቀማሉ።",
    },
    {
      icon: Award,
      en: "Quality baking",
      am: "ጥራት ያለው አጋገር",
      d: "Small batches baked through the day so nothing sits on the shelf.",
      dAm: "በቀኑ ውስጥ በትንሽ መጠን ስለሚጋገር በመደርደሪያ ላይ አይቆይም።",
    },
    {
      icon: Cake,
      en: "Custom designs",
      am: "ልዩ ንድፎች",
      d: "Birthday, graduation, wedding and anniversary cakes made to your brief.",
      dAm: "የልደት፣ የምረቃ፣ የሠርግና የዓመት በዓል ኬኮች እንደ ፍላጎትዎ።",
    },
    {
      icon: HeartHandshake,
      en: "Customer-focused service",
      am: "ለደንበኛ ያተኮረ አገልግሎት",
      d: "Every request is confirmed by phone before baking begins.",
      dAm: "ከመጋገር በፊት እያንዳንዱ ጥያቄ በስልክ ይረጋገጣል።",
    },
  ];

  return (
    <SiteLayout>
      <section className="bg-cream py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs tracking-[0.2em] text-accent uppercase">{t("Our Story", "ታሪካችን")}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold">{t("About Us", "ስለ እኛ")}</h1>
          <p className="mt-4 text-sm/relaxed text-muted-foreground">
            {t(
              "Golden Bakery is a local Ethiopian bakery providing fresh cakes, bread, pastries, desserts and customized cakes for birthdays and special occasions. We started as a small neighborhood shop and still bake the same way — in small batches, every single morning.",
              "ጎልደን ቤከሪ ትኩስ ኬክ፣ ዳቦ፣ ፓስትሪ፣ ጣፋጮችና ለልደትና ለልዩ አጋጣሚዎች የተዘጋጁ ልዩ ኬኮች የሚያቀርብ የአካባቢው ኢትዮጵያዊ ዳቦ ቤት ነው። እንደ ትንሽ የሠፈር ሱቅ ጀምረን ዛሬም በየጠዋቱ በተመሳሳይ መንገድ እንጋግራለን።",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <img
            src={bakeryInterior}
            alt="Golden Bakery display cases"
            loading="lazy"
            width={1400}
            height={900}
            className="h-full rounded-[2rem] object-cover shadow-soft"
          />
          <img
            src={bread}
            alt="Fresh bread on bakery shelves"
            loading="lazy"
            width={900}
            height={700}
            className="h-full rounded-[2rem] object-cover shadow-soft"
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.en}
              className="card-hover rounded-3xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20">
                <v.icon className="h-5 w-5 text-accent-foreground" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {lang === "am" ? v.am : v.en}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{lang === "am" ? v.dAm : v.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
