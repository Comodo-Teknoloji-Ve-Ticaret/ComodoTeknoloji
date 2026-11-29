import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductsGrid } from "@/components/sections/ProductsGrid";
import { QuickContact } from "@/components/sections/QuickContact";
import { publishedProducts } from "@/data/products";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Yazılım Ürünlerimiz: RFID, Sürü Yönetimi, HKS ve Otel İtibar",
  description:
    "Comodo Teknoloji'nin geliştirdiği ürünler: ComodoRFID otel envanter, Sürü Yönetim Sistemi, HKS Yönetim Paneli ve Hotalyze. Ücretsiz demo ve amortisman hesabı.",
  path: "/urunler",
});

export default function ProductsPage() {
  const crumbs = [{ name: "Ürünler", href: "/urunler" }];
  const list = publishedProducts();
  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          "@type": "ItemList",
          "@id": `${absoluteUrl("/urunler")}#list`,
          name: "Comodo Teknoloji yazılım ürünleri",
          itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/urunler/${p.slug}`), name: p.name })),
        })}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Ürünler"
        title="Sahada çalışan yazılımlar: RFID, sürü yönetimi, HKS ve otel itibarı"
        definition="Comodo Teknoloji'nin kendi geliştirdiği ürünler; otel envanterini RFID ile sayan ComodoRFID, büyükbaş işletmeleri için Sürü Yönetim Sistemi, hal bildirimlerini tek panelden yapan HKS Yönetim Paneli ve otel yorumlarını tek ekranda toplayan Hotalyze'dır. Her ürün Antalya'da yerinde kurulur, işletmenize göre uyarlanır ve kendi verinizle ücretsiz denenebilir."
      >
        <QuickContact location="urunler_hero" className="max-w-md" />
      </PageHero>
      <ProductsGrid title="Hangi işiniz için?" headingId="urun-listesi" />
      <CtaBand title="Kendi verinizle ücretsiz demo" />
    </>
  );
}
