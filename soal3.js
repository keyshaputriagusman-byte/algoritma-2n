const prompt = require("prompt-sync")({ sigint: true });

let jamMulai = Number(prompt("Jam mulai: "));
let menitMulai = Number(prompt("Menit mulai: "));

let jamSelesai = Number(prompt("Jam selesai: "));
let menitSelesai = Number(prompt("Menit selesai: "));

let mulai = jamMulai * 60 + menitMulai;
let selesai = jamSelesai * 60 + menitSelesai;

let lama = selesai - mulai;

if (lama < 0) {
    lama += 24 * 60;
}

let jam = Math.floor(lama / 60);
let menit = lama % 60;

console.log("Lama (menit) = " + lama);
console.log("Lama = " + jam + " jam " + menit + " menit");