const prompt = require("prompt-sync")({ sigint: true });

let peserta = Number(prompt("Masukkan jumlah peserta: "));

let minibus = Math.ceil(peserta / 7);

console.log("Jumlah Minibus = " + minibus);