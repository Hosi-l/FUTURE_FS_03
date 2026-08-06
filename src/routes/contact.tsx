import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Golden Bakery — Visit, Call or WhatsApp" },
      {
        name: "description",
        content:
          "Find Golden Bakery's address, phone, email, opening hours and WhatsApp. Open Monday to Saturday, 7:00 AM to 8:00 PM.",
      },
      { property: "og:title", content: "Contact Golden Bakery" },
      {
        property: "og:description",
        content: "Address, phone, WhatsApp and opening hours for Golden Bakery.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLang();

  const items = [
    { icon: Phone, label: t("Phone", "ስልክ"), value: "+251 900 000 000" },
    { icon: Mail, label: t("Email", "ኢሜይል"), value: "hello@goldenbakery.et" },
    { icon: MapPin, label: t("Address", "አድራሻ"), value: "Bole Road, Addis Ababa, Ethiopia" },
  ];

  return (
    <SiteLayout>
      <section className="bg-cream py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs tracking-[0.2em] text-accent uppercase">
            {t("Get in touch", "ያግኙን")}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold">{t("Contact", "ያግኙን")}</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            {items.map((i) => (
              <div
                key={i.label}
                className="flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/20">
                  <i.icon className="h-5 w-5 text-accent-foreground" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{i.label}</p>
                  <p className="text-sm text-muted-foreground">{i.value}</p>
                </div>
              </div>
            ))}

            <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-accent" />
                <p className="font-semibold">{t("Opening Hours", "የስራ ሰዓት")}</p>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <dt className="text-muted-foreground">{t("Monday – Saturday", "ሰኞ – ቅዳሜ")}</dt>
                  <dd className="font-medium">7:00 AM – 8:00 PM</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">{t("Sunday", "እሁድ")}</dt>
                  <dd className="font-medium">{t("Closed", "ዝግ")}</dd>
                </div>
              </dl>
            </div>

            <a
              href="https://wa.me/251900000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01]"
            >
              <MessageCircle className="h-4 w-4" />
              {t("Chat on WhatsApp", "በ WhatsApp ያናግሩን")}
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-border shadow-soft">
            <iframe
              title="Golden Bakery location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=38.72%2C8.98%2C38.82%2C9.04&layer=mapnik"
              className="h-full min-h-[420px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
