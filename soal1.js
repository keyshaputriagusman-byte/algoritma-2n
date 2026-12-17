const prompt = require('prompt-sync')();
let masuk = Number(prompt("Masukkan jam masuk: "));
let keluar = Number(prompt("Masukkan jam keluar: "));

let lama = keluar - masuk;

if (lama < 0) {
    lama += 12;
}

console.log("Lama bekerja " + lama + " jam");