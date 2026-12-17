const prompt = require("prompt-sync")({ sigint: true });

let bulan = Number(prompt("Masukkan bulan saat ini: "));
let n = Number(prompt("Masukkan jumlah bulan ke depan: "));

let hasil = ((bulan - 1 + n) % 12) + 1;

console.log("Bulan pernikahan = " + hasil);