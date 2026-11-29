import { ArrowRight, BrainCircuit, Cpu, Nfc, PawPrint, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { publishedProducts } from "@/data/products";

const icons: Record<string, typeof Cpu> = {
  "comodorfid-otel-envanter": Nfc,
  "suru-yonetim-sistemi": PawPrint,
  "hks-yonetim-paneli": ShoppingBasket,
  hotalyze: BrainCircuit,
};

/** Kendi geliştirdiğimiz ürünlerin vitrini */
export function ProductsGrid({
  title = "Kendi geliştirdiğimiz yazılım ürünleri",
  lead = "Sahada çalışan, yerinde kurulan ve ihtiyacınıza göre uyarlanan ürünler. Her birini kendi verinizle ücretsiz deneyin.",
  exclude,
  headingId = "urunler",
}: {
  title?: string;
  lead?: string;
  exclude?: string;
  headingId?: string;
}) {
  const list = publishedProducts().filter((p) => p.brand === "Comodo Teknoloji" && p.slug !== exclude);
  if (!list.length) return null;
  return (
    <section aria-labelledby={headingId} className="container-page py-20">
      <SectionHeading id={headingId} eyebrow="Ürünlerimiz" title={title} lead={lead} />
      <Stagger as="ul" className="mt-10 grid gap-5 md:grid-cols-2" stagger={0.07}>
        {list.map((p) => {
          const Icon = icons[p.slug] ?? Cpu;
          return (
            <StaggerItem as="li" key={p.slug}>
              <Link
                href={`/urunler/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/60"
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-xl border border-border bg-surface-2">
                    <Icon className="size-6 text-accent" aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{p.category}</p>
                    <h3 className="text-xl font-bold">{p.shortName ?? p.name}</h3>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-muted">{p.excerpt ?? p.oneLiner}</p>
                {p.specs && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.specs.slice(0, 4).map((s) => (
                      <li key={s} className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                  İncele, amortismanı hesapla <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
