/* =========================================
   MUTIS EXPLORE
   SISTEM LAPORAN KELOMPOK 8
   TANPA UPLOAD - FILE LANGSUNG DARI WEBSITE
========================================= */

// Nama file laporan di folder website
const FILE_LAPORAN = "laporan-kelompok-8.pdf";

// Informasi laporan
const NAMA_LAPORAN = "Laporan Perancangan dan Pengembangan Kelompok 8";

// Mengambil elemen HTML
const infoLaporan = document.getElementById("infoSumberLaporan");
const statusLaporan = document.getElementById("statusFileLaporan");
const areaLaporan = document.getElementById("isiCuplikanLaporan");
const kotakViewer = document.getElementById("kotakCuplikanLaporan");

// Menampilkan informasi laporan
if (infoLaporan) {
    infoLaporan.textContent = NAMA_LAPORAN;
}

if (statusLaporan) {
    statusLaporan.textContent = "Laporan tersedia dan siap dibuka.";
}

// Alamat file PDF
function alamatLaporan() {
    return FILE_LAPORAN;
}

// Membuka laporan dalam website
function bukaLaporan() {

    if (!areaLaporan || !kotakViewer) return;

    areaLaporan.innerHTML = "";

    const iframe = document.createElement("iframe");

    iframe.src = alamatLaporan();
    iframe.title = NAMA_LAPORAN;

    iframe.style.width = "100%";
    iframe.style.height = "750px";
    iframe.style.border = "none";
    iframe.style.borderRadius = "10px";

    areaLaporan.appendChild(iframe);

    document.getElementById("judulViewerLaporan").textContent =
        NAMA_LAPORAN;

    kotakViewer.style.display = "block";

    kotakViewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Download laporan
function downloadLaporan() {

    const link = document.createElement("a");

    link.href = alamatLaporan();
    link.download = FILE_LAPORAN;

    document.body.appendChild(link);
    link.click();
    link.remove();

}

// Membuka laporan di tab baru
function bukaTabBaru() {

    window.open(
        alamatLaporan(),
        "_blank",
        "noopener"
    );

}

// Mencetak laporan
function cetakLaporan() {

    const jendela = window.open(
        alamatLaporan(),
        "_blank"
    );

    if (!jendela) {
        alert("Izinkan pop-up untuk membuka laporan.");
    }

}

// Menutup viewer
function tutupViewer() {

    if (kotakViewer) {
        kotakViewer.style.display = "none";
    }

    if (areaLaporan) {
        areaLaporan.innerHTML = "";
    }

}

// Menghubungkan tombol kartu
function hubungkanTombol(id, fungsi) {

    const tombol = document.getElementById(id);

    if (tombol) {
        tombol.addEventListener("click", fungsi);
    }

}

hubungkanTombol("btnCardBuka", bukaLaporan);
hubungkanTombol("btnCardCetak", cetakLaporan);
hubungkanTombol("btnCardDownload", downloadLaporan);

hubungkanTombol("btnBukaTabBaru", bukaTabBaru);
hubungkanTombol("btnCetakLaporan", cetakLaporan);
hubungkanTombol("btnDownloadLaporan", downloadLaporan);
hubungkanTombol("btnTutupViewerLaporan", tutupViewer);

// Klik kartu untuk membuka laporan
const kartuLaporan = document.getElementById("kartuFileLaporan");

if (kartuLaporan) {

    kartuLaporan.addEventListener("click", function(e) {

        if (e.target.closest("button")) return;

        bukaLaporan();

    });

}

console.log("Sistem laporan Mutis Explore berhasil dijalankan.");