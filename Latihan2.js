function runExercises() {
    console.clear(); // bersihkan console sebelum jalan [cite: 273]
    console.log("Latihan 2 Dijalankan!"); 

    // SOAL 1: const
    const universitas = "Universitas Muhammadiyah Kalimantan Timur"; 
    console.log("Nama Universitas:", universitas);

    // SOAL 2: let
    let jumlahMahasiswa = 25; 
    jumlahMahasiswa = jumlahMahasiswa + 5; // Mengoreksi sintaksis
    console.log("Jumlah mahasiswa sekarang:", jumlahMahasiswa);

    // SOAL 3: String
    let namaLengkap = "Ahmad Sahroni"; 
    console.log("Halo, nama saya " + namaLengkap);

    // SOAL 4: Number (Operasi Aritmatika)
    let angka1 = 10; 
    let angka2 = 5; 
    console.log("Hasil penjumlahan:", angka1 + angka2); 
    console.log("Hasil pengurangan:", angka1 - angka2); // Mengoreksi sintaksis
    console.log("Hasil perkalian:", angka1 * angka2);
    console.log("Hasil pembagian:", angka1 / angka2); 

    // SOAL 5: Boolean dan Logika Perbandingan
    let nilaiUjian = 80; 
    let lulusUjian = nilaiUjian >= 70; // Mengoreksi nama variabel agar tidak ambigu
    console.log("Apakah lulus?", lulusUjian); 

    // Contoh if-else sederhana (dari Teori)
    let nilaiLulus = 75; 
    if (nilaiLulus >= 70) { 
        console.log("Selamat, kamu lulus! 🎉"); 
    } else {
        console.log("Maaf, kamu belum lulus ❌"); 
    }
}