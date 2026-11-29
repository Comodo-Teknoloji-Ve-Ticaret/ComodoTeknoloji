"use client";

import { Calculator, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { track } from "@/components/analytics/track";
import type { RoiConfig } from "@/data/types";
import { whatsappLink } from "@/lib/site";
import { formatNumber, formatTRY } from "@/lib/utils";
import { NumberField, ResultStat } from "./NumberField";

/**
 * Amortisman (geri dönüş süresi) hesaplayıcı.
 * Tüm değerler kullanıcıya aittir; varsayılanlar yalnızca örnektir ve sayfada öyle belirtilir.
 */
export function PaybackCalculator({ product, config }: { product: string; config: RoiConfig }) {
  const [hours, setHours] = useState(config.laborHours);
  const [laborPct, setLaborPct] = useState(config.laborSavingPct);
  const [hourly, setHourly] = useState(config.hourlyCost);
  const [loss, setLoss] = useState(config.lossValue);
  const [lossPct, setLossPct] = useState(config.lossSavingPct);
  const [investment, setInvestment] = useState(0);
  const [monthlyFee, setMonthlyFee] = useState(0);

  const r = useMemo(() => {
    const laborMonthly = hours * hourly * (laborPct / 100);
    const lossMonthly = loss * (lossPct / 100);
    const grossMonthly = laborMonthly + lossMonthly;
    const netMonthly = grossMonthly - monthlyFee;
    const yearly = netMonthly * 12;
    const paybackMonths = investment > 0 && netMonthly > 0 ? investment / netMonthly : null;
    const threeYear = netMonthly * 36 - investment;
    const savedHoursYear = hours * (laborPct / 100) * 12;
    return { laborMonthly, lossMonthly, grossMonthly, netMonthly, yearly, paybackMonths, threeYear, savedHoursYear };
  }, [hours, laborPct, hourly, loss, lossPct, investment, monthlyFee]);

  const message = [
    `Merhaba, ${product} için amortisman hesabı yaptım:`,
    `Aylık elle iş: ${hours} saat, kayıp/hata: ${formatTRY(loss)}`,
    `Tahmini aylık net kazanç: ${formatTRY(r.netMonthly)}`,
    r.paybackMonths ? `Geri dönüş: ~${formatNumber(r.paybackMonths, 1)} ay` : "Yatırım tutarı için teklif almak istiyorum.",
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      <form className="space-y-5 rounded-2xl border border-border bg-surface p-6" onSubmit={(e) => e.preventDefault()} aria-label="Amortisman hesaplayıcı girdileri">
        <p className="rounded-xl bg-amber/10 px-4 py-3 text-xs text-fg/80">
          Kutulardaki değerler örnektir. Kendi işletmenizin rakamlarını girin; hesap tarayıcınızda yapılır, hiçbir yere gönderilmez.
        </p>
        <NumberField id="roi-hours" label={config.laborLabel} hint={config.laborHint} value={hours} onChange={setHours} max={100000} suffix="saat" />
        <NumberField id="roi-hourly" label="Saatlik iş gücü maliyeti (SGK dahil)" value={hourly} onChange={setHourly} max={100000} suffix="₺" />
        <NumberField id="roi-loss" label={config.lossLabel} hint={config.lossHint} value={loss} onChange={setLoss} max={100000000} suffix="₺" />
        <details className="rounded-xl border border-border p-4" open>
          <summary className="cursor-pointer text-sm font-medium">Beklenen iyileşme (varsayım)</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <NumberField id="roi-laborpct" label="İş gücünde azalma" value={laborPct} onChange={setLaborPct} max={100} suffix="%" />
            <NumberField id="roi-losspct" label="Kayıp / hatada azalma" value={lossPct} onChange={setLossPct} max={100} suffix="%" />
          </div>
          <p className="mt-2 text-xs text-muted">Kendi hedefinizi girin; pilot uygulamada gerçek oranı birlikte ölçüyoruz.</p>
        </details>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id="roi-inv" label="Toplam yatırım (teklif tutarı)" hint="Bilmiyorsanız 0 bırakın, teklif isteyin." value={investment} onChange={setInvestment} max={1000000000} suffix="₺" />
          <NumberField id="roi-fee" label="Aylık lisans / destek" value={monthlyFee} onChange={setMonthlyFee} max={10000000} suffix="₺" />
        </div>
      </form>

      <section aria-live="polite" aria-label="Amortisman sonucu" className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <ResultStat label="Aylık net kazanç" value={formatTRY(r.netMonthly)} sub={`İş gücü ${formatTRY(r.laborMonthly)} + kayıp ${formatTRY(r.lossMonthly)}${monthlyFee ? ` − lisans ${formatTRY(monthlyFee)}` : ""}`} />
          <ResultStat label="Yıllık net kazanç" value={formatTRY(r.yearly)} sub={`${formatNumber(r.savedHoursYear)} saat iş gücü serbest kalır`} />
          <ResultStat
            label="Geri dönüş (amortisman)"
            value={r.paybackMonths ? `${formatNumber(r.paybackMonths, 1)} ay` : "—"}
            sub={r.paybackMonths ? "Yatırım ÷ aylık net kazanç" : investment > 0 ? "Aylık net kazanç pozitif değil" : "Yatırım tutarını girin"}
          />
          <ResultStat label="3 yıllık net etki" value={investment > 0 ? formatTRY(r.threeYear) : "—"} sub="36 ay net kazanç − yatırım" />
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <Calculator className="size-4 text-accent" aria-hidden /> Formül
          </p>
          <p className="mt-2 text-muted">
            Aylık net kazanç = (elle iş saati × saatlik maliyet × iş gücü azalması) + (aylık kayıp × kayıp azalması) − aylık lisans.
            Geri dönüş süresi = toplam yatırım ÷ aylık net kazanç.
          </p>
        </div>

        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("cta_click", { location: "payback_calculator", cta: "whatsapp", product })}
          className="flex h-13 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 font-semibold text-[#05300f] hover:brightness-105"
        >
          <MessageCircle className="size-5" aria-hidden /> Bu hesabı WhatsApp&apos;tan gönderin, teklifi netleştirelim
        </a>
        <p className="text-xs text-muted">
          Sonuç sizin girdiğiniz değerlere dayalı bir ön tahmindir; vergi, finansman ve işletmenize özgü maliyetleri içermez.
        </p>
      </section>
    </div>
  );
}
