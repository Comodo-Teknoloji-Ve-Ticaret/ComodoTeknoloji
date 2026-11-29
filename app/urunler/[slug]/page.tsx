import { AlertCircle, CheckCircle2, Layers, MessageCircle, MonitorPlay, Receipt, Sparkles, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { DataTable } from "@/components/sections/DataTable";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { QaSections } from "@/components/sections/QaSections";
import { QuickContact } from "@/components/sections/QuickContact";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PaybackCalculator } from "@/components/tools/PaybackCalculator";
import { Button } from "@/components/ui/button";
import { getProduct, products } from "@/data/products";
import { sectors } from "@/data/sectors";
import { getAllPosts } from "@/lib/content";
import { solutionLinks } from "@/lib/links";
import { breadcrumbSchema, faqSchema, graph, productSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, whatsappLink } from "@/lib/site";
import { formatTRY } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: p.metaTitle,
    description: p.metaDescription,
    path: `/urunler/${p.slug}`,
    noindex: p.status !== "published",
  });
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const url = absoluteUrl(`/urunler/${p.slug}`);
  const crumbs = [
    { name: "Ürünler", href: "/urunler" },
    { name: p.shortName ?? p.name, href: `/urunler/${p.slug}` },
  ];
  const price = p.pricing.priceRange
    ? `${formatTRY(p.pricing.priceRange.min)} – ${formatTRY(p.pricing.priceRange.max)}`
    : p.pricing.startingPrice
      ? `${formatTRY(p.pricing.startingPrice)}'den başlayan fiyatlarla`
      : "Fiyat, işletmenize göre teklifle belirlenir";
  const posts = getAllPosts().filter((x) => p.relatedPosts?.includes(x.slug));
  const waText = `Merhaba, ${p.name} hakkında bilgi ve demo almak istiyorum.`;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ url, name: p.h1 ?? p.name, description: p.metaDescription, about: `${url}#product`, dateModified: p.updatedAt }),
          productSchema(p),
          faqSchema(p.faqs, url),
          breadcrumbSchema(crumbs),
        )}
      />

      {p.status !== "published" && (
        <div className="bg-amber/15 py-2 text-center text-sm text-amber">
          Taslak ürün sayfası — [DOLDURULACAK] alanları üretici kaynaklarından doldurulana kadar indekslenmez.
        </div>
      )}

      <PageHero
        crumbs={crumbs}
        eyebrow={`${p.brand} · ${p.category}`}
        title={p.h1 ?? p.name}
        definition={p.oneLiner}
        updatedAt={p.updatedAt}
        aside={<LeadForm source={`urun:${p.slug}`} title={`${p.shortName ?? p.name} için demo ve teklif`} cta="Demo Talep Et" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={`/ucretsiz-kesif?urun=${p.slug}`}>
              <MonitorPlay /> Ücretsiz Demo İste
            </Link>
          </Button>
          <Button asChild size="lg" variant="whatsapp">
            <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp
            </a>
          </Button>
          {p.roi && (
            <Button asChild size="lg" variant="secondary">
              <a href="#amortisman">Amortismanı hesapla</a>
            </Button>
          )}
        </div>
        {p.specs && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Teknik özet">
            {p.specs.map((s) => (
              <li key={s} className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                {s}
              </li>
            ))}
          </ul>
        )}
      </PageHero>

      {/* Önce / sonra: problemi görünür kılar */}
      {p.beforeAfter ? (
        <section aria-labelledby="once-sonra" className="container-page py-16">
          <SectionHeading id="once-sonra" eyebrow="Neden?" title={`${p.shortName ?? p.name} öncesi ve sonrası`} />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Bugün</p>
              <ul className="mt-4 space-y-3">
                {p.beforeAfter.before.map((b) => (
                  <li key={b} className="flex gap-3 text-fg/85">
                    <X className="mt-0.5 size-5 shrink-0 text-red-500" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="rounded-2xl border border-accent/40 bg-surface p-6 shadow-[0_0_0_1px_var(--accent)_inset]">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{p.shortName ?? p.name} ile</p>
              <ul className="mt-4 space-y-3">
                {p.beforeAfter.after.map((a) => (
                  <li key={a} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ) : (
        <section aria-labelledby="problemler" className="container-page py-12">
          <h2 id="problemler" className="text-[length:var(--text-h3)]">
            Çözdüğü problemler
          </h2>
          <Stagger className="mt-6 grid gap-4 md:grid-cols-3">
            {p.problems.map((x, i) => (
              <StaggerItem key={i} as="article" className="rounded-2xl border border-border bg-surface p-5">
                <AlertCircle className="size-5 text-amber" aria-hidden />
                <h3 className="mt-3 font-semibold">{x.title}</h3>
                <p className="mt-2 text-sm text-muted">{x.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Kazanımlar */}
      {p.benefits && (
        <section aria-labelledby="kazanimlar" className="container-page py-12">
          <SectionHeading id="kazanimlar" eyebrow="Avantajlar" title="İşletmenize ne kazandırır?" />
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.benefits.map((b) => (
              <StaggerItem key={b.title} as="article" className="rounded-2xl border border-border bg-surface p-6">
                <Sparkles className="size-5 text-accent" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted">{b.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <section aria-labelledby="kimler-icin" className="container-page py-10">
        <h2 id="kimler-icin" className="text-[length:var(--text-h3)]">
          Kimler için?
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.audience.map((a) => {
            const sector = sectors.find((s) => a.toLowerCase().includes(s.name.split(" ")[0].toLowerCase()));
            return (
              <li key={a}>
                {sector ? (
                  <Link href={`/sektorler/${sector.slug}`} className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm hover:border-accent/50">
                    {a}
                  </Link>
                ) : (
                  <span className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm">{a}</span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Risk tersine çevirme: demo / pilot teklifi */}
      {p.demoOffer && (
        <section aria-labelledby="demo-teklif" className="container-page py-10">
          <div className="relative overflow-hidden rounded-3xl border border-accent/40 bg-surface p-8 sm:p-10">
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Risksiz başlangıç</p>
                <h2 id="demo-teklif" className="mt-3 text-[length:var(--text-h3)]">
                  {p.demoOffer.title}
                </h2>
                <p className="mt-3 text-fg/80">{p.demoOffer.text}</p>
              </div>
              <div className="grid gap-3">
                <Button asChild size="lg">
                  <Link href={`/ucretsiz-kesif?urun=${p.slug}`}>{p.demoOffer.cta}</Link>
                </Button>
                <QuickContact location={`urun_${p.slug}_demo`} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modüller */}
      {p.modules && (
        <section aria-labelledby="moduller" className="container-page py-16">
          <SectionHeading id="moduller" eyebrow="Modüller" title={`${p.shortName ?? p.name} modülleri`} />
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.modules.map((m) => (
              <StaggerItem key={m.title} as="article" className="rounded-2xl border border-border bg-surface p-6">
                <Layers className="size-5 text-accent" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm text-muted">{m.text}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {m.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {p.platforms && (
        <section aria-labelledby="platformlar" className="container-page py-12">
          <SectionHeading id="platformlar" eyebrow="Platformlar" title="Ofiste, sahada, telefonda: aynı veri" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.platforms.map((x) => (
              <Reveal key={x.title} className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-semibold">{x.title}</h3>
                <p className="mt-2 text-sm text-muted">{x.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Amortisman hesaplayıcı */}
      {p.roi && (
        <section aria-labelledby="amortisman-baslik" id="amortisman" className="container-page scroll-mt-24 py-16">
          <SectionHeading
            id="amortisman-baslik"
            eyebrow="Amortisman"
            title={`${p.shortName ?? p.name} kendini ne kadar sürede öder?`}
            lead="Kendi rakamlarınızla hesaplayın: elle yapılan işin ve kaybın maliyeti, yatırımı kaç ayda geri getirir?"
          />
          <div className="mt-8">
            <PaybackCalculator product={p.name} config={p.roi} />
          </div>
        </section>
      )}

      {p.sections && (
        <section className="container-page py-12">
          <QaSections sections={p.sections} />
        </section>
      )}

      <section aria-labelledby="ozellikler" className="container-page py-12">
        <SectionHeading id="ozellikler" eyebrow="Özellikler" title={p.features.caption} />
        <Reveal className="mt-8">
          <DataTable table={p.features} />
        </Reveal>
      </section>

      <section aria-labelledby="karsilastirma" className="container-page py-12">
        <SectionHeading id="karsilastirma" eyebrow="Karşılaştırma" title={p.comparison.caption} />
        <Reveal className="mt-8">
          <DataTable table={p.comparison} highlightCol={p.comparison.head.length - 1} />
        </Reveal>
      </section>

      <section aria-labelledby="lisans" className="container-page grid gap-8 py-12 lg:grid-cols-2">
        <Reveal className="rounded-2xl border border-border bg-surface p-6">
          <Receipt className="size-6 text-accent" aria-hidden />
          <h2 id="lisans" className="mt-4 text-[length:var(--text-h3)]">
            Lisans ve fiyat
          </h2>
          <p className="mt-3 text-muted">{p.pricing.model}</p>
          <p className="mt-4 text-2xl font-bold">{price}</p>
          <h3 className="mt-6 font-semibold">Fiyatı belirleyen unsurlar</h3>
          <ul className="mt-3 space-y-2">
            {p.pricing.factors.map((f) => (
              <li key={f} className="flex gap-2.5 text-muted">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {f}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-[length:var(--text-h3)]">Kurulum süreci</h2>
          <ol className="mt-5 space-y-4">
            {p.setupSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/50 font-mono text-xs text-accent">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{s.title}</span>
                  <span className="text-sm text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section aria-labelledby="neden-biz" className="container-page py-12">
        <h2 id="neden-biz" className="text-[length:var(--text-h3)]">
          Neden Comodo Teknoloji?
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.whyUs.map((w) => (
            <li key={w} className="flex gap-3 rounded-2xl border border-border bg-surface p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {w}
            </li>
          ))}
        </ul>
      </section>

      <Faq faqs={p.faqs} title={`${p.shortName ?? p.name} hakkında sık sorulanlar`} />

      <section className="container-page py-12">
        <div className="mx-auto grid max-w-4xl gap-6 rounded-3xl border border-border bg-surface p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[length:var(--text-h3)]">Kendi verinizle görün</h2>
            <p className="mt-2 text-muted">Demo için arayın ya da WhatsApp&apos;tan yazın; işletmenize uygun kurguyu 24 saat içinde paylaşalım.</p>
          </div>
          <QuickContact location={`urun_${p.slug}_alt`} />
        </div>
      </section>

      {p.sources.length > 0 && (
        <section aria-label="Kaynaklar" className="container-page pb-8 text-sm text-muted">
          <p className="font-semibold text-fg">Kaynaklar</p>
          <ul className="mt-2 list-disc pl-5">
            {p.sources.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                    {s.label}
                  </a>
                ) : (
                  s.label
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <RelatedLinks
        groups={[
          { title: "İlgili çözümler", links: solutionLinks(p.relatedSolutions) },
          { title: "Rehberler", links: posts.map((x) => ({ label: x.title, href: `/bilgi-bankasi/${x.slug}` })) },
          {
            title: "Diğer ürünlerimiz",
            links: products.filter((x) => x.status === "published" && x.slug !== p.slug).map((x) => ({ label: x.shortName ?? x.name, href: `/urunler/${x.slug}` })),
          },
        ]}
      />
    </>
  );
}
