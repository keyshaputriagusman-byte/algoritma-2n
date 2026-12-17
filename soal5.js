const prompt = require("prompt-sync")({ sigint: true });

let golongan = Number(prompt("Masukkan golongan: "));
let pemakaian = Number(prompt("Masukkan pemakaian listrik: "));

let tarif;

if (golongan == 1) {
    tarif = 1000;
} else if (golongan == 2) {
    tarif = 2000;
} else {
    console.log("Golongan tidak valid");
}

if (golongan == 1 || golongan == 2) {
    if (pemakaian < 100) {
        pemakaian = 100;
    }

    let bayar = pemakaian * tarif;

    if (pemakaian >= 1000) {
        bayar = bayar + (bayar * 10 / 100);
    }

    console.log("Total bayar = Rp" + bayar);
}