document.addEventListener("DOMContentLoaded", function () {

    const cekBtn = document.getElementById("cekBtn");
    const bayarBtn = document.getElementById("bayarBtn");

    let pelanggan = null;
    let timerInterval = null;

    // ================= CEK NOMOR =================

    cekBtn.addEventListener("click", function () {

        const nomor = document.getElementById("idPelanggan").value.trim();
        const provider = document.getElementById("provider").value;

        if (provider == "") {
            alert("Pilih provider terlebih dahulu.");
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(nomor)) {
            alert("Nomor HP harus 10-13 digit dan diawali 08");
            return;
        }

        pelanggan = {
            nama: "Pelanggan " + provider,
            nomor: nomor,
            provider: provider
        };

        document.getElementById("hasilTagihan").style.display = "block";

        document.getElementById("nama").innerText = pelanggan.nama;
        document.getElementById("providerText").innerText = provider;
        document.getElementById("nomor").innerText = nomor;

        document.getElementById("previewNomor").innerText = nomor;
        document.getElementById("previewProvider").innerText = provider;

        updatePreview();

    });

    // ================= NOMINAL =================

    document.getElementById("nominal").addEventListener("change", updatePreview);

    document.getElementById("customNominal").addEventListener("keyup", updatePreview);

    function updatePreview() {

        let nominal = document.getElementById("nominal").value;

        let custom = document.getElementById("customNominal").value;

        if (custom != "") {
            nominal = custom;
        }

        nominal = parseInt(nominal) || 0;

        document.getElementById("previewNominal").innerHTML =
            "Rp " + nominal.toLocaleString("id-ID");

        document.getElementById("total").innerHTML =
            "Rp " + nominal.toLocaleString("id-ID");

    }

    // ================= METODE PEMBAYARAN =================

    document.querySelectorAll('input[name="metode"]').forEach(radio => {

        radio.addEventListener("change", function () {

            const paymentInfo = document.getElementById("paymentInfo");

            paymentInfo.innerHTML = "";

            if (timerInterval) {
                clearInterval(timerInterval);
            }

            if (this.value == "va") {

                let va = "8808" + Math.floor(Math.random() * 999999999);

                paymentInfo.innerHTML = `
                    <div class="alert alert-primary">

                        <h5>Virtual Account</h5>

                        <h4>${va}</h4>

                        <hr>

                        Transfer ke salah satu bank berikut :

                        <ul class="mb-0 mt-2">

                            <li>BCA Virtual Account</li>

                            <li>BNI Virtual Account</li>

                            <li>Mandiri Virtual Account</li>

                            <li>BRI Virtual Account</li>

                        </ul>

                    </div>
                `;

            }

            else if (this.value == "qris") {

paymentInfo.innerHTML = `
<div class="alert alert-success">

    <div class="row align-items-center">

        <div class="col-md-6">

            <h5>
                <i class="fa-solid fa-qrcode"></i>
                Scan QRIS
            </h5>

            <hr>

            <h6>Batas Waktu Pembayaran</h6>

            <h2 class="text-danger">
                <span id="timer">05:00</span>
            </h2>

            <small class="text-muted">
                QR akan otomatis kedaluwarsa setelah waktu habis.
            </small>

        </div>

        <div class="col-md-6 text-center">

            <div id="qrcode"></div>

        </div>

    </div>

</div>
`;
    new QRCode(document.getElementById("qrcode"), {

        text: "BayarKita-" + Date.now(),

        width: 220,

        height: 220

    });

    document.getElementById("qrcode").style.width = "220px";
    document.getElementById("qrcode").style.height = "220px";

    startTimer();


            }

            else {

                paymentInfo.innerHTML = `
                    <div class="alert alert-warning">

                        <h5>Bayar di Teller / Kasir</h5>

                        Silakan datang ke loket pembayaran terdekat.

                    </div>
                `;

            }

        });

    });
        // ================= TIMER QRIS =================

    function startTimer() {

        let waktu = 300; // 5 menit

        const timer = document.getElementById("timer");

        timerInterval = setInterval(function () {

            let menit = Math.floor(waktu / 60);

            let detik = waktu % 60;

            timer.innerHTML =
                String(menit).padStart(2, "0") +
                ":" +
                String(detik).padStart(2, "0");

            if (waktu <= 0) {

                clearInterval(timerInterval);

                timer.innerHTML = "EXPIRED";

                alert("QRIS telah kedaluwarsa.");

            }

            waktu--;

        }, 1000);

    }

    // ================= BAYAR =================

    bayarBtn.addEventListener("click", function () {

        if (!pelanggan) {

            alert("Silakan cek nomor HP terlebih dahulu.");

            return;

        }

        let metode = document.querySelector('input[name="metode"]:checked');

        if (!metode) {

            alert("Pilih metode pembayaran.");

            return;

        }

        let nominal = document.getElementById("customNominal").value;

        if (nominal == "") {

            nominal = document.getElementById("nominal").value;

        }

        nominal = parseInt(nominal);

        if (!nominal || nominal <= 0) {

            alert("Pilih nominal pulsa.");

            return;

        }

        this.disabled = true;

        this.innerHTML = `
            <span class="spinner-border spinner-border-sm"></span>
            Memproses...
        `;

        setTimeout(() => {

            buatStruk(metode.value, nominal);

            simpanHistory(metode.value, nominal);

            this.disabled = false;

            this.innerHTML = `
                <i class="fa-solid fa-credit-card"></i>
                Bayar Sekarang
            `;

        }, 2000);

    });

});
// ================= STRUK =================

function buatStruk(metode, nominal) {

    let metodeText = "";

    if (metode === "va") {

        metodeText = "Virtual Account";

    } else if (metode === "qris") {

        metodeText = "QRIS";

    } else {

        metodeText = "Teller / Kasir";

    }

    document.getElementById("sNama").innerText =
        document.getElementById("nama").innerText;

    document.getElementById("sId").innerText =
        document.getElementById("nomor").innerText;

    document.getElementById("sProvider").innerText =
        document.getElementById("providerText").innerText;

    document.getElementById("sNominal").innerText =
        "Rp " + nominal.toLocaleString("id-ID");

    document.getElementById("sTotal").innerText =
        "Rp " + nominal.toLocaleString("id-ID");

    document.getElementById("sMetode").innerText =
        metodeText;

    document.getElementById("sTanggal").innerText =
        new Date().toLocaleString("id-ID");

    new bootstrap.Modal(
        document.getElementById("strukModal")
    ).show();

}

// ================= HISTORY =================

function simpanHistory(metode, nominal) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.push({

        tanggal: new Date().toLocaleString("id-ID"),

        pelanggan: document.getElementById("nama").innerText,

        jenis: "Isi Pulsa",

        total: "Rp " + nominal.toLocaleString("id-ID"),

        metode: metode.toUpperCase(),

        status: "Berhasil"

    });

    localStorage.setItem(

        "history",

        JSON.stringify(history)

    );

}

// ================= PRINT =================

function printStruk() {

    let isi = document.getElementById("strukArea").innerHTML;

    let win = window.open("", "", "width=900,height=700");

    win.document.write(`
        <html>
        <head>
            <title>Print Struk</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="p-4">
            ${isi}
        </body>
        </html>
    `);

    win.document.close();

    win.print();

}

// ================= PDF =================

async function downloadPDF() {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFontSize(18);
    pdf.text("Bukti Pembayaran Pulsa", 20, 20);

    pdf.setFontSize(12);

    pdf.text(
        "Nama : " +
        document.getElementById("sNama").innerText,
        20,
        40
    );

    pdf.text(
        "Nomor HP : " +
        document.getElementById("sId").innerText,
        20,
        50
    );

    pdf.text(
        "Provider : " +
        document.getElementById("sProvider").innerText,
        20,
        60
    );

    pdf.text(
        "Nominal : " +
        document.getElementById("sNominal").innerText,
        20,
        70
    );

    pdf.text(
        "Total : " +
        document.getElementById("sTotal").innerText,
        20,
        80
    );

    pdf.text(
        "Metode : " +
        document.getElementById("sMetode").innerText,
        20,
        90
    );

    pdf.text(
        "Tanggal : " +
        document.getElementById("sTanggal").innerText,
        20,
        100
    );

    pdf.text(
        "Status : BERHASIL",
        20,
        110
    );

    pdf.save("struk-pulsa.pdf");

}