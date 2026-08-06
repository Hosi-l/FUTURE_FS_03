import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { lang, t } = useLang();

  return (
    <article className="card-hover group overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={900}
          height={700}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-5">
        <h3 className="font-display text-lg font-semibold">
          {lang === "am" ? product.nameAm : product.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {lang === "am" ? product.descriptionAm : product.description}
        </p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-semibold text-accent-foreground">{product.price}</span>
          <Link
            to="/order-cake"
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Order", "ይዘዙ")}
          </Link>
        </div>
      </div>
    </article>
  );
}
