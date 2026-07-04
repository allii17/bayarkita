document.addEventListener("DOMContentLoaded", function () {

    const cekBtn = document.getElementById("cekBtn");
    const bayarBtn = document.getElementById("bayarBtn");

    let dataMahasiswa = null;

    // ================= CEK NIM =================
    cekBtn.addEventListener("click", function () {

        const nim = document.getElementById("nim").value.trim();
        const regex = /^[0-9]{12}$/;

        if (!regex.test(nim)) {
            alert("NIM harus 12 digit angka");
            return;
        }

        const data = billData.spp[nim];

        if (!data) {
            alert("Data mahasiswa tidak ditemukan");
            return;
        }

        dataMahasiswa = data;

        document.getElementById("detailMahasiswa").style.display = "block";
        document.getElementById("listCicilan").style.display = "block";

        document.getElementById("nama").innerText = data.nama;
        document.getElementById("prodi").innerText = data.prodi;
        document.getElementById("semester").innerText = data.semester;

        tampilkanTagihan(data.tagihan);
    });

    // ================= TAMPIL TAGIHAN =================
    function tampilkanTagihan(tagihan) {

        let html = "";
        let no = 1;

        tagihan.forEach(item => {

            html += `
            <tr>
                <td>${no++}</td>
                <td>${item.deskripsi}</td>
                <td>Rp ${item.jumlah.toLocaleString("id-ID")}</td>
                <td>${item.status}</td>
                <td>
                    ${item.status === "Belum Lunas"
                        ? `<input type="checkbox" class="pilihTagihan" value="${item.jumlah}">`
                        : "-"
                    }
                </td>
            </tr>
            `;
        });

        document.getElementById("tbodyTagihan").innerHTML = html;

        document.querySelectorAll(".pilihTagihan").forEach(cb => {
            cb.addEventListener("change", hitungTotal);
        });
    }

    // ================= HITUNG TOTAL =================
    function hitungTotal() {
        let total = 0;

        document.querySelectorAll(".pilihTagihan:checked").forEach(cb => {
            total += parseInt(cb.value);
        });

        document.getElementById("grandTotal").innerText =
            "Rp " + total.toLocaleString("id-ID");
    }

    // ================= METODE PEMBAYARAN (SEPERTI SEMINAR) =================
    document.querySelectorAll('input[name="metode"]').forEach(item => {

        item.addEventListener("change", function () {

            let box = document.getElementById("paymentInfo");

            if (this.value === "va") {

                let va = "8808" + Math.floor(Math.random() * 1000000000);

                box.innerHTML = `
                <div class="alert alert-primary">
                    <h5>Virtual Account</h5>
                    <p><b>No VA :</b> ${va}</p>
                    <hr>
                    Transfer ke salah satu bank berikut:
                    <ul>
                        <li>BCA Virtual Account</li>
                        <li>BNI Virtual Account</li>
                        <li>Mandiri Virtual Account</li>
                        <li>BRI Virtual Account</li>
                    </ul>
                </div>
                `;
            }

           else if (this.value === "qris") {

    let qrcodeId = "qrcode-spp";

    box.innerHTML = `
    <div class="alert alert-success">
        <h5>QRIS Pembayaran</h5>

        <div id="${qrcodeId}"></div>

        <p class="mt-2">
            Berlaku selama 
            <span id="timer">05:00</span>
        </p>
    </div>
    `;

    setTimeout(() => {
        new QRCode(document.getElementById(qrcodeId), {
            text: "SPP-" + Date.now(),
            width: 160,
            height: 160
        });
    }, 100);

    countdownSPP();
}

            else if (this.value === "teller") {

                let kode = "SPP" + Math.floor(Math.random() * 100000);

                box.innerHTML = `
                <div class="alert alert-warning">
                    <h5>Teller / Kasir</h5>
                    <p><b>Kode Bayar:</b> ${kode}</p>
                    <hr>
                    Bisa dibayar di:
                    <ul>
                        <li>Kampus</li>
                        <li>Bank Mitra</li>
                        <li>Indomaret / Alfamart</li>
                    </ul>
                </div>
                `;
            }

        });

    });

    // ================= BAYAR =================
    bayarBtn.addEventListener("click", function () {

        let metode = document.querySelector('input[name="metode"]:checked');

        if (!metode) {
            alert("Pilih metode pembayaran");
            return;
        }

        let total = document.getElementById("grandTotal").innerText;

        if (total === "Rp 0") {
            alert("Pilih cicilan dulu");
            return;
        }

        this.disabled = true;
        this.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Memproses...`;

        setTimeout(() => {

            buatStruk(metode.value, total);
            simpanHistory(metode.value, total);

            this.disabled = false;
            this.innerHTML = `<i class="fa-solid fa-credit-card"></i> Bayar Sekarang`;

        }, 2000);
    });

});

// ================= STRUK =================
function buatStruk(metode, total) {

    document.getElementById("sNama").innerText =
        document.getElementById("nama").innerText;

    document.getElementById("sNim").innerText =
        document.getElementById("nim").value;

    document.getElementById("sTotal").innerText = total;

    document.getElementById("sMetode").innerText = metode.toUpperCase();

    document.getElementById("sTanggal").innerText =
        new Date().toLocaleString("id-ID");

    new bootstrap.Modal(document.getElementById("strukModal")).show();
}

// ================= HISTORY =================
function simpanHistory(metode, total) {

    let data = JSON.parse(localStorage.getItem("history")) || [];

    data.push({
        tanggal: new Date().toLocaleString(),
        pelanggan: document.getElementById("nama").innerText,
        jenis: "SPP",
        total: total,
        metode: metode,
        status: "Berhasil"
    });

    localStorage.setItem("history", JSON.stringify(data));
}
function countdownSPP() {

    // hentikan timer sebelumnya
    if (qrisTimer) {
        clearInterval(qrisTimer);
    }

    let time = 300; // 5 menit

    qrisTimer = setInterval(function () {

        const timer = document.getElementById("timer");

        // kalau user pindah metode pembayaran
        if (!timer) {
            clearInterval(qrisTimer);
            return;
        }

        let m = Math.floor(time / 60);
        let s = time % 60;

        timer.innerHTML =
            String(m).padStart(2, "0") +
            ":" +
            String(s).padStart(2, "0");

        if (time <= 0) {
            clearInterval(qrisTimer);
            timer.innerHTML = "Expired";
            return;
        }

        time--;

    }, 1000);

}