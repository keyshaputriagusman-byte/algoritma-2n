const prompt = require("prompt-sync")({ sigint: true });

let jumlah = Number(prompt("Jumlah karyawan: "));
let totalGaji = 0;

for (let i = 1; i <= jumlah; i++) {
    let jamKerja = Number(prompt("Jam kerja karyawan " + i + ": "));

    let gaji;

    if (jamKerja > 7) {
        gaji = (7 * 10000) + ((jamKerja - 7) * 15000);
    } else {
        gaji = jamKerja * 10000;
    }

    console.log("Total Gaji : " + gaji);

    totalGaji += gaji;
}

console.log("Total Gaji karyawan : " + totalGaji);