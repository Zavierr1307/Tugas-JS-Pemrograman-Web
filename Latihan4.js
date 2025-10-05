function ubahDenganId() {
    const paragrafId = document.getElementById("teks-id");
    paragrafId.textContent = "Teks ini diubah lewat getElementById().";
    paragrafId.style.color = "blue";
    paragrafId.style.fontWeight = "bold";
    console.log("Elemen diubah via ID.");
}

function ubahDenganQuery() {
    const paragrafClass = document.querySelector(".teks-class");
    paragrafClass.textContent = "Teks ini diubah lewat querySelector().";
    paragrafClass.style.color = "red";
    paragrafClass.style.fontStyle = "italic";
    console.log("Elemen diubah via Query Selector.");
}