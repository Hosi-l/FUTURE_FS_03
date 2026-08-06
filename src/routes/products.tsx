import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { SiteLayout } from "@/components/site-layout";
import { ProductCard } from "@/components/product-card";
import { useLang } from "@/lib/i18n";
import { categories, products, type CategoryId } from "@/lib/products";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: z.string().optional(),
});

export const Route = createFileRoute("/products")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Products — Cakes, Bread & Pastries | Golden Bakery" },
      {
        name: "description",
        content:
          "Browse Golden Bakery products: birthday cakes, custom cakes, sliced cakes, fresh bread, pastries, tiramisu cups, chocolates and soft drinks with ETB prices.",
      },
      { property: "og:title", content: "Products — Golden Bakery" },
      {
        property: "og:description",
        content: "Cakes, bread, pastries and desserts with prices in Ethiopian Birr.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const { lang, t } = useLang();
  const active = (category ?? "all") as CategoryId | "all";
  const shown = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <SiteLayout>
      <section className="bg-cream py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.2em] text-accent uppercase">
            {t("Our Menu", "ምናሌያችን")}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold">{t("Products", "ምርቶች")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            {t(
              "Everything we bake, with prices in Ethiopian Birr.",
              "የምንጋግረው ሁሉ፣ ዋጋው በኢትዮጵያ ብር።",
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            to="/products"
            search={{}}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === "all"
                ? "border-transparent bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary",
            )}
          >
            {t("All", "ሁሉም")}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/products"
              search={{ category: c.id }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === c.id
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-secondary",
              )}
            >
              {lang === "am" ? c.labelAm : c.label}
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {shown.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            {t("No products in this category yet.", "በዚህ ምድብ ውስጥ ገና ምርት የለም።")}
          </p>
        )}
      </div>
    </SiteLayout>
  );
}
