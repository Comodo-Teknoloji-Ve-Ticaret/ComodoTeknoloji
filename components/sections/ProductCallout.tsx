import { ArrowRight, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { publishedProducts } from "@/data/products";

/** Çözüm sayfasında ilgili kendi ürünümüzü öne çıkaran kutu */
export function ProductCallout({ slugs = [] }: { slugs?: string[] }) {
  const list = publishedProducts().filter((p) => slugs.includes(p.slug) && p.brand === "Comodo Teknoloji");
  if (!list.length) return null;
  return (
    <section aria-label="Bu çözüm için ürünümüz" className="container-page pt-12">
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <Link
            key={p.slug}
            href={`/urunler/${p.slug}`}
            className="group flex flex-col gap-3 rounded-2xl border border-accent/40 bg-surface p-6 transition-colors hover:border-accent sm:flex-row sm:items-center"
          >
            <BadgeCheck className="size-8 shrink-0 text-accent" aria-hidden />
            <div className="flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Kendi geliştirdiğimiz ürün</p>
              <p className="mt-1 text-lg font-bold">{p.shortName ?? p.name}</p>
              <p className="mt-1 text-sm text-muted">{p.excerpt ?? p.oneLiner}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
              Ürünü incele <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
