import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { ProductCard } from "@/components/product-card";
import { useLang } from "@/lib/i18n";
import { categories, type CategoryId, type Product } from "@/lib/products";
import { useAdminProducts } from "@/lib/orders-store";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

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

function AddProductDialog() {
  const { t } = useLang();
  const { add } = useAdminProducts();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    nameAm: "",
    description: "",
    descriptionAm: "",
    price: "",
    category: "birthday-cakes" as CategoryId,
    image: "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: crypto.randomUUID(),
      name: form.name,
      nameAm: form.nameAm || form.name,
      description: form.description,
      descriptionAm: form.descriptionAm || form.description,
      price: form.price,
      priceValue: Number(form.price.replace(/[^\d.]/g, "")) || 0,
      category: form.category,
      image: form.image,
    };
    add(product);
    toast.success(t("Product added", "ምርት ታክሏል"));
    setOpen(false);
    setForm({
      name: "",
      nameAm: "",
      description: "",
      descriptionAm: "",
      price: "",
      category: "birthday-cakes",
      image: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full">
          <Plus className="h-4 w-4" />
          {t("Add", "ጨምር")}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{t("Add a product", "ምርት ጨምር")}</DialogTitle>
          <DialogDescription>
            {t(
              "Fill in the details and paste an image URL for the product photo.",
              "ዝርዝሮቹን ይሙሉና የምርቱን ፎቶ አድራሻ (URL) ያስገቡ።",
            )}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="p-name">{t("Name (English)", "ስም (እንግሊዝኛ)")}</Label>
              <Input
                id="p-name"
                required
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-name-am">{t("Name (Amharic)", "ስም (አማርኛ)")}</Label>
              <Input
                id="p-name-am"
                value={form.nameAm}
                onChange={(e) => set("nameAm", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-desc">{t("Description (English)", "መግለጫ (እንግሊዝኛ)")}</Label>
            <Textarea
              id="p-desc"
              required
              rows={2}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-desc-am">{t("Description (Amharic)", "መግለጫ (አማርኛ)")}</Label>
            <Textarea
              id="p-desc-am"
              rows={2}
              value={form.descriptionAm}
              onChange={(e) => set("descriptionAm", e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="p-price">{t("Price", "ዋጋ")}</Label>
              <Input
                id="p-price"
                required
                placeholder="From 600 ETB"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-cat">{t("Category", "ምድብ")}</Label>
              <select
                id="p-cat"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-image">{t("Image URL", "የፎቶ አድራሻ (URL)")}</Label>
            <Input
              id="p-image"
              required
              type="url"
              placeholder="https://..."
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
            />
            {form.image && (
              <img
                src={form.image}
                alt=""
                className="h-32 w-full rounded-xl border border-border object-cover"
              />
            )}
          </div>
          <DialogFooter>
            <Button type="submit" className="rounded-full">
              {t("Add product", "ምርት ጨምር")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ProductsPage() {
  const { category } = Route.useSearch();
  const { lang, t } = useLang();
  const { items } = useAdminProducts();
  const active = (category ?? "all") as CategoryId | "all";
  const shown = active === "all" ? items : items.filter((p) => p.category === active);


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

        <div className="mt-6 flex justify-center">
          <AddProductDialog />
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
