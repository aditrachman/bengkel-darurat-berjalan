import assert from "node:assert/strict";
import test from "node:test";
import { BATAS_BAYAR_DETIK, RINCIAN_FINAL, detikKeWaktu, totalBiaya } from "./biaya.ts";

test("total rincian final sama dengan jumlah item", () => {
  assert.equal(totalBiaya(RINCIAN_FINAL), 170_000);
});

test("rincian kosong bertotal nol", () => {
  assert.equal(totalBiaya([]), 0);
});

test("hitung mundur memakai format mm:ss", () => {
  assert.equal(detikKeWaktu(BATAS_BAYAR_DETIK), "15:00");
  assert.equal(detikKeWaktu(892), "14:52");
  assert.equal(detikKeWaktu(59), "00:59");
  assert.equal(detikKeWaktu(0), "00:00");
});

test("hitung mundur tidak negatif saat waktu habis", () => {
  assert.equal(detikKeWaktu(-5), "00:00");
});
