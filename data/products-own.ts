import type { Product } from "./types";

/**
 * COMODO TEKNOLOJİ'NİN KENDİ GELİŞTİRDİĞİ ÜRÜNLER
 * Kaynak: site/ klasöründeki ürün tanıtım sayfaları (ComodoRFID, Sürü Yönetim Sistemi,
 * HKS Yönetim Paneli, Hotalyze). Tanıtım sayfalarındaki örnek panel verileri
 * (hayvan sayısı, puanlar vb.) gerçek müşteri verisi olmadığı için buraya ALINMADI.
 * Amortisman hesaplayıcı değerleri örnektir ve sayfada öyle belirtilir.
 */
const UPDATED = "2026-11-29";

const commonWhyUs = [
  "Ürünü kendimiz geliştirdik: ihtiyacınıza göre uyarlama ve entegrasyon aynı ekipten",
  "Antalya'da yerinde kurulum, eğitim ve teknik destek",
  "Donanım, network, kablolama ve yazılım tek muhatapta",
  "Verileriniz sizin: bulutta veya kendi sunucunuzda çalışabilir",
  "Excel'den toplu veri aktarımıyla hızlı geçiş",
  "Kurumsal düzeyde güvenlik: rol bazlı yetki ve işlem kaydı",
];

export const ownProducts: Product[] = [
  // ───────────────────────── ComodoRFID ─────────────────────────
  {
    slug: "comodorfid-otel-envanter",
    status: "published",
    name: "ComodoRFID Otel Envanter ve Tekstil Takip Sistemi",
    shortName: "ComodoRFID",
    h1: "ComodoRFID: Otel Demirbaş ve Tekstil Takibinde Saatler Süren Sayımı Dakikalara İndirin",
    excerpt: "Otel demirbaş ve tekstilini UHF RFID ile oda oda sayan, zimmet, transfer ve kaybı raporlayan sistem.",
    brand: "Comodo Teknoloji",
    category: "Otel RFID envanter yazılımı",
    kind: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android (RFID el terminali)",
    metaTitle: "ComodoRFID Otel RFID Envanter ve Tekstil Takibi",
    metaDescription:
      "Otelinizdeki her havlu, TV ve mini bar tek okutmada sayılsın. UHF RFID ile oda sayımı, zimmet, çamaşırhane transferi ve kayıp raporu. Ücretsiz kat pilotu.",
    oneLiner:
      "ComodoRFID; otellerin demirbaş ve tekstil envanterini UHF RFID etiketlerle izleyen, oda oda sayım yapan, zimmet ve çamaşırhane transferlerini kaydeden ve kaybolan ürünü raporlayan web ve Android tabanlı envanter sistemidir. Saatler süren elle sayımı dakikalara indirir; her hareketi kullanıcı ve saat bilgisiyle kayıt altına alır.",
    specs: ["UHF 865–868 MHz", "EPC Gen2 etiket", "Web paneli", "Android el terminali", "Zebra etiket yazıcı desteği", "Excel içe/dışa aktarım"],
    audience: ["Oteller ve resortlar", "Otel zincirleri", "Kendi çamaşırhanesi olan tesisler", "Hastane ve klinikler", "Yurt ve misafirhaneler"],
    problems: [
      { title: "Sayım günler sürüyor", text: "Havlu ve nevresimler tek tek sayılıyor, sonuç kâğıda yazılıyor; yıllık envanter operasyonu durduruyor." },
      { title: "Çamaşırhane farkı bilinmiyor", text: "Giden ile geri gelen tekstil arasındaki fark ölçülmüyor; kayıp dönem sonunda toplu çıkıyor." },
      { title: "Kayıp sorumsuz kalıyor", text: "Odadan kaybolan demirbaşın ne zaman, nerede ve kimde kaybolduğu tespit edilemiyor." },
    ],
    beforeAfter: {
      before: [
        "Havlu ve nevresimler kat görevlisi tarafından tek tek sayılıyor, sonuçlar kâğıda yazılıyor.",
        "Çamaşırhaneye giden ile geri gelen ürün arasındaki fark bilinmiyor.",
        "Odadan kaybolan demirbaşın ne zaman ve kimde kaybolduğu tespit edilemiyor.",
        "Yıllık envanter sayımı günler sürüyor, operasyonu durduruyor.",
      ],
      after: [
        "El terminali odaya girince yüzlerce etiketi aynı anda okur; sayım saniyeler sürer.",
        "Her oda için hedef stok tanımlanır; eksik ve fazla anında görünür.",
        "Çamaşırhane, depo ve oda arası her hareket transfer paketi ve irsaliyeyle kayıt altında.",
        "Her işlem kullanıcı, saat ve konum bilgisiyle loglanır; kayıp sorumsuz kalmaz.",
      ],
    },
    benefits: [
      { title: "İş gücü tasarrufu", text: "Kat görevlilerinin ve depo ekibinin sayıma harcadığı saatler, misafir hizmetine geri döner." },
      { title: "Kayıp ve fire kontrolü", text: "Eksik ürün oda, kat ve tarih bazında görünür; kaybın nerede oluştuğu bilinir, önlem alınabilir." },
      { title: "Çamaşırhane mutabakatı", text: "Giden ve dönen tekstil parça bazında eşleşir; dış çamaşırhaneyle tartışma yerini veriye bırakır." },
      { title: "Doğru satın alma", text: "Gerçek stok ve arıza (lekeli, yırtık) verisiyle yenileme alımı tahmine değil ihtiyaca göre yapılır." },
      { title: "Denetime hazır envanter", text: "Demirbaş geçmişi, zimmet ve sayım kayıtları tek tıkla raporlanır, Excel'e aktarılır." },
      { title: "Sezon öncesi hızlı hazırlık", text: "Açılış öncesi tüm odaların içerik kontrolü günler yerine kısa sürede tamamlanır." },
    ],
    modules: [
      { title: "RFID etiketli demirbaş", text: "Her ürüne benzersiz EPC kodu; stok kartı, grup, cins ve birimle eşleşir.", items: ["Excel'den toplu aktarım", "Stok kartı ve grup yapısı", "Etiket geçmişi"] },
      { title: "Oda içeriği ve zimmet", text: "Hangi odada ne olması gerektiği tanımlanır; ürünler odaya, departmana veya personele zimmetlenir.", items: ["Oda stok hedefi", "Departman zimmeti", "Personel zimmeti"] },
      { title: "Hızlı sayım", text: "Oda, kat veya lokasyon bazında sayım; okunan etiketler hedefle karşılaştırılır.", items: ["Eksik / fazla anında", "Sayım geçmişi", "Kat ofisi ve depo sayımı"] },
      { title: "Transfer ve irsaliye", text: "Çamaşırhane, depo ve tedarikçi arası transfer paketleri; cari ve irsaliye kayıtları aynı ekranda.", items: ["Transfer paketi", "İrsaliye", "Cari firma"] },
      { title: "Arıza ve durum takibi", text: "Lekeli, yırtık, bozuk ürünler işaretlenir; demirbaş durumu ve geçmişi tek tıkla görülür.", items: ["Arıza kaydı", "Demirbaş durumu", "İşlem hareketi"] },
      { title: "Etiket yazıcı entegrasyonu", text: "Yazıcı şablonları panelden yönetilir; RFID etiket hem basılır hem kodlanır.", items: ["Zebra desteği", "Şablon yönetimi", "Etiket kodlama"] },
    ],
    platforms: [
      { title: "Web yönetim paneli", text: "Genel bakış, demirbaş, sayım, zimmet, transfer, irsaliye, arıza ve raporlar; tarayıcıdan, kurulum gerektirmeden." },
      { title: "Android el terminali", text: "Tek tetikle onlarca etiket okur; okuma gücü ayarlanır, komşu odadan okuma engellenir. İnternet beklemeden çalışır." },
      { title: "Kayıp ürün arama", text: "El terminaliyle kayıp ürüne sinyal gücü (RSSI) üzerinden yaklaşarak bulma." },
      { title: "Etiket yazma ve kilitleme", text: "Yeni etikete EPC yazma, etiket kilitleme ve doğrulama sahada yapılır." },
    ],
    sections: [
      {
        h2: "Otelde RFID envanter sayımı ne kadar sürer?",
        answer:
          "ComodoRFID ile standart bir otel odasının tüm tekstil ve demirbaşı, el terminaliyle odaya girildiğinde yaklaşık 40 saniyede okunabilir; tek okutmada 200'den fazla etiket aynı anda okunabilir.",
        body: "Bu süreler ürün testlerimizdeki tipik değerlerdir; okuyucu modeli, etiket tipi ve oda yerleşimine göre değişir. Kendi otelinizdeki gerçek süreyi kat pilotunda birlikte ölçüyoruz.",
      },
      {
        h2: "ComodoRFID yatırımı kendini nasıl amorti eder?",
        answer:
          "ComodoRFID'in geri dönüşü üç kalemden gelir: sayım ve mutabakat için harcanan iş gücünün azalması, kaybolan tekstil ve demirbaşın düşmesi ve gerçek stok verisiyle gereksiz satın almanın önlenmesi.",
        bullets: [
          "İş gücü: aylık sayım saati × saatlik maliyet × azalma oranı",
          "Kayıp: aylık kaybolan ürün değeri × azalma oranı",
          "Satın alma: gerçek stok ve arıza verisiyle yenileme planı",
          "Geri dönüş süresi = toplam yatırım ÷ aylık net kazanç",
        ],
      },
      {
        h2: "ComodoRFID genel bir stok programından farkı nedir?",
        answer:
          "ComodoRFID otel operasyonu için tasarlanmıştır: odalar, katlar, çamaşırhane ve departmanlar sistemin temel kavramlarıdır; genel stok programlarında olmayan oda hedef stoku, oda zimmeti ve çamaşırhane transfer paketi hazır gelir.",
      },
    ],
    features: {
      caption: "ComodoRFID teknik özellikleri",
      head: ["Özellik", "Açıklama"],
      rows: [
        ["RFID teknolojisi", "UHF, 865–868 MHz (Avrupa/Türkiye bandı), EPC Gen2 etiketler"],
        ["Etiket tipleri", "Tekstil için yıkanabilir, demirbaş için yapışkan UHF etiket"],
        ["Platform", "Web yönetim paneli + Android RFID el terminali"],
        ["Çevrimdışı çalışma", "El terminali internet beklemeden okur, sayar ve kaydeder; veriler panelle eşleşir"],
        ["Etiket yazıcı", "Zebra etiket yazıcı desteği; şablon ve ayarlar panelden"],
        ["Yetki ve kayıt", "Kullanıcı ve rol bazlı yetki; her işlem kullanıcı ve saat bilgisiyle loglanır"],
        ["Veri aktarımı", "Excel'den toplu içe aktarım, raporların Excel'e aktarımı"],
      ],
    },
    comparison: {
      caption: "Otel envanter yöntemlerinin karşılaştırması",
      head: ["Özellik", "Elle sayım + kâğıt", "Barkodlu stok programı", "ComodoRFID"],
      rows: [
        ["Oda sayım yöntemi", "Tek tek, gözle", "Tek tek okutma", "Tek okutmada toplu"],
        ["Oda hedef stoku ve eksik/fazla", "Yok", "Genellikle yok", "Var, anında"],
        ["Çamaşırhane transferi", "Kâğıt", "Kısmi", "Transfer paketi + irsaliye"],
        ["Kayıp ürünü bulma", "Yok", "Yok", "RSSI ile yaklaşarak arama"],
        ["İşlem kaydı", "Yok", "Kısmi", "Kullanıcı + saat + konum"],
        ["Otele özgü kavramlar", "—", "Genel stok", "Oda, kat, departman, çamaşırhane"],
      ],
    },
    pricing: {
      model: "Etiket, el terminali ve yazılım lisansından oluşan proje bazlı teklif. Kat pilotu sonrası tüm tesis için kalem kalem fiyatlandırılır.",
      startingPrice: null,
      priceRange: null,
      factors: ["Etiketlenecek ürün sayısı ve etiket tipi", "Oda ve lokasyon sayısı", "El terminali ve etiket yazıcı adedi", "Kullanıcı sayısı ve entegrasyon ihtiyacı", "Kurulum, etiketleme ve eğitim desteği"],
    },
    setupSteps: [
      { title: "Etiketle", text: "Tekstile yıkanabilir, demirbaşa yapışkan UHF etiket. Mevcut listeniz Excel'den aktarılır." },
      { title: "Tanımla", text: "Odalar, katlar, departmanlar ve oda başına hedef stok sisteme girilir." },
      { title: "Say", text: "El terminaliyle oda oda veya lokasyon bazında okuma; fark anında görünür." },
      { title: "Raporla", text: "Kayıp, transfer, arıza ve sayım geçmişi raporları; Excel'e aktarım." },
    ],
    whyUs: commonWhyUs,
    faqs: [
      { q: "ComodoRFID'i önce denemek mümkün mü?", a: "Evet. Kendi otelinizde bir katı etiketleyip ilk sayımı birlikte yapıyoruz; farkı kendi verinizle görüyorsunuz." },
      { q: "Etiketler yıkamaya dayanıyor mu?", a: "Tekstil için çamaşırhane proseslerine uygun yıkanabilir UHF etiketler kullanılır; etiket modeli sizin yıkama koşullarınıza göre seçilir." },
      { q: "Komşu odanın ürünleri de okunmaz mı?", a: "El terminalinin okuma gücü ayarlanabilir; sayım sırasında komşu odadan okuma engellenir." },
      { q: "İnternet olmayan katlarda çalışır mı?", a: "Evet. El terminali internet beklemeden okur, sayar ve kaydeder; bağlantı geldiğinde veriler panelle eşleşir." },
      { q: "Mevcut demirbaş listemizi aktarabilir miyiz?", a: "Evet. Excel'deki demirbaş listeniz toplu olarak aktarılır; etiketleme bu liste üzerinden yapılır." },
      { q: "Dış çamaşırhaneyle çalışıyoruz, yine de faydalı mı?", a: "Evet. Transfer paketleri ve irsaliyelerle giden ve dönen ürün parça bazında kaydedilir; mutabakat veriye dayanır." },
      { q: "Kurulum sezonu aksatır mı?", a: "Kurulum kat kat ilerler; sezon dışında veya düşük dolulukta planlanması önerilir." },
    ],
    roi: {
      laborLabel: "Aylık sayım, envanter ve mutabakat iş gücü",
      laborHint: "Kat görevlisi, depo ve çamaşırhane ekibinin sayıma harcadığı toplam saat",
      laborHours: 120,
      laborSavingPct: 70,
      lossLabel: "Aylık kaybolan / bulunamayan tekstil ve demirbaş değeri",
      lossHint: "Dönem sonu sayım farkının aylık karşılığı",
      lossValue: 25000,
      lossSavingPct: 40,
      hourlyCost: 300,
    },
    demoOffer: {
      title: "Bir katı etiketleyip ilk sayımı birlikte yapalım",
      text: "Kendi otelinizde, kendi ürünlerinizle deneyin. Sayım süresini ve eksik listesini kendi verinizle görün; karar sonra.",
      cta: "Kat pilotu planla",
    },
    sources: [
      { label: "GS1 — EPC UHF Gen2 Air Interface Protocol", url: "" },
      { label: "ETSI EN 302 208 — 865–868 MHz RFID ekipmanları", url: "" },
    ],
    relatedSolutions: ["otel-rfid", "camasirhane-rfid", "rfid-cozumleri"],
    relatedPosts: ["otel-camasirhane-rfid-tekstil-takibi", "rfid-mi-barkod-mu-karsilastirma", "rfid-nedir-uhf-hf-nfc-farki"],
    updatedAt: UPDATED,
  },

  // ───────────────────────── Sürü Yönetim Sistemi ─────────────────────────
  {
    slug: "suru-yonetim-sistemi",
    status: "published",
    name: "Comodo Sürü Yönetim Sistemi",
    shortName: "Sürü Yönetim Sistemi",
    h1: "Sürü Yönetim Sistemi: RFID, Kantar ve Mobil Uygulamayla Sürünüzün Tamamı Tek Ekranda",
    excerpt: "Hayvan kartı, sağlık, aşı, tohumlama, süt, kantar ve ilaç stoğu tek platformda; web, mobil, RFID ve kantar.",
    brand: "Comodo Teknoloji",
    category: "Sürü yönetim programı (büyükbaş)",
    kind: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android, Windows (kantar istasyonu)",
    metaTitle: "Sürü Yönetim Programı: RFID ve Kantar Entegre",
    metaDescription:
      "Büyükbaş sürü yönetim sistemi: hayvan kartı, aşı, tohumlama, gebelik, süt verimi, kantar ve ilaç stoğu tek platformda. Web, mobil, RFID el terminali. Demo isteyin.",
    oneLiner:
      "Comodo Sürü Yönetim Sistemi; hayvan kartından sağlık kayıtlarına, tohumlamadan süt verimine, kantardan ilaç stoğuna kadar büyükbaş işletmesinin tüm süreçlerini tek platformda toplayan, web paneli, iOS/Android uygulaması, RFID el terminali ve kantar istasyonuyla sahada ve ofiste aynı anda çalışan sürü yönetim programıdır.",
    specs: ["Web paneli", "iOS & Android", "UHF RFID el terminali", "Kantar istasyonu", "12+ entegre modül", "Çevrimdışı kantar"],
    audience: ["Süt sığırcılığı işletmeleri", "Besi çiftlikleri", "Kooperatifler ve üretici birlikleri", "Veteriner hekimler", "Tarım yatırımcıları"],
    problems: [
      { title: "Kayıtlar dağınık", text: "Aşı defterde, tohumlama Excel'de, tartım kantar fişinde; hayvanın geçmişine tek yerden ulaşılamıyor." },
      { title: "Takvim kaçıyor", text: "Doğum, kuruya ayırma, gebelik kontrolü ve aşı tarihleri akılda tutulmaya çalışılıyor." },
      { title: "Arınma ve stok riski", text: "İlaç arınma süresindeki hayvanın sütü veya stoğu biten aşı fark edilmeden kalabiliyor." },
    ],
    beforeAfter: {
      before: [
        "Aşı, tedavi ve tohumlama kayıtları defter, Excel ve not kâğıtlarına dağılmış.",
        "Doğum, kuruya ayırma ve gebelik kontrol tarihleri elle hesaplanıyor.",
        "İlaç arınma süresindeki hayvanlar akılda tutulmaya çalışılıyor.",
        "Kantar tartımları ayrı fişlerde, hayvan kartına işlenmiyor.",
        "Aşı ve ilaç stoğunun hangi hayvana gittiği bilinmiyor.",
      ],
      after: [
        "Küpe okutulunca hayvan kartı açılır; tüm geçmiş tek ekranda.",
        "Tahmini doğum, kuruya ayırma ve gebelik kontrol tarihleri tohumlama kaydından otomatik çıkar.",
        "Arınma bitiş tarihi ilaca göre hesaplanır; süre dolana kadar hayvan işaretli kalır.",
        "Kantar tartımları fotoğrafıyla hayvan kartına işlenir, gelişim eğrisi çıkar.",
        "Aşı veya tedavi kaydedildiğinde ilaç stoktan otomatik düşer.",
      ],
    },
    benefits: [
      { title: "Kaçan takvim kalmaz", text: "Yaklaşan doğum, gecikmiş aşı ve gebelik kontrolü önem sırasıyla tek listede; mobil bildirimle telefonunuzda." },
      { title: "Süt verimi kontrolü", text: "Hayvan ve sürü bazında verim; ani düşüşler \"dikkat\" ve \"kritik\" olarak işaretlenir." },
      { title: "Arınma süresi güvencesi", text: "Tedavide kullanılan ilaca göre süt ve et arınma bitiş tarihi hesaplanır; riskli satış önlenir." },
      { title: "İlaç ve aşı stoğu kontrolü", text: "Her çıkışın hangi hayvana gittiği belli; kritik stok seviyesinde uyarı." },
      { title: "Sahada hız", text: "RFID el terminaliyle küpeyi okutun, aşı ve tedaviyi sahadan girin; toplu işlemlerle onlarca hayvan tek seferde." },
      { title: "Yönetime net rapor", text: "Sürü dağılımı, döl verimi göstergeleri, süt, sağlık ve çıkış raporları; tek tıkla Excel." },
    ],
    modules: [
      { title: "Hayvan Kartı", text: "Her hayvanın dijital kimliği; küpe, RFID ve tüm geçmiş tek kartta.", items: ["Küpe no, RFID, ırk, doğum, ana/baba", "Soy ağacı", "Sürü / grup / padok", "Fotoğraf ve not"] },
      { title: "Sağlık & Tedavi", text: "Teşhis ve tedavi süreçleri; kullanılan ilaç stoktan otomatik düşer.", items: ["Veteriner notları", "Süt / et arınma süresi", "Arınma uyarısı", "Toplu tedavi"] },
      { title: "Aşı Takibi", text: "Aşı programları, yapılan aşılar ve hatırlatmalar.", items: ["Tekli ve toplu aşılama", "Doz ve parti (lot)", "Stoktan otomatik düşüm", "Gecikme uyarısı"] },
      { title: "Üreme Yönetimi", text: "Kızgınlıktan doğuma kadar tüm üreme döngüsü, durum geçişleri otomatik.", items: ["Kızgınlık ve tohumlama", "Gebelik kontrolü", "Tahmini doğum ve kuruya ayırma", "Doğumla yavru kartı"] },
      { title: "Süt Üretimi", text: "Hayvan ve sürü bazında verim; sağım sistemi verileriyle analiz.", items: ["Günlük / seans verim", "Laktasyon trendi", "Ani düşüş uyarısı", "Yağ, protein parametreleri"] },
      { title: "Tartım & Gelişim", text: "Kantar tartımları hayvan kartına işlenir, gelişim eğrisi çıkar.", items: ["Canlı ağırlık geçmişi", "Günlük ağırlık artışı", "Vücut kondisyon skoru", "Fotoğraflı tartım"] },
      { title: "Stok & Depo", text: "İlaç, aşı ve sarf malzemesi hareket defteri.", items: ["Giriş / çıkış", "Kritik stok uyarısı", "İptalde stok iadesi", "Sahada hızlı kullanım"] },
      { title: "Sürüden Çıkış", text: "Satış, kesim ve ölüm kayıtları; hayvan silinmez, gerekçesiyle arşivlenir.", items: ["Çıkış nedenleri", "Ağırlık, alıcı, fiyat", "Çıkış istatistikleri", "Geçmişe tam erişim"] },
      { title: "Buzağı Besleme", text: "Otomatik buzağı besleme makinelerinden tüketim ve ziyaret verisi.", items: ["Günlük süt / mama tüketimi", "İstasyon ziyaretleri", "Canlı istasyon durumu", "Besleme programı"] },
      { title: "Uyarı & Bildirimler", text: "Dikkat gerektiren her durum önem sırasıyla tek listede.", items: ["Doğum ve kuruya ayırma", "Gecikmiş aşı / gebelik kontrolü", "Kritik stok, arınma", "Mobil bildirim"] },
      { title: "Raporlar & Grafikler", text: "Sürü performansını ölçen hazır raporlar.", items: ["Sürü dağılımı", "Döl verimi göstergeleri (KPI)", "Süt, sağlık, çıkış raporları", "Filtreli Excel"] },
      { title: "Toplu İşlemler", text: "Onlarca hayvanı tek seferde işleyin.", items: ["Toplu aşı ve tedavi", "Toplu tohumlama", "Toplu grup değişikliği", "RFID ile okutarak seçim"] },
    ],
    platforms: [
      { title: "Web yönetim paneli", text: "Yönetim, raporlama, kullanıcılar ve kantar izleme; tarayıcıdan, kurulum gerektirmeden." },
      { title: "Mobil uygulama", text: "iOS ve Android; doğum, kızgınlık, tohumlama, gebelik, aşı, tedavi ve çıkış kaydı sahadan." },
      { title: "RFID el terminali", text: "Endüstriyel el terminaliyle küpeyi okutun, hayvan kartı anında açılsın; kayıt sahadan." },
      { title: "Kantar istasyonu", text: "Kantar göstergesine bağlanır; tartım anında kameralardan fotoğraf alır, fiş basar; internet kesilse de çalışır." },
    ],
    sections: [
      {
        h2: "Sürü yönetim programı ne işe yarar?",
        answer:
          "Sürü yönetim programı; her hayvanın kimlik, sağlık, aşı, üreme, süt ve tartım kayıtlarını tek dijital kartta toplar, doğum ve aşı gibi takvimleri otomatik hesaplar, dikkat gerektiren durumları bildirir ve sürü performansını raporlar.",
      },
      {
        h2: "Sürü yönetim sistemi kendini nasıl amorti eder?",
        answer:
          "Geri dönüş; kayıt ve rapor hazırlamaya harcanan iş gücünün azalmasından, kaçan tohumlama ve gecikmiş kontrollerin önlenmesinden, arınma süresi hatalarının ve ilaç-aşı stok firesinin düşmesinden gelir.",
        bullets: [
          "Defter, Excel ve fişlerle geçen saatler azalır",
          "Tohumlama, gebelik kontrolü ve kuruya ayırma takvimi kaçmaz",
          "Arınmadaki hayvanın ürünü yanlışlıkla satışa çıkmaz",
          "İlaç ve aşı stoğunun her çıkışı hayvana bağlıdır",
        ],
      },
      {
        h2: "Çevrimdışı kantar nasıl çalışır?",
        answer:
          "İnternet yokken kantar tartımları yerelde saklanır; bağlantı geldiğinde fotoğraflarıyla birlikte merkezi sunucuya otomatik aktarılır, böylece tartım kaydı kaybolmaz.",
      },
    ],
    features: {
      caption: "Sürü Yönetim Sistemi teknik özellikleri",
      head: ["Özellik", "Açıklama"],
      rows: [
        ["Platformlar", "Web paneli, iOS/Android uygulaması, Android RFID el terminali, Windows kantar istasyonu"],
        ["Veri yapısı", "Dört platform tek merkezi sunucu ve tek veri tabanı; saha–ofis anlık senkronizasyon"],
        ["Otomatik kategori", "Buzağı → dana/düve → gebe düve → inek geçişleri yaş ve üreme olaylarına göre"],
        ["Üreme durum makinesi", "Tohumlama → gebelik kontrolü → gebe/boş → doğum; kurala bağlı, tutarsız durum oluşmaz"],
        ["Kantar", "Seri port bağlantı, çoklu kamera, fiş yazıcı, çevrimdışı çalışma, otomatik senkron"],
        ["Entegrasyon", "Sağım sistemi ve otomatik buzağı besleme verileri"],
        ["Güvenlik", "Menü bazlı yetki (yok/görüntüle/düzenle), token tabanlı oturum, şifrelenmiş parolalar"],
        ["İzlenebilirlik", "Kayıtlar silinmez; gerekçeli iptal ve iz kaydı"],
        ["Altyapı", ".NET 8 Web API, SQL Server, React + TypeScript, React Native; bulutta veya işletme sunucusunda"],
      ],
    },
    comparison: {
      caption: "Sürü kayıt yöntemlerinin karşılaştırması",
      head: ["Özellik", "Defter / Excel", "Genel çiftlik uygulaması", "Comodo Sürü Yönetim Sistemi"],
      rows: [
        ["RFID ile hayvan bulma", "Yok", "Değişken", "El terminaliyle anında kart"],
        ["Kantar entegrasyonu", "Yok", "Nadiren", "Fotoğraflı, çevrimdışı çalışan istasyon"],
        ["Arınma süresi hesabı", "Elle", "Değişken", "İlaca göre otomatik"],
        ["Stok–tedavi bağlantısı", "Yok", "Kısmi", "Kayıtla otomatik düşüm ve iade"],
        ["Kayıt silme", "Mümkün", "Genellikle mümkün", "Silinmez, gerekçeli iptal"],
        ["Uyarlama ve yerinde destek", "—", "Sınırlı", "Geliştirici ekipten, Antalya'da yerinde"],
      ],
    },
    pricing: {
      model: "İşletme büyüklüğü, modüller ve donanım (RFID el terminali, kantar istasyonu) ihtiyacına göre teklif.",
      startingPrice: null,
      priceRange: null,
      factors: ["Hayvan sayısı ve işletme sayısı", "Seçilen modüller", "RFID el terminali ve küpe ihtiyacı", "Kantar istasyonu ve kamera", "Sağım / buzağı besleme entegrasyonu", "Bulut veya yerel sunucu"],
    },
    setupSteps: [
      { title: "Veri aktarımı", text: "Mevcut hayvan listeniz Excel'den sisteme aktarılır." },
      { title: "Yapılandırma", text: "Sürü, grup, padok, kullanıcılar ve yetkiler işletmenize göre ayarlanır." },
      { title: "Donanım", text: "RFID el terminali, kantar istasyonu ve kameralar kurulur." },
      { title: "Eğitim", text: "Ofis ve saha ekibine kısa eğitim; mobil uygulama kurulumu." },
      { title: "Canlı kullanım ve destek", text: "İlk haftalarda yakın takip, sonrasında destek ve güncellemeler." },
    ],
    whyUs: commonWhyUs,
    faqs: [
      { q: "Sürü yönetim programını telefondan kullanabilir miyim?", a: "Evet. iOS ve Android uygulamasıyla hayvanı bulur, doğum, aşı, tedavi ve tohumlama kaydını sahadan girer, bildirimleri takip edersiniz." },
      { q: "Mevcut hayvan listemizi aktarabilir misiniz?", a: "Evet. Mevcut hayvan listenizi Excel'den aktarıyor, ekibinizi eğitiyor ve sistemi işletmenize göre yapılandırıyoruz." },
      { q: "Ahırda internet yok; kantar çalışır mı?", a: "Kantar istasyonu çevrimdışı çalışır; tartımlar yerelde saklanır, bağlantı gelince fotoğraflarıyla birlikte aktarılır." },
      { q: "Veteriner ve saha personeli aynı şeyleri mi görür?", a: "Hayır. Her kullanıcıya menü bazında yetki verilir; örneğin saha personeli stok veya kullanıcı ekranlarını görmeyebilir." },
      { q: "Yanlış girilen kayıt silinebilir mi?", a: "Sağlık, aşı, üreme, tartım ve süt kayıtları silinmez; iptal nedeni zorunludur ve iz kaydı tutulur. Bu, denetimde güvenilirlik sağlar." },
      { q: "Sağım sistemi ve buzağı besleme makinesiyle çalışır mı?", a: "Sistem sağım sistemi ve otomatik buzağı besleme verilerini işleyecek şekilde tasarlanmıştır; markanızın veri aktarımını keşifte kontrol ediyoruz." },
      { q: "Resmi hayvan kayıt sisteminin yerine geçer mi?", a: "Hayır. Resmi kayıt yükümlülükleri ayrıdır; sistem işletme içi yönetimi kolaylaştırır." },
    ],
    roi: {
      laborLabel: "Aylık kayıt, defter, Excel ve rapor hazırlama iş gücü",
      laborHint: "Ofis ve saha ekibinin kayıt tutmaya ve aramaya harcadığı toplam saat",
      laborHours: 60,
      laborSavingPct: 50,
      lossLabel: "Kaçan tohumlama, geç fark edilen sorun, stok firesi gibi aylık kayıp",
      lossHint: "Kendi tahmininizi girin; emin değilseniz düşük bir değerle başlayın",
      lossValue: 20000,
      lossSavingPct: 25,
      hourlyCost: 250,
    },
    demoOffer: {
      title: "Hayvan listenizi aktaralım, kendi sürünüzle görün",
      text: "Excel'deki hayvan listenizi sisteme aktarıp kendi verinizle demo yapıyoruz. Ekibinizin kullanıp kullanamayacağını satın almadan görün.",
      cta: "Sürümle demo iste",
    },
    sources: [
      { label: "T.C. Tarım ve Orman Bakanlığı", url: "https://www.tarimorman.gov.tr/" },
      { label: "ISO 11784 / 11785 — hayvanların radyo frekanslı tanımlanması", url: "" },
    ],
    relatedSolutions: ["buyukbas-hayvan-takip", "rfid-cozumleri", "goruntu-isleme"],
    relatedPosts: ["inek-takip-sistemi-nasil-calisir", "rfid-nedir-uhf-hf-nfc-farki", "goruntu-isleme-nedir-isletmelerde-kullanim"],
    updatedAt: UPDATED,
  },

  // ───────────────────────── HKS Yönetim Paneli ─────────────────────────
  {
    slug: "hks-yonetim-paneli",
    status: "published",
    name: "HKS Yönetim Paneli",
    shortName: "HKS Paneli",
    h1: "HKS Yönetim Paneli: Hal Kayıt Sistemi Bildirimlerinizi Tek Panelden, Hatasız ve Hızlı Yapın",
    excerpt: "Hal içi alım, satış ve sevk bildirimlerini HKS'ye tek panelden gönderin; künye bazlı stok, Excel ve ERP aktarımı.",
    brand: "Comodo Teknoloji",
    category: "Hal Kayıt Sistemi (HKS) bildirim programı",
    kind: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web (masaüstü, tablet, telefon)",
    metaTitle: "HKS Bildirim Programı: Hal Kayıt Sistemi Paneli",
    metaDescription:
      "Komisyoncu ve tüccarlar için HKS bildirim programı: gelen bildirimden otomatik stok, sepetli satış, Excel ile toplu bildirim, künye takibi ve Logo, Netsis, Mikro aktarımı.",
    oneLiner:
      "HKS Yönetim Paneli; sebze-meyve halindeki alım, satış ve sevk işlemlerini Ticaret Bakanlığı'nın resmî Hal Kayıt Sistemi'ne (HKS) bildiren, birden fazla firmanın aynı anda kullanabildiği web tabanlı yönetim platformudur. Künye bazlı stok, satış, sevk, raporlama ve muhasebe/ERP aktarımı tek ekranda toplanır.",
    specs: ["HKS resmî web servisleri", "Çok firmalı (multi-tenant)", "Excel ile toplu bildirim", "Künye bazlı stok", "Logo · Netsis · Mikro", "Mobil uyumlu"],
    audience: ["Hal komisyoncuları", "Sebze-meyve tüccarları", "Üretici birlikleri ve kooperatifler", "Market ve zincir tedarikçileri", "Muhasebe büroları"],
    problems: [
      { title: "Her bildirimde aynı alanlar", text: "TC/vergi no, sıfat, ürün, birim, il-ilçe gibi alanlar her bildirimde yeniden giriliyor." },
      { title: "Stok elle izleniyor", text: "Elde ne kaldığını görmek için gelen künyeler tek tek takip ediliyor." },
      { title: "Kim ne yaptı belirsiz", text: "Çok kalemli satışlar hataya açık; hangi çalışanın hangi bildirimi yaptığı bilinmiyor." },
    ],
    beforeAfter: {
      before: [
        "Her bildirim için TC / vergi no, sıfat, ürün, birim, il-ilçe alanları tek tek giriliyor.",
        "Stokta ne kaldığını görmek için gelen künyeler elle takip ediliyor.",
        "Çok kalemli satışlarda veri girişi uzun ve hataya açık.",
        "Firmada kim, ne zaman, hangi bildirimi yaptı belirsiz.",
      ],
      after: [
        "Kayıtlı alıcı/üretici ve araç rehberinden tek tıkla seçim.",
        "Gelen bildirimlerden otomatik oluşan, künye bazlı stok listesi.",
        "Sepet mantığıyla çok kalemli satış ve Excel'den yüzlerce satırlık toplu yükleme.",
        "Tüm işlemler kullanıcı bazında aktivite kaydında; başarısız işlemde HKS hata mesajı görünür.",
      ],
    },
    benefits: [
      { title: "Bildirim süresi kısalır", text: "Rehberden seçim, varsayılan sıfat ve sepetli satışla aynı bilgiler tekrar tekrar yazılmaz." },
      { title: "Hatalı bildirim azalır", text: "Ürün, birim, sıfat ve il-ilçe listeleri HKS'den senkronize gelir; formlar doğru seçeneklerle dolar." },
      { title: "Stok her an net", text: "Gelen bildirimler künye bazında stoka dönüşür; satılan düşer, kalan görünür." },
      { title: "Muhasebeye tek tık", text: "Tamamlanan bildirimler Logo, Netsis, Mikro gibi ERP'lere e-Fatura / e-İrsaliye için aktarılır." },
      { title: "Ekip kontrolü", text: "Her çalışan kendi rolüyle çalışır; kim, ne zaman, hangi bildirimi yaptı kayıt altında." },
      { title: "Sahada işlem", text: "Mobil uyumlu panelle hal içinde telefon veya tabletten bildirim yapılır." },
    ],
    modules: [
      { title: "HKS Bağlantısı", text: "Firmanın resmî HKS kullanıcı adı, şifresi ve web servis şifresi tanımlanır.", items: ["Bağlantıyı test et", "Şifreler şifreli saklanır, maskelenir", "Referans verilerin arka plan senkronu"] },
      { title: "Üreticiler & Alıcılar", text: "Sürekli iş yapılan firmaların ve araç plakalarının rehberi.", items: ["TC / vergi no, unvan, varsayılan sıfat", "Satış ekranında hazır liste", "HKS kayıt sorgusu"] },
      { title: "Gelen Bildirimler", text: "Size yapılan bildirimler, yani deponuza giren mallar; stok buradan oluşur.", items: ["Tarih aralığıyla canlı sorgu", "Künye ve miktar kontrolü"] },
      { title: "Satış & Sevk", text: "Stoktaki ürünleri sepete ekleyip satış/sevk bildirimini HKS'ye resmî olarak gönderin.", items: ["Kalem bazında miktar ve fiyat", "Rehberden alıcı ve araç", "Excel şablonuyla toplu yükleme", "Künye numarası anında"] },
      { title: "Giden Bildirimler", text: "Yaptığınız satış/sevk bildirimlerini resmî kayıttan sorgulayın.", items: ["Künye, alıcı, miktar listesi", "Tarih filtresi"] },
      { title: "Fatura & ERP", text: "Tamamlanan bildirimlerin muhasebe/ERP yazılımına aktarımı.", items: ["Netsis, Logo Tiger / Go, Mikro", "Tekli veya toplu aktarım", "e-Fatura / e-İrsaliye"] },
      { title: "Aktivite Kaydı", text: "Kim, ne zaman, hangi bildirimi yaptı ve sonuç ne oldu.", items: ["Son 500 işlem", "Kullanıcıya göre arama", "HKS hata mesajı"] },
      { title: "Firma Özeti", text: "Son 30 günün gelen/giden hacmi ve stok dağılımı grafikleri.", items: ["Hacim grafikleri", "Stok dağılımı"] },
      { title: "Platform Yönetimi", text: "Platform sahibi için firma ekleme, aktif/pasif yapma ve analitik.", items: ["Sınırsız firma", "Firma bazlı izole veri", "Platform analitiği"] },
    ],
    sections: [
      {
        h2: "HKS bildirimi kimler için zorunludur?",
        answer:
          "Sebze ve meyve ticaretinde halde yapılan her alım, satım ve sevk işleminin Ticaret Bakanlığı'nın Hal Kayıt Sistemi'ne (HKS) bildirilmesi gerekir; komisyoncu, tüccar, üretici ve market gibi sıfatlarla işlem yapan tüm taraflar bu bildirim düzeninin parçasıdır.",
        body: "Bildirim yükümlülüklerinizin güncel kapsamını Ticaret Bakanlığı Hal Kayıt Sistemi duyurularından ve mali müşavirinizden doğrulayın. HKS Yönetim Paneli bu bildirimleri hızlandıran ve kayıt altına alan bir araçtır; yükümlülüğün kendisini değiştirmez.",
      },
      {
        h2: "HKS'de künye nedir?",
        answer:
          "Künye, her bildirimde HKS'nin verdiği benzersiz numaradır; malın kimliğidir ve sonraki satışlarda referans olarak kullanılır. HKS Yönetim Paneli gelen bildirimlerdeki künyelerden otomatik stok oluşturur.",
      },
      {
        h2: "HKS Yönetim Paneli nasıl çalışır?",
        answer:
          "Mal gelir ve gelen bildirim olarak stokunuza düşer; stoktan ürün seçip alıcı, miktar ve fiyatı girersiniz; satış HKS'ye resmî olarak bildirilir ve künye numarası alınır; mal araç plakasıyla sevk edilir; tamamlanan kayıt muhasebe/ERP yazılımına fatura olarak aktarılır.",
        bullets: ["01 Mal gelir (gelen bildirim → stok)", "02 Satış yapılır (sepet)", "03 HKS'ye bildirilir (künye)", "04 Sevk edilir (araç plakası)", "05 Faturalanır (ERP)"],
      },
      {
        h2: "HKS programı kendini nasıl amorti eder?",
        answer:
          "Geri dönüş; her bildirimde tekrar girilen bilgilerin ortadan kalkmasıyla azalan veri girişi süresinden, hatalı bildirim ve düzeltme işlerinin azalmasından ve stok ile muhasebe aktarımının elle yapılmamasından gelir.",
      },
    ],
    features: {
      caption: "HKS Yönetim Paneli özellikleri",
      head: ["Özellik", "Açıklama"],
      rows: [
        ["HKS entegrasyonu", "Ticaret Bakanlığı HKS resmî SOAP web servisleri (bildirim, genel, ürün servisleri)"],
        ["Çok firmalı yapı", "Tek kurulumda sınırsız firma; veri, kullanıcı ve HKS hesabı firmalar arasında tamamen izole"],
        ["Roller", "Platform Admin, Firma Admin, Firma Kullanıcı; yetkisi olmayan sayfa görünmez"],
        ["Toplu bildirim", "Sepetli çok kalemli satış, Excel şablonuyla yüzlerce satır"],
        ["Referans veri önbelleği", "Ürün, birim, sıfat, il/ilçe, hal içi işyeri listeleri arka planda senkronize"],
        ["Güvenlik", "Şifrelenmiş HKS bilgileri, JWT oturum ve token yenileme, rol bazlı yetki"],
        ["Denetim kaydı", "Her bildirim kullanıcı, zaman, sonuç ve HKS hata mesajıyla kayıtlı"],
        ["ERP aktarımı", "Netsis, Logo Tiger / Go, Mikro vb.; e-Fatura / e-İrsaliye"],
        ["Kullanım kolaylığı", "Her ekranda \"Nasıl kullanılır?\" paneli, öğrenim rehberi ve terimler sözlüğü; mobil uyumlu"],
      ],
    },
    comparison: {
      caption: "HKS bildirim yöntemlerinin karşılaştırması",
      head: ["Özellik", "HKS ekranından elle", "HKS Yönetim Paneli"],
      rows: [
        ["Alıcı / araç bilgisi", "Her seferinde yazılır", "Rehberden tek tıkla"],
        ["Çok kalemli satış", "Kalem kalem", "Sepet + Excel toplu yükleme"],
        ["Stok takibi", "Künyeler elle izlenir", "Gelen bildirimlerden otomatik"],
        ["Ekip ve yetki", "Ortak hesap", "Kullanıcı ve rol bazlı"],
        ["Kim ne yaptı", "Belirsiz", "Aktivite kaydında"],
        ["Muhasebe aktarımı", "Elle", "ERP'ye tekli / toplu"],
      ],
    },
    pricing: {
      model: "Firma ve kullanıcı sayısına göre teklif. Komisyoncu birlikleri ve çok firmalı kullanım için platform modeli mevcuttur.",
      startingPrice: null,
      priceRange: null,
      factors: ["Firma sayısı", "Kullanıcı sayısı", "ERP / muhasebe entegrasyonu", "Kurulum ve eğitim kapsamı"],
    },
    setupSteps: [
      { title: "Firma açılışı", text: "Platform yöneticisi firmanızı ve firma yöneticisi hesabını oluşturur." },
      { title: "HKS bağlantısı", text: "Firma yöneticisi HKS kullanıcı bilgilerini tanımlar, bağlantıyı test eder." },
      { title: "Ekip ve rehber", text: "Çalışan hesapları açılır; sık çalışılan alıcı, üretici ve araçlar rehbere eklenir." },
      { title: "Günlük rutin", text: "Ekip gelen malı görür, satar, bildirir ve sevk eder; gerisini panel takip eder." },
    ],
    whyUs: commonWhyUs,
    faqs: [
      { q: "HKS şifrelerimiz güvende mi?", a: "HKS şifreleri veri tabanında şifreli tutulur ve arayüzde hiçbir zaman açık gösterilmez." },
      { q: "Excel'den toplu bildirim yapabilir miyim?", a: "Evet. Excel şablonunu indirip doldurur ve yüklersiniz; yüzlerce satırlık satış tek seferde bildirilir." },
      { q: "Hangi muhasebe programlarına aktarım var?", a: "Netsis, Logo Tiger / Go, Mikro gibi muhasebe/ERP yazılımlarına tekli veya toplu fatura aktarımı yapılabilir." },
      { q: "Birden fazla çalışan aynı anda kullanabilir mi?", a: "Evet. Her çalışan kendi hesabıyla ve rolüne göre yetkiyle çalışır; tüm işlemler aktivite kaydında görünür." },
      { q: "Telefondan kullanılabilir mi?", a: "Panel mobil uyumludur; hal içinde telefon veya tabletten işlem yapılabilir." },
      { q: "Ayrılan çalışanın hesabı ne olur?", a: "Hesap silinmeden pasifleştirilir; geçmiş işlemleri kayıtta kalır." },
      { q: "Bildirim başarısız olursa ne olur?", a: "HKS'nin döndürdüğü hata mesajı aktivite kaydında görünür; hatanın nedeni düzeltilip işlem yeniden yapılır." },
    ],
    roi: {
      laborLabel: "Aylık HKS bildirim girişi, künye ve stok takibi iş gücü",
      laborHint: "Bildirim, stok kontrolü ve faturaya aktarım için harcanan toplam saat",
      laborHours: 80,
      laborSavingPct: 60,
      lossLabel: "Hatalı / geciken bildirim, düzeltme ve stok farkı kaynaklı aylık maliyet",
      lossHint: "Kendi tahmininizi girin",
      lossValue: 10000,
      lossSavingPct: 50,
      hourlyCost: 300,
    },
    demoOffer: {
      title: "Kendi HKS hesabınızla bağlantıyı test edelim",
      text: "Panelde HKS bağlantınızı tanımlayıp gelen bildirimlerinizi ve stokunuzu kendi verinizle birlikte görelim.",
      cta: "HKS demosu iste",
    },
    sources: [
      { label: "T.C. Ticaret Bakanlığı Hal Kayıt Sistemi", url: "https://hks.hal.gov.tr" },
      { label: "T.C. Ticaret Bakanlığı", url: "https://www.ticaret.gov.tr/" },
      { label: "5957 sayılı Sebze ve Meyveler ile Yeterli Arz ve Talep Derinliği Bulunan Diğer Malların Ticaretinin Düzenlenmesi Hakkında Kanun", url: "" },
    ],
    relatedSolutions: ["yazilim", "bilisim-danismanligi"],
    relatedPosts: ["hks-bildirimi-nasil-yapilir"],
    updatedAt: UPDATED,
  },

  // ───────────────────────── Hotalyze ─────────────────────────
  {
    slug: "hotalyze",
    status: "published",
    name: "Hotalyze Otel Online İtibar Analizi",
    shortName: "Hotalyze",
    h1: "Hotalyze: Otelinizin 9 Platformdaki Tüm Yorumları Tek Ekranda, Tek Ölçekte",
    excerpt: "Google, Tripadvisor, HolidayCheck, Expedia ve 5 platformdaki yorumları toplayıp tek ölçekte raporlayan itibar paneli.",
    brand: "Comodo Teknoloji",
    category: "Otel online itibar yönetimi yazılımı",
    kind: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    metaTitle: "Hotalyze Otel Yorum ve Online İtibar Analizi",
    metaDescription:
      "Google, Tripadvisor, HolidayCheck, Expedia, Agoda, OtelPuan, TopHotels, Zoover ve Check24 yorumları tek panelde, 10'luk ölçekte. Cevapsız yorum takibi ve dönem karşılaştırma.",
    oneLiner:
      "Hotalyze; otelin Google, Tripadvisor, HolidayCheck, Expedia, Agoda, OtelPuan, TopHotels, Zoover ve Check24'teki misafir yorumlarını otomatik toplayan, farklı puan ölçeklerini tek 10'luk ölçekte birleştiren ve ekibin her gün kullanabileceği itibar raporlarına dönüştüren online itibar analiz platformudur.",
    specs: ["9 yorum platformu", "Ortak 10'luk ölçek", "Otomatik duygu sınıflaması", "Çoklu otel", "3 seviyeli yetki", "Dönem karşılaştırma"],
    audience: ["Oteller ve resortlar", "Otel zincirleri ve yönetim şirketleri", "Misafir ilişkileri ekipleri", "Otel satış ve pazarlama ekipleri"],
    problems: [
      { title: "Yorumlar dağınık", text: "Misafir geri bildirimi en az dokuz ayrı sitede, farklı dil ve panellerde birikiyor." },
      { title: "Ölçekler farklı", text: "Google 5, HolidayCheck 6, Expedia 10 üzerinden puanlıyor; platformları kıyaslamak mümkün değil." },
      { title: "Cevapsız yorumlar", text: "Hangi yorumun cevaplanmadığını kimse bilmiyor; olumsuz yorumlar gözden kaçıyor." },
    ],
    beforeAfter: {
      before: [
        "Her platforma tek tek girmek gerekiyor.",
        "Google 5, HolidayCheck 6, Expedia 10 üzerinden puanlıyor; kıyas yapılamıyor.",
        "Cevapsız ve olumsuz yorumlar gözden kaçıyor.",
        "Almanca, İngilizce, Rusça yorumlar farklı ekranlarda, farklı formatlarda.",
        "\"Geçen aya göre daha mı iyiyiz?\" sorusunun cevabı Excel'de elle hazırlanıyor.",
      ],
      after: [
        "Tek panel, tek dil, tek ölçek.",
        "Tüm platform puanları 10'luk ölçeğe çevrilir ve yan yana kıyaslanır.",
        "Cevapsız yorumlar tek tıkla listelenir; cevaplama oranı her platform için ölçülür.",
        "Yorumlar olumlu, nötr ve olumsuz olarak otomatik sınıflandırılır.",
        "İki dönem tek tuşla karşılaştırılır; artış ve düşüşler kartlarda görünür.",
      ],
    },
    benefits: [
      { title: "Rapor hazırlama biter", text: "Platformları gezip Excel'de birleştirme işi ortadan kalkar; rapor her an hazırdır." },
      { title: "Olumsuz yorum kaçmaz", text: "Cevapsız ve olumsuz yorumlar filtrelenir; ekip önceliği hemen görür." },
      { title: "Departmana yönelik aksiyon", text: "Temizlik, konum, hizmet, yemek gibi kategori puanları zayıf noktayı gösterir." },
      { title: "Misafir profilini tanıyın", text: "Seyahat tipi ve yorum dili dağılımı satış ve pazarlama hedeflemesine yön verir." },
      { title: "Zincir yönetimi", text: "Birden fazla otel tek kullanıcıyla, üst menüden geçişle yönetilir." },
      { title: "Kurulum yükü yok", text: "Platform bağlantılarını biz tanımlarız; veri kendiliğinden akar." },
    ],
    modules: [
      { title: "Konsolide İtibar Özeti", text: "Tüm platformlar tek tabloda; dört temel gösterge.", items: ["Genel ortalama (10 üzerinden)", "Toplam yorum", "Memnuniyet oranı", "Cevaplama oranı"] },
      { title: "Platform Detay Raporları", text: "Her platform için derinlemesine rapor.", items: ["Puan trendi", "Puan dağılımı", "Kategori puanları", "Misafir profili ve dil"] },
      { title: "Yorum Takibi", text: "Her yorum düzenli bir kartta.", items: ["Olumlu / nötr / olumsuz filtre", "Cevapsız filtre", "Arama ve sıralama", "Çeviri ve otel yanıtı"] },
      { title: "Dönem Karşılaştırma", text: "İstenen iki dönemi tek tuşla karşılaştırma.", items: ["Ortalama değişimi", "Yorum sayısı değişimi", "Memnuniyet ve cevaplama değişimi"] },
      { title: "Ekip ve Yetki", text: "Genel müdür her şeyi, ön büro yalnızca kendi platformlarını görür.", items: ["Otel yöneticisi", "Rol bazlı personel", "Anında geçerli yetki"] },
      { title: "Modüler Paketler", text: "Otele yalnızca satın aldığı raporlar açılır.", items: ["Platform bazlı modül", "Yeni platform ekleme", "Abonelik yönetimi"] },
    ],
    sections: [
      {
        h2: "Hotalyze hangi platformlardaki yorumları toplar?",
        answer:
          "Hotalyze; Google, Tripadvisor, HolidayCheck, Expedia, Agoda, OtelPuan, TopHotels, Zoover ve Check24 olmak üzere dokuz platformdaki yorumları, puanları ve otel yanıtlarını düzenli olarak toplar.",
        table: {
          caption: "Platformlar ve puan ölçekleri",
          head: ["Platform", "Kendi ölçeği"],
          rows: [
            ["Google", "5 üzerinden"],
            ["Tripadvisor", "5 üzerinden"],
            ["HolidayCheck", "6 üzerinden"],
            ["Expedia", "10 üzerinden"],
            ["Agoda", "10 üzerinden"],
            ["OtelPuan", "10 üzerinden"],
            ["TopHotels", "5 üzerinden"],
            ["Zoover", "10 üzerinden"],
            ["Check24", "10 üzerinden"],
          ],
        },
      },
      {
        h2: "Farklı puan ölçekleri nasıl karşılaştırılır?",
        answer:
          "Hotalyze her platformu kendi ölçeğinde gösterir, itibar özetinde ise tüm puanları 10'luk ölçeğe çevirir; böylece HolidayCheck'teki 6 üzerinden bir puan ile Expedia'daki 10 üzerinden bir puan aynı grafikte yan yana durabilir.",
      },
      {
        h2: "Yorumlar nasıl olumlu veya olumsuz sınıflandırılır?",
        answer:
          "Her yorum puanına göre sınıflanır: 10 üzerinden 7,5 ve üzeri olumlu, 5 ve altı olumsuz, arası nötr kabul edilir; tüm platformlarda aynı eşik kullanılır.",
      },
    ],
    features: {
      caption: "Hotalyze özellikleri",
      head: ["Özellik", "Açıklama"],
      rows: [
        ["Veri toplama", "Platform başına ayrı tarayıcı; yorum, puan, otel yanıtı ve platform genel puanı"],
        ["Birleştirme", "Dokuz formattaki veri ortak yapıya; puanlar 10'luk ölçeğe, seyahat tipi ve diller ortak Türkçe etiketlere"],
        ["Yetki", "Süper admin, otel yöneticisi, personel; menü bazlı ve anında geçerli"],
        ["Çoklu otel", "Bir kullanıcı birden fazla otele bağlanır, üst menüden geçiş yapar"],
        ["Güvenli giriş", "E-posta ve şifre, e-postayla şifre sıfırlama; aboneliği biten otelin erişimi otomatik kapanır"],
        ["Altyapı", ".NET 10 Web API, Next.js + React panel, SQL Server, Python veri toplama"],
      ],
    },
    comparison: {
      caption: "Otel itibar takibi yöntemlerinin karşılaştırması",
      head: ["Özellik", "Platformları tek tek gezmek", "Excel ile rapor", "Hotalyze"],
      rows: [
        ["Tüm platformlar tek ekranda", "Hayır", "Elle birleştirilir", "Evet, otomatik"],
        ["Ortak puan ölçeği", "Hayır", "Elle çevrilir", "10'luk ölçek, otomatik"],
        ["Cevapsız yorum listesi", "Platform platform", "Yok", "Tek tıkla"],
        ["Dönem karşılaştırma", "Yok", "Elle", "Tek tuşla"],
        ["Ekip yetkisi", "Ortak şifreler", "Dosya paylaşımı", "Rol bazlı"],
      ],
    },
    pricing: {
      model: "Modüler abonelik: otele yalnızca seçtiği platform raporları açılır. Zincir oteller için çoklu otel paketi.",
      startingPrice: null,
      priceRange: null,
      factors: ["Otel sayısı", "Seçilen platform modülleri", "Kullanıcı sayısı", "Abonelik süresi"],
    },
    setupSteps: [
      { title: "Otelinizi ekleyelim", text: "Otel ve kullanıcılar tanımlanır; yetkiler belirlenir." },
      { title: "Platform bağlantıları", text: "Otelinizin her platformdaki sayfası sisteme tanımlanır; sizin bir şey yapmanız gerekmez." },
      { title: "İlk rapor", text: "Veriler toplanır ve birleştirilir; ilk raporunuz birkaç gün içinde hazır olur." },
      { title: "Günlük kullanım", text: "Ekip cevapsız yorumları takip eder, yönetim dönem karşılaştırmasıyla ilerlemeyi izler." },
    ],
    whyUs: commonWhyUs,
    faqs: [
      { q: "Hotalyze kurulumu için ne yapmamız gerekiyor?", a: "Otelinizin yapması gereken bir şey yok. Platform bağlantılarını biz tanımlarız, veri kendiliğinden akar; ilk raporunuz birkaç gün içinde hazır olur." },
      { q: "Otel zinciri için uygun mu?", a: "Evet. Bir kullanıcı birden fazla otele bağlanabilir ve üst menüden oteller arasında geçiş yapabilir." },
      { q: "Ön büro tüm raporları görür mü?", a: "Hayır. Personel yalnızca rolüne verilen menüleri görür; örneğin yalnızca Google ve Tripadvisor raporları." },
      { q: "Yabancı dildeki yorumlar okunabiliyor mu?", a: "Platform çeviri sunuyorsa orijinal metinle çeviri arasında tek tıkla geçilebilir; yorum dilleri ortak etiketlerde toplanır." },
      { q: "Yalnızca bazı platformları alabilir miyiz?", a: "Evet. Paketler modülerdir; otele yalnızca satın aldığı raporlar açılır." },
      { q: "Abonelik bitince ne olur?", a: "Aboneliği biten veya pasif edilen otelin erişimi otomatik kapanır." },
    ],
    roi: {
      laborLabel: "Aylık platform gezme, yorum toplama ve rapor hazırlama iş gücü",
      laborHint: "Misafir ilişkileri ve yönetimin rapor için harcadığı toplam saat",
      laborHours: 40,
      laborSavingPct: 75,
      lossLabel: "Cevapsız / geç fark edilen olumsuz yorumların aylık tahmini maliyeti",
      lossHint: "Kaybedilen rezervasyon ve indirim baskısı için kendi tahmininiz",
      lossValue: 15000,
      lossSavingPct: 20,
      hourlyCost: 350,
    },
    demoOffer: {
      title: "Otelinizi ekleyelim, ilk itibar raporunuzu görün",
      text: "Platform bağlantılarını biz tanımlayalım; ilk raporunuz birkaç gün içinde hazır olsun. Karar vermeden önce kendi otelinizin tablosunu görün.",
      cta: "İtibar raporu demosu iste",
    },
    sources: [],
    relatedSolutions: ["yazilim", "seo-icerik-pazarlama", "dijital-reklam"],
    relatedPosts: [],
    updatedAt: UPDATED,
  },
];
