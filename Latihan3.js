function cekKelulusan() {
  console.clear();
  let nilai = document.getElementById("nilaiInput").value;

  if (nilai === "") {
    console.log("Silakan masukkan nilai terlebih dahulu.");
    return;
  }

  nilai = parseInt(nilai);

  if (nilai >= 70) {
    console.log("Nilai Anda:", nilai, ". Selamat, Anda LULUS!");
  } else {
    console.log("Nilai Anda:", nilai, ". Maaf, Anda GAGAL.");
  }
}