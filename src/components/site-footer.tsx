import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="mt-24 border-t border-border bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl">Golden Bakery</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {t(
              "A local Ethiopian bakery serving fresh cakes, bread, pastries and custom celebration orders.",
              "ትኩስ ኬክ፣ ዳቦ፣ ፓስትሪና ልዩ ትዕዛዝ ኬኮች የምናቀርብ የአካባቢው ኢትዮጵያዊ ዳቦ ቤት።",
            )}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide uppercase">
            {t("Quick Links", "ፈጣን አገናኞች")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/products" className="hover:text-foreground">
                {t("Products", "ምርቶች")}
              </Link>
            </li>
            <li>
              <Link to="/order-cake" className="hover:text-foreground">
                {t("Order Cake", "ኬክ ይዘዙ")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-foreground">
                {t("About Us", "ስለ እኛ")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">
                {t("Contact", "ያግኙን")}
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-foreground">
                {t("Admin Login", "የአስተዳዳሪ መግቢያ")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide uppercase">{t("Visit Us", "ይጎብኙን")}</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" /> Bole Road, Addis Ababa
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-accent" /> +251 900 000 000
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-accent" /> hello@goldenbakery.et
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 text-accent" /> Mon–Sat 7:00 AM – 8:00 PM
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Golden Bakery. {t("All rights reserved.", "መብቱ በህግ የተጠበቀ ነው።")}
      </div>
    </footer>
  );
}
