"use client";

import { useEffect, useState } from "react";
import {
  BATAS_BAYAR_DETIK,
  DIAGNOSA,
  NOMOR_VIRTUAL_ACCOUNT,
  detikKeWaktu,
} from "@/lib/biaya";
import { rupiah } from "@/lib/gejala";

type Props = {
  total: number;
  onSelesai: () => void;
};

type Metode = "qris" | "va";

export function Pembayaran({ total, onSelesai }: Props) {
  const [metode, setMetode] = useState<Metode>("qris");
  const [sisa, setSisa] = useState(BATAS_BAYAR_DETIK);
  const [berhasil, setBerhasil] = useState(false);
  const [tersalin, setTersalin] = useState(false);

  useEffect(() => {
    if (berhasil) return;
    const id = setInterval(() => setSisa((nilai) => Math.max(0, nilai - 1)), 1000);
    return () => clearInterval(id);
  }, [berhasil]);

  useEffect(() => {
    if (!tersalin) return;
    const id = setTimeout(() => setTersalin(false), 2000);
    return () => clearTimeout(id);
  }, [tersalin]);

  const kedaluwarsa = sisa === 0;

  async function salinNomor() {
    try {
      await navigator.clipboard.writeText(NOMOR_VIRTUAL_ACCOUNT.replaceAll(" ", ""));
      setTersalin(true);
    } catch {
      setTersalin(false);
    }
  }

  if (berhasil) {
    return (
      <section className="flex flex-1 flex-col items-center gap-4 px-5 pt-8 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-green-600 text-3xl text-white">
          ✓
        </span>
        <h1 className="text-2xl font-bold">Pembayaran berhasil</h1>
        <p className="text-sm text-navy/60">
          {rupiah(total)} sudah dibayar lewat {metode === "qris" ? "QRIS" : "Virtual Account"}.
        </p>
        <div className="w-full rounded-2xl bg-white p-4 text-left text-sm ring-1 ring-navy/5">
          <p className="text-navy/60">Bukti perbaikan dan rekam medis kendaraan dikerjakan di kartu
            lain.</p>
        </div>
        <button
          type="button"
          onClick={onSelesai}
          className="mt-auto w-full rounded-2xl bg-navy py-3.5 text-sm font-semibold text-white"
        >
          Kembali ke awal
        </button>
      </section>
    );
  }

  return (
    <section className="flex flex-1 flex-col gap-4 px-5">
      <h1 className="text-2xl font-bold">Pembayaran</h1>

      <div className="flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-white">
        <div>
          <p className="text-xs text-white/60">Total pembayaran</p>
          <p className="text-2xl font-bold">{rupiah(total)}</p>
        </div>
        <p className="text-right text-xs text-white/70">
          {DIAGNOSA.layanan}
          <span className="mt-1 block font-semibold text-white">Unit {DIAGNOSA.unit}</span>
        </p>
      </div>

      <div className="flex rounded-2xl bg-white p-1 ring-1 ring-navy/10">
        {(["qris", "va"] as Metode[]).map((pilihan) => (
          <button
            key={pilihan}
            type="button"
            onClick={() => setMetode(pilihan)}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition ${
              metode === pilihan ? "bg-cream text-navy" : "text-navy/45"
            }`}
          >
            {pilihan === "qris" ? "QRIS" : "Virtual Account"}
          </button>
        ))}
      </div>

      {metode === "qris" ? (
        <div className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-navy/5">
          <p className="text-xs text-navy/55">Pindai dengan aplikasi bank atau dompet digital</p>
          <QrContoh />
          <p className="mt-3 text-xs font-semibold text-navy/70">
            {kedaluwarsa ? "Kode kedaluwarsa" : `Berlaku ${detikKeWaktu(sisa)}`}
          </p>
          <p className="mt-1 text-[11px] text-navy/40">Gambar QR contoh, bukan kode pembayaran sungguhan.</p>
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
          <p className="text-xs text-navy/55">Nomor Virtual Account</p>
          <p className="mt-1 text-lg font-bold tracking-wide">{NOMOR_VIRTUAL_ACCOUNT}</p>
          <button
            type="button"
            onClick={salinNomor}
            className="mt-2 rounded-xl border border-navy/15 px-3 py-1.5 text-xs font-semibold"
          >
            {tersalin ? "Tersalin" : "Salin nomor"}
          </button>
          <p className="mt-3 text-xs font-semibold text-navy/70">
            {kedaluwarsa ? "Batas pembayaran habis" : `Bayar sebelum ${detikKeWaktu(sisa)}`}
          </p>
          <p className="mt-1 text-[11px] text-navy/40">Nomor contoh, bukan rekening sungguhan.</p>
        </div>
      )}

      <p className="text-xs text-navy/55">
        Nominal sama persis dengan rincian yang sudah kamu setujui.
      </p>

      <div className="mt-auto space-y-2 pt-2">
        {kedaluwarsa ? (
          <button
            type="button"
            onClick={() => setSisa(BATAS_BAYAR_DETIK)}
            className="w-full rounded-2xl bg-orange py-3.5 text-sm font-semibold text-navy"
          >
            Buat kode baru
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setBerhasil(true)}
            className="w-full rounded-2xl bg-orange py-3.5 text-sm font-semibold text-navy"
          >
            Saya Sudah Bayar
          </button>
        )}
      </div>
    </section>
  );
}

function QrContoh() {
  return (
    <div className="mx-auto mt-3 size-44 rounded-xl bg-white p-2 ring-1 ring-navy/10">
      <svg viewBox="0 0 29 29" className="h-full w-full" aria-hidden="true">
        <rect width="29" height="29" fill="#fff" />
        {[
          [0, 0],
          [22, 0],
          [0, 22],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} fill="#10203C">
            <rect x={x} y={y} width="7" height="7" />
            <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
            <rect x={x + 2} y={y + 2} width="3" height="3" />
          </g>
        ))}
        {Array.from({ length: 70 }, (_, i) => {
          const x = (i * 7 + 3) % 27;
          const y = (i * 11 + 5) % 27;
          return <rect key={i} x={x} y={y} width="1.5" height="1.5" fill="#10203C" />;
        })}
      </svg>
    </div>
  );
}
