// ================= Cek Tagihan =================

const cekBtn = document.getElementById("cekBtn");

cekBtn.addEventListener("click", function () {

    const id = document.getElementById("idPelanggan").value.trim();

    const regex = /^[0-9]{8,12}$/;

    if (!regex.test(id)) {
        alert("Nomor pelanggan harus 8 - 12 digit angka.");
        return;
    }

    // Ambil data Internet
    const data = billData.internet[id];

    if (!data) {
        alert("Nomor pelanggan tidak ditemukan.");
        return;
    }

    cekBtn.disabled = true;

    cekBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm"></span>
        Memeriksa...
    `;

    setTimeout(() => {

        document.getElementById("hasilTagihan").style.display = "block";

        document.getElementById("nama").innerHTML = data.nama;

        document.getElementById("alamat").innerHTML = data.alamat;

        document.getElementById("pokok").innerHTML =
            "Rp " + data.pokok.toLocaleString("id-ID");

        document.getElementById("denda").innerHTML =
            "Rp " + data.denda.toLocaleString("id-ID");

        document.getElementById("total").innerHTML =
            "Rp " + (data.pokok + data.denda).toLocaleString("id-ID");

        document.getElementById("tempo").innerHTML = data.tempo;

        cekBtn.disabled = false;

        cekBtn.innerHTML = `
            <i class="fa-solid fa-magnifying-glass"></i>
            Cek Tagihan
        `;

    }, 1500);

});


// ================= Metode Pembayaran =================

const metode = document.querySelectorAll('input[name="metode"]');

metode.forEach(item => {

    item.addEventListener("change", function () {

        const box = document.getElementById("paymentInfo");

        // Virtual Account

        if (this.value == "va") {

            let va = "8808" + Math.floor(Math.random() * 100000000);

            box.innerHTML = `

            <div class="alert alert-primary">

                <h5>Virtual Account</h5>

                <p><b>No VA :</b> ${va}</p>

                <hr>

                <ul>

                    <li>BCA Virtual Account</li>

                    <li>BNI Virtual Account</li>

                    <li>Mandiri Virtual Account</li>

                    <li>BRI Virtual Account</li>

                </ul>

            </div>

            `;

        }

        // QRIS

        if (this.value == "qris") {

            box.innerHTML = `

            <div class="alert alert-success">

                <h5>Pembayaran QRIS</h5>

                <div id="qrcode"></div>

                <p class="mt-3">

                    Berlaku selama

                    <span id="timer">

                        05:00

                    </span>

                </p>

            </div>

            `;

            new QRCode(document.getElementById("qrcode"), {

                text: "BayarInternet-" + Date.now(),

                width: 180,

                height: 180

            });

            countdown();

        }

        // Teller

        if (this.value == "teller") {

            let kode = "NET" + Math.floor(Math.random() * 100000);

            box.innerHTML = `

            <div class="alert alert-warning">

                <h5>Pembayaran Teller</h5>

                <p>

                    Kode Pembayaran :

                    <b>${kode}</b>

                </p>

                <hr>

                <ul>

                    <li>Indomaret</li>

                    <li>Alfamart</li>

                    <li>Kantor Pos</li>

                    <li>Gerai Mitra Internet</li>

                </ul>

            </div>

            `;

        }

    });

});


// ================= Countdown QRIS =================

function countdown() {

    let time = 300;

    let timer = setInterval(function () {

        let m = Math.floor(time / 60);

        let s = time % 60;

        document.getElementById("timer").innerHTML =

            String(m).padStart(2, '0')

            +

            ":"

            +

            String(s).padStart(2, '0');

        time--;

        if (time < 0) {

            clearInterval(timer);

            document.getElementById("timer").innerHTML = "Expired";

        }

    }, 1000);

}


// ================= Tombol Bayar =================

document.getElementById("bayarBtn").onclick = function () {

    let metode = document.querySelector('input[name="metode"]:checked');

    if (!metode) {

        alert("Pilih metode pembayaran.");

        return;

    }

    this.disabled = true;

    this.innerHTML = `

    <span class="spinner-border spinner-border-sm"></span>

    Memproses...

    `;

    setTimeout(() => {

        buatStruk(metode.value);

        simpanHistory(metode.value);

        this.disabled = false;

        this.innerHTML = `

        <i class="fa-solid fa-credit-card"></i>

        Bayar Sekarang

        `;

    }, 2500);

};


// ================= Simpan Riwayat =================

function simpanHistory(metode) {

    let data = JSON.parse(localStorage.getItem("history")) || [];

    data.push({

        tanggal: new Date().toLocaleString(),

        pelanggan: document.getElementById("nama").innerHTML,

        jenis: "Internet",

        total: document.getElementById("total").innerHTML,

        metode: metode,

        status: "Berhasil"

    });

    localStorage.setItem("history", JSON.stringify(data));

}


// ================= Struk =================

function buatStruk(metode) {

    document.getElementById("sNama").innerHTML =
        document.getElementById("nama").innerHTML;

    document.getElementById("sId").innerHTML =
        document.getElementById("idPelanggan").value;

    document.getElementById("sTotal").innerHTML =
        document.getElementById("total").innerHTML;

    document.getElementById("sMetode").innerHTML =
        metode.toUpperCase();

    document.getElementById("sTanggal").innerHTML =
        new Date().toLocaleString("id-ID");

    new bootstrap.Modal(document.getElementById("strukModal")).show();

}


// ================= Print =================

function printStruk() {

    let isi = document.getElementById("strukArea").innerHTML;

    let w = window.open("", "", "width=800,height=700");

    w.document.write(isi);

    w.document.close();

    w.print();

}


// ================= Download PDF =================

async function downloadPDF() {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFontSize(18);

    pdf.text("Bukti Pembayaran Internet", 20, 20);

    pdf.setFontSize(12);

    pdf.text("Nama : " + document.getElementById("sNama").innerText, 20, 40);

    pdf.text("Nomor Pelanggan : " + document.getElementById("sId").innerText, 20, 50);

    pdf.text("Total : " + document.getElementById("sTotal").innerText, 20, 60);

    pdf.text("Metode : " + document.getElementById("sMetode").innerText, 20, 70);

    pdf.text("Tanggal : " + document.getElementById("sTanggal").innerText, 20, 80);

    pdf.text("Status : BERHASIL", 20, 90);

    pdf.save("Struk-Internet.pdf");

}