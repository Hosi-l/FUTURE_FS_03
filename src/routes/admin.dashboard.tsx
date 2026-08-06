import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Boxes,
  Cake,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { ORDER_STATUSES, useAdminProducts, useOrders, type Order, type OrderStatus } from "@/lib/orders-store";
import { categories, type CategoryId } from "@/lib/products";
import { cn } from "@/lib/utils";
import placeholderImg from "@/assets/custom-cake.jpg";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Golden Bakery Admin" },
      { name: "description", content: "Manage Golden Bakery orders, products and customers." },
      { property: "og:title", content: "Dashboard — Golden Bakery Admin" },
      { property: "og:description", content: "Internal management dashboard for Golden Bakery." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboard,
});

type Tab = "dashboard" | "orders" | "products" | "customers" | "settings";

const navItems: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "products", label: "Products", icon: Package },
  { id: "customers", label: "Customers", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Preparing: "bg-purple-100 text-purple-800",
  Ready: "bg-teal-100 text-teal-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-rose-100 text-rose-800",
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem("gb-admin") !== "1") {
      navigate({ to: "/admin" });
    } else {
      setReady(true);
    }
  }, [navigate]);

  const logout = () => {
    window.localStorage.removeItem("gb-admin");
    navigate({ to: "/admin" });
  };

  if (!ready) return null;

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-sidebar p-4 text-sidebar-foreground md:flex">
        <div className="flex items-center gap-2 px-2 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-primary/25">
            <Cake className="h-4 w-4 text-sidebar-primary" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold">Golden Bakery</p>
            <p className="text-[11px] opacity-70">Admin Panel</p>
          </div>
        </div>
        <nav className="mt-6 flex-1 space-y-1">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                tab === n.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "hover:bg-sidebar-accent",
              )}
            >
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <button
          onClick={logout}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </aside>

      <div className="flex-1">
        <header className="sticky top-0 z-10 border-b border-border bg-card/90 px-4 py-3 backdrop-blur sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-display text-xl font-semibold capitalize">{tab}</h1>
            <button
              onClick={logout}
              className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold md:hidden"
            >
              Logout
            </button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto md:hidden">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap",
                  tab === n.id ? "border-transparent bg-primary text-primary-foreground" : "border-border",
                )}
              >
                {n.label}
              </button>
            ))}
          </div>
        </header>

        <div className="p-4 sm:p-8">
          {tab === "dashboard" && <OverviewTab onGoToOrders={() => setTab("orders")} />}
          {tab === "orders" && <OrdersTab />}
          {tab === "products" && <ProductsTab />}
          {tab === "customers" && <CustomersTab />}
          {tab === "settings" && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ onGoToOrders }: { onGoToOrders: () => void }) {
  const { orders } = useOrders();
  const { items } = useAdminProducts();

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ClipboardList },
    {
      label: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: Boxes,
    },
    {
      label: "Completed Orders",
      value: orders.filter((o) => o.status === "Completed").length,
      icon: CheckCircle2,
    },
    { label: "Products Available", value: items.length, icon: Package },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <s.icon className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-display text-3xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-semibold">Recent Orders</h2>
          <button onClick={onGoToOrders} className="text-sm font-semibold text-accent-foreground">
            View all
          </button>
        </div>
        <Table
          head={["Reference", "Customer", "Occasion", "Pickup", "Status"]}
          rows={orders.slice(0, 5).map((o) => [
            o.reference,
            o.fullName,
            o.occasion,
            o.pickupDate,
            <StatusBadge key={o.id} status={o.status} />,
          ])}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", statusStyles[status])}>
      {status}
    </span>
  );
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-secondary/60 text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-5 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border hover:bg-secondary/40">
              {r.map((cell, j) => (
                <td key={j} className="px-5 py-3.5 align-middle">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={head.length} className="px-5 py-10 text-center text-muted-foreground">
                Nothing here yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function OrdersTab() {
  const { orders, updateStatus, remove } = useOrders();
  const [selected, setSelected] = useState<Order | null>(null);
  const [filter, setFilter] = useState<OrderStatus | "All">("All");
  const shown = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(["All", ...ORDER_STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold",
              filter === s ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <Table
          head={["Customer", "Phone", "Cake", "Occasion", "Budget", "Pickup", "Status", "Actions"]}
          rows={shown.map((o) => [
            <div key="n">
              <p className="font-medium">{o.fullName}</p>
              <p className="text-xs text-muted-foreground">{o.reference}</p>
            </div>,
            o.phone,
            `${o.cakeType} · ${o.cakeSize}`,
            o.occasion,
            o.budget,
            o.pickupDate,
            <select
              key="s"
              value={o.status}
              onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold"
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>,
            <div key="a" className="flex gap-2">
              <button
                onClick={() => setSelected(o)}
                className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold hover:bg-secondary"
              >
                View
              </button>
              {o.status === "Pending" && (
                <button
                  onClick={() => updateStatus(o.id, "Confirmed")}
                  className="rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground"
                >
                  Confirm
                </button>
              )}
              <button
                onClick={() => remove(o.id)}
                aria-label="Delete order"
                className="rounded-lg border border-border p-1.5 text-destructive hover:bg-secondary"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>,
          ])}
        />
      </div>

      {selected && (
        <Modal title={`Order ${selected.reference}`} onClose={() => setSelected(null)}>
          <dl className="space-y-3 text-sm">
            {[
              ["Customer", selected.fullName],
              ["Phone", selected.phone],
              ["Occasion", selected.occasion],
              ["Cake type", selected.cakeType],
              ["Cake size", selected.cakeSize],
              ["Budget", selected.budget],
              ["Pickup date", selected.pickupDate],
              ["Message on cake", selected.cakeMessage || "—"],
              ["Notes", selected.notes || "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-border pb-2">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}
    </div>
  );
}

function ProductsTab() {
  const { items, add, update, remove } = useAdminProducts();
  const [editing, setEditing] = useState<null | "new" | string>(null);
  const current = typeof editing === "string" && editing !== "new" ? items.find((i) => i.id === editing) : null;

  const onSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const priceValue = Number(f.get("priceValue") ?? 0);
    const payload = {
      id: current?.id ?? crypto.randomUUID(),
      name: String(f.get("name") ?? "").trim(),
      nameAm: String(f.get("nameAm") ?? "").trim(),
      description: String(f.get("description") ?? "").trim(),
      descriptionAm: String(f.get("descriptionAm") ?? "").trim(),
      priceValue,
      price: `${priceValue.toLocaleString()} ETB`,
      category: String(f.get("category") ?? "birthday-cakes") as CategoryId,
      image: String(f.get("image") ?? "").trim() || current?.image || placeholderImg,
    };
    if (current) update(payload);
    else add(payload);
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <Table
          head={["Product", "Category", "Price", "Actions"]}
          rows={items.map((p) => [
            <div key="p" className="flex items-center gap-3">
              <img src={p.image} alt={p.name} className="h-11 w-11 rounded-lg object-cover" />
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="max-w-xs truncate text-xs text-muted-foreground">{p.description}</p>
              </div>
            </div>,
            categories.find((c) => c.id === p.category)?.label ?? p.category,
            p.price,
            <div key="a" className="flex gap-2">
              <button
                onClick={() => setEditing(p.id)}
                className="rounded-lg border border-border p-1.5 hover:bg-secondary"
                aria-label="Edit product"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => remove(p.id)}
                className="rounded-lg border border-border p-1.5 text-destructive hover:bg-secondary"
                aria-label="Delete product"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>,
          ])}
        />
      </div>

      {editing && (
        <Modal title={current ? "Edit product" : "Add product"} onClose={() => setEditing(null)}>
          <form onSubmit={onSave} className="space-y-4 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Name (EN)" name="name" defaultValue={current?.name} required />
              <AdminField label="Name (አማ)" name="nameAm" defaultValue={current?.nameAm} />
              <AdminField
                label="Description (EN)"
                name="description"
                defaultValue={current?.description}
              />
              <AdminField
                label="Description (አማ)"
                name="descriptionAm"
                defaultValue={current?.descriptionAm}
              />
              <AdminField
                label="Price (ETB)"
                name="priceValue"
                type="number"
                defaultValue={current ? String(current.priceValue) : ""}
                required
              />
              <label className="block">
                <span className="font-medium">Category</span>
                <select
                  name="category"
                  defaultValue={current?.category ?? "birthday-cakes"}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <AdminField
              label="Image URL (optional)"
              name="image"
              defaultValue={current?.image}
              placeholder="https://..."
            />
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Save product
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function AdminField({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | undefined;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? ""}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}

function CustomersTab() {
  const { orders } = useOrders();
  const map = new Map<string, { name: string; phone: string; count: number; last: string }>();
  for (const o of orders) {
    const existing = map.get(o.phone);
    if (existing) {
      existing.count += 1;
      if (o.pickupDate > existing.last) existing.last = o.pickupDate;
    } else {
      map.set(o.phone, { name: o.fullName, phone: o.phone, count: 1, last: o.pickupDate });
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card shadow-soft">
      <Table
        head={["Customer", "Phone", "Orders", "Last pickup"]}
        rows={[...map.values()].map((c) => [c.name, c.phone, c.count, c.last])}
      />
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="grid max-w-3xl gap-5">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="font-display text-lg font-semibold">Bakery details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <AdminField label="Business name" name="business" defaultValue="Golden Bakery" />
          <AdminField label="Phone" name="phone" defaultValue="+251 900 000 000" />
          <AdminField label="Email" name="email" defaultValue="hello@goldenbakery.et" />
          <AdminField label="Address" name="address" defaultValue="Bole Road, Addis Ababa" />
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="font-display text-lg font-semibold">Opening hours</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Monday – Saturday: 7:00 AM – 8:00 PM · Sunday: Closed
        </p>
      </div>
    </div>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4">
      <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-secondary">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
