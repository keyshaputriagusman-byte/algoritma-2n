const prompt = require("prompt-sync")({ sigint: true });

let masuk = Number(prompt("Masukkan jam masuk: "));
let keluar = Number(prompt("Masukkan jam keluar: "));

let lama = keluar - masuk;

if (lama < 0) {
    lama += 12;
}

let biaya = 2000;

if (lama > 2) {
    biaya += (lama - 2) * 500;
}

console.log("Lama parkir = " + lama + " jam");
console.log("Biaya = " + biaya);