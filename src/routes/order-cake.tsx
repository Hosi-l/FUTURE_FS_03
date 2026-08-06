import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/site-layout";
import { useLang } from "@/lib/i18n";
import { createOrder } from "@/lib/orders-store";

export const Route = createFileRoute("/order-cake")({
  head: () => ({
    meta: [
      { title: "Order a Custom Cake — Golden Bakery" },
      {
        name: "description",
        content:
          "Request a custom cake from Golden Bakery. Choose occasion, cake type, size, budget, pickup date and the message written on the cake.",
      },
      { property: "og:title", content: "Order a Custom Cake — Golden Bakery" },
      {
        property: "og:description",
        content: "Submit a custom cake request and we will call you to confirm.",
      },
    ],
  }),
  component: OrderCakePage,
});

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(25),
  occasion: z.string().min(1, "Select an occasion"),
  cakeType: z.string().trim().min(1, "Select a cake type").max(60),
  cakeSize: z.string().trim().min(1, "Select a cake size").max(60),
  budget: z.string().min(1, "Select a budget range"),
  pickupDate: z.string().min(1, "Choose a pickup date"),
  cakeMessage: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

function OrderCakePage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const map: Record<string, string> = {};
      for (const issue of parsed.error.issues) map[String(issue.path[0])] = issue.message;
      setErrors(map);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const order = createOrder(parsed.data);
    navigate({ to: "/order-confirmation", search: { ref: order.reference } });
  };

  const occasions = ["Birthday", "Graduation", "Wedding", "Anniversary", "Other"];
  const cakeTypes = ["Vanilla", "Chocolate", "Red Velvet", "Fruit", "Black Forest", "Custom"];
  const sizes = ["Small (0.5 kg)", "Medium (1 kg)", "Large (2 kg)", "Extra Large (3 kg+)"];
  const budgets = [
    "600 - 800 ETB",
    "800 - 1,200 ETB",
    "1,200 - 2,000 ETB",
    "2,000 - 3,500 ETB",
    "3,500+ ETB",
  ];

  return (
    <SiteLayout>
      <section className="bg-cream py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs tracking-[0.2em] text-accent uppercase">
            {t("Custom Order", "ልዩ ትዕዛዝ")}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold">
            {t("Order Cake", "ኬክ ይዘዙ")}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "Fill in the details and our team will call you to confirm your order.",
              "ዝርዝሮቹን ይሙሉ፤ ቡድናችን ደውሎ ትዕዛዝዎን ያረጋግጣል።",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={`${t("Full Name", "ሙሉ ስም")} / ሙሉ ስም`} error={errors["fullName"]}>
              <input name="fullName" className={fieldClass} placeholder="Abebe Kebede" />
            </Field>
            <Field label={`${t("Phone Number", "ስልክ ቁጥር")} / ስልክ ቁጥር`} error={errors["phone"]}>
              <input name="phone" className={fieldClass} placeholder="+251 9.. ... ..." />
            </Field>
            <Field label={t("Occasion", "አጋጣሚ")} error={errors["occasion"]}>
              <select name="occasion" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  {t("Select occasion", "አጋጣሚ ይምረጡ")}
                </option>
                {occasions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field label={t("Cake Type", "የኬክ ዓይነት")} error={errors["cakeType"]}>
              <select name="cakeType" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  {t("Select cake type", "የኬክ ዓይነት ይምረጡ")}
                </option>
                {cakeTypes.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field label={t("Cake Size", "የኬክ መጠን")} error={errors["cakeSize"]}>
              <select name="cakeSize" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  {t("Select size", "መጠን ይምረጡ")}
                </option>
                {sizes.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field label={t("Budget Range (ETB)", "የበጀት መጠን (ብር)")} error={errors["budget"]}>
              <select name="budget" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  {t("Select budget", "በጀት ይምረጡ")}
                </option>
                {budgets.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label={t("Preferred Pickup Date", "የመውሰጃ ቀን")} error={errors["pickupDate"]}>
            <input type="date" name="pickupDate" className={fieldClass} />
          </Field>

          <Field
            label={`${t("Message to Write on Cake", "በኬኩ ላይ የሚፃፍ መልዕክት")} / በኬኩ ላይ የሚፃፍ መልዕክት`}
            error={errors["cakeMessage"]}
          >
            <input name="cakeMessage" maxLength={120} className={fieldClass} placeholder="Happy Birthday!" />
          </Field>

          <Field label={t("Additional Notes", "ተጨማሪ ማስታወሻ")} error={errors["notes"]}>
            <textarea name="notes" rows={4} maxLength={600} className={fieldClass} />
          </Field>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {t("Submit Order", "ትዕዛዝ ያስገቡ")}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
