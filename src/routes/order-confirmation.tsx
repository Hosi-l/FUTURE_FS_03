import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { SiteLayout } from "@/components/site-layout";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/order-confirmation")({
  validateSearch: z.object({ ref: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Order Received — Golden Bakery" },
      {
        name: "description",
        content:
          "Your custom cake request has been received. Golden Bakery will contact you shortly to confirm the order.",
      },
      { property: "og:title", content: "Order Received — Golden Bakery" },
      {
        property: "og:description",
        content: "Thank you for your cake order. We will call you to confirm.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { ref } = Route.useSearch();
  const { t } = useLang();

  return (
    <SiteLayout>
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/25">
          <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-semibold">
          {t("Thank you for your order!", "ስለ ትዕዛዝዎ እናመሰግናለን!")}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t(
            "We have received your custom cake request. Our team will contact you by phone to confirm the details.",
            "የልዩ ኬክ ጥያቄዎን ተቀብለናል። ቡድናችን ዝርዝሩን ለማረጋገጥ በስልክ ያገኝዎታል።",
          )}
        </p>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {t("Order Reference", "የትዕዛዝ ቁጥር")}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-accent-foreground">
            {ref ?? "GB-000000"}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/products"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            {t("Continue browsing", "መመልከትዎን ይቀጥሉ")}
          </Link>
          <Link to="/" className="rounded-full border border-border px-6 py-3 text-sm font-semibold">
            {t("Back home", "ወደ መነሻ")}
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
