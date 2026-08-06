import { Link } from "@tanstack/react-router";
import { Menu, X, Cake } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", en: "Home", am: "መነሻ" },
  { to: "/products", en: "Products", am: "ምርቶች" },
  { to: "/order-cake", en: "Order Cake", am: "ኬክ ይዘዙ" },
  { to: "/about", en: "About Us", am: "ስለ እኛ" },
  { to: "/contact", en: "Contact", am: "ያግኙን" },
] as const;

function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="relative flex items-center rounded-full border border-border bg-card p-1 text-xs font-semibold">
      <span
        className={cn(
          "absolute top-1 bottom-1 w-1/2 rounded-full bg-accent transition-transform duration-300",
          lang === "am" ? "translate-x-full" : "translate-x-0",
        )}
        style={{ left: "0.25rem", width: "calc(50% - 0.25rem)" }}
      />
      <button
        onClick={() => setLang("en")}
        className={cn(
          "relative z-10 w-12 rounded-full py-1 transition-colors",
          lang === "en" ? "text-accent-foreground" : "text-muted-foreground",
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLang("am")}
        className={cn(
          "relative z-10 w-12 rounded-full py-1 transition-colors",
          lang === "am" ? "text-accent-foreground" : "text-muted-foreground",
        )}
      >
        አማ
      </button>
    </div>
  );
}

export function SiteHeader() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/25 text-accent-foreground">
            <Cake className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold">Golden Bakery</span>
            <span className="block text-[11px] tracking-wide text-muted-foreground">
              {t("Freshly Baked. Made for Every Celebration.", "ትኩስ ጋግረን። ለሁሉም በዓል።")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-accent/20 text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {lang === "am" ? item.am : item.en}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Link
            to="/order-cake"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            {t("Order Now", "አሁን ይዘዙ")}
          </Link>
          <button
            className="rounded-full border border-border p-2 lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-card px-4 py-3 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
            >
              {lang === "am" ? item.am : item.en}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
