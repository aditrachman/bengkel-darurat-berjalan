import { DIAGNOSA, RINCIAN_FINAL, totalBiaya } from "@/lib/biaya";
import { rupiah } from "@/lib/gejala";
import { Baris } from "./ui";

type Props = {
  onSetuju: () => void;
  onTolak: () => void;
};

export function RincianBiaya({ onSetuju, onTolak }: Props) {
  const total = totalBiaya(RINCIAN_FINAL);

  return (
    <section className="flex flex-1 flex-col gap-4 px-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <span className="size-2 rounded-full bg-orange" />
        Mekanik sudah tiba · Budi
      </div>

      <div>
        <h1 className="text-2xl font-bold">Rincian biaya final</h1>
        <p className="mt-1 text-sm text-navy/60">
          Perbaikan baru dimulai setelah kamu menyetujui.
        </p>
      </div>

      <div className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-cream text-xs font-semibold text-navy/50">
          Foto
        </span>
        <div>
          <p className="text-xs text-navy/50">Hasil diagnosa</p>
          <p className="text-sm font-semibold">{DIAGNOSA.ringkas}</p>
          <p className="mt-1 text-xs text-navy/60">{DIAGNOSA.catatan}</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
        {RINCIAN_FINAL.map((item) => (
          <Baris key={item.label} label={item.label} nilai={rupiah(item.nilai)} />
        ))}
        <div className="mt-2 flex items-center justify-between border-t border-navy/10 pt-3">
          <span className="text-sm font-semibold">Total</span>
          <span className="text-xl font-bold">{rupiah(total)}</span>
        </div>
      </div>

      <div className="rounded-2xl bg-orange/10 p-4 text-xs leading-relaxed text-navy/70 ring-1 ring-orange/30">
        Tidak ada komponen yang dibongkar atau diganti sebelum kamu menyetujui di layar ini,
        bahkan jika kerusakannya di luar dugaan.
      </div>

      <div className="mt-auto space-y-2 pt-2">
        <button
          type="button"
          onClick={onSetuju}
          className="w-full rounded-2xl bg-orange py-3.5 text-sm font-semibold text-navy"
        >
          Setujui &amp; Mulai Perbaikan
        </button>
        <button
          type="button"
          onClick={onTolak}
          className="w-full rounded-2xl border border-navy/15 py-3.5 text-sm font-semibold"
        >
          Tanya mekanik / Tolak
        </button>
      </div>
    </section>
  );
}
