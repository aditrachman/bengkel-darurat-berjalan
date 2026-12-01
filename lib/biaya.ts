export type ItemBiaya = { label: string; nilai: number };

export const DIAGNOSA = {
  ringkas: "Ban dalam sobek, katup rusak",
  catatan: "Foto temuan dari mekanik dilampirkan.",
  layanan: "Perbaikan ban",
  unit: "B-03",
};

export const RINCIAN_FINAL: ItemBiaya[] = [
  { label: "Jasa tambal dan pasang ban", nilai: 35_000 },
  { label: "Ban dalam baru", nilai: 85_000 },
  { label: "Biaya layanan on-site", nilai: 50_000 },
];

export const BATAS_BAYAR_DETIK = 15 * 60;

export const NOMOR_VIRTUAL_ACCOUNT = "8808 1234 5678 9012";

export function totalBiaya(items: ItemBiaya[]) {
  return items.reduce((jumlah, item) => jumlah + item.nilai, 0);
}

export function detikKeWaktu(detik: number) {
  const sisa = Math.max(0, Math.floor(detik));
  const menit = Math.floor(sisa / 60);
  const sisaDetik = sisa % 60;
  return `${String(menit).padStart(2, "0")}:${String(sisaDetik).padStart(2, "0")}`;
}
