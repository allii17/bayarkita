document.addEventListener("DOMContentLoaded", function () {

    const cekBtn = document.getElementById("cekBtn");
    const bayarBtn = document.getElementById("bayarBtn");

    if (!cekBtn || !bayarBtn) return;

    let pelanggan = null;
    let timerInterval = null;

    // ==========================
    // CEK PAKET
    // ==========================

    cekBtn.addEventListener("click", function () {

        const nomor = document.getElementById("idPelanggan").value.trim();
        const provider = document.getElementById("provider").value;
        const nominal = document.getElementById("nominal").value;

        if (provider === "") {
            alert("Silakan pilih provider.");
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(nomor)) {
            alert("Nomor HP harus diawali 08 dan terdiri dari 10-13 digit.");
            return;
        }

        if (nominal === "") {
            alert("Silakan pilih paket internet.");
            return;
        }

        cekBtn.disabled = true;

        cekBtn.innerHTML = `
            <span class="spinner-border spinner-border-sm"></span>
            Memeriksa...
        `;

        setTimeout(function () {

            const data = billData.paket[nomor];

            cekBtn.disabled = false;

            cekBtn.innerHTML = `
                <i class="fa-solid fa-magnifying-glass"></i>
                Cek Paket
            `;

            if (!data) {
                alert("Nomor HP tidak ditemukan.");
                return;
            }

            // Validasi provider
            if (data.provider !== provider) {
                alert("Provider tidak sesuai dengan nomor yang terdaftar.");
                return;
            }

            pelanggan = data;

            document.getElementById("hasilTagihan").style.display = "block";

            document.getElementById("nama").innerText = data.nama;
            document.getElementById("providerText").innerText = data.provider;
            document.getElementById("nomor").innerText = nomor;

            document.getElementById("previewNomor").innerText = nomor;
            document.getElementById("previewProvider").innerText = data.provider;

            updatePreview();

        }, 1000);

    });

    // ==========================
    // UPDATE PREVIEW
    // ==========================

    document.getElementById("nominal").addEventListener("change", updatePreview);

    function updatePreview() {

        const paket = document.getElementById("nominal");

        const nominal = parseInt(paket.value) || 0;

        document.getElementById("previewNominal").innerText =
            paket.options[paket.selectedIndex].text;

        document.getElementById("total").innerText =
            "Rp " + nominal.toLocaleString("id-ID");

    }
        // ==========================
    // METODE PEMBAYARAN
    // ==========================

    document.querySelectorAll('input[name="metode"]').forEach(function (radio) {

        radio.addEventListener("change", function () {

            const paymentInfo = document.getElementById("paymentInfo");

            paymentInfo.innerHTML = "";

            if (timerInterval) {
                clearInterval(timerInterval);
            }

            if (this.value === "va") {

                const va = "8808" + Math.floor(Math.random() * 999999999);

                paymentInfo.innerHTML = `

                <div class="alert alert-primary">

                    <h5>Virtual Account</h5>

                    <h4>${va}</h4>

                    <hr>

                    <ul class="mb-0">
                        <li>BCA Virtual Account</li>
                        <li>BNI Virtual Account</li>
                        <li>Mandiri Virtual Account</li>
                        <li>BRI Virtual Account</li>
                    </ul>

                </div>

                `;

            }

            else if (this.value === "qris") {

                paymentInfo.innerHTML = `

                <div class="alert alert-success">

                    <h5>Scan QRIS</h5>

                    <div id="qrcode" class="my-3"></div>

                    <p>
                        Berlaku :
                        <span id="timer">05:00</span>
                    </p>

                </div>

                `;

                new QRCode(document.getElementById("qrcode"), {
                    text: "ALI PAYMENT-" + Date.now(),
                    width: 200,
                    height: 200
                });

                startTimer();

            }

            else {

                paymentInfo.innerHTML = `

                <div class="alert alert-warning">

                    <h5>Pembayaran Teller</h5>

                    <p>
                        Silakan datang ke loket pembayaran
                        ALI PAYMENT terdekat.
                    </p>

                </div>

                `;

            }

        });

    });

    // ==========================
    // TIMER QRIS
    // ==========================

    function startTimer() {

        let waktu = 300;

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

            }

            waktu--;

        }, 1000);

    }

    // ==========================
    // BAYAR
    // ==========================

    bayarBtn.addEventListener("click", function () {

        if (!pelanggan) {
            alert("Silakan cek paket terlebih dahulu.");
            return;
        }

        const metode =
            document.querySelector('input[name="metode"]:checked');

        if (!metode) {
            alert("Pilih metode pembayaran.");
            return;
        }

        const nominal =
            parseInt(document.getElementById("nominal").value);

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
// ==========================
// STRUK
// ==========================

function buatStruk(metode, nominal) {

    const metodeText = {
        va: "Virtual Account",
        qris: "QRIS",
        teller: "Teller / Kasir"
    };

    const paket = document.getElementById("nominal");

    document.getElementById("sNama").innerText =
        document.getElementById("nama").innerText;

    document.getElementById("sId").innerText =
        document.getElementById("nomor").innerText;

    document.getElementById("sProvider").innerText =
        document.getElementById("providerText").innerText;

    document.getElementById("sNominal").innerText =
        paket.options[paket.selectedIndex].text;

    document.getElementById("sTotal").innerText =
        "Rp " + nominal.toLocaleString("id-ID");

    document.getElementById("sMetode").innerText =
        metodeText[metode];

    document.getElementById("sTanggal").innerText =
        new Date().toLocaleString("id-ID");

    new bootstrap.Modal(
        document.getElementById("strukModal")
    ).show();

}

// ==========================
// SIMPAN RIWAYAT
// ==========================

function simpanHistory(metode, nominal) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.push({

        tanggal: new Date().toLocaleString("id-ID"),

        pelanggan: document.getElementById("nama").innerText,

        jenis: "Paket Data",

        total: "Rp " + nominal.toLocaleString("id-ID"),

        metode: metode.toUpperCase(),

        status: "Berhasil"

    });

    localStorage.setItem("history", JSON.stringify(history));

}

// ==========================
// PRINT
// ==========================

function printStruk() {

    const isi = document.getElementById("strukArea").innerHTML;

    const win = window.open("", "", "width=900,height=700");

    win.document.write(`
        <html>
        <head>
            <title>ALI PAYMENT</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="p-4">
            ${isi}
        </body>
        </html>
    `);

    win.document.close();

    win.onload = function () {

        win.print();

        win.close();

    };

}

// ==========================
// DOWNLOAD PDF
// ==========================

async function downloadPDF() {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFont("helvetica");

    pdf.setFontSize(18);
    pdf.text("ALI PAYMENT", 20, 20);

    pdf.setFontSize(12);

    pdf.text("Nama : " + document.getElementById("sNama").innerText, 20, 40);
    pdf.text("Nomor HP : " + document.getElementById("sId").innerText, 20, 50);
    pdf.text("Provider : " + document.getElementById("sProvider").innerText, 20, 60);
    pdf.text("Paket : " + document.getElementById("sNominal").innerText, 20, 70);
    pdf.text("Total : " + document.getElementById("sTotal").innerText, 20, 80);
    pdf.text("Metode : " + document.getElementById("sMetode").innerText, 20, 90);
    pdf.text("Tanggal : " + document.getElementById("sTanggal").innerText, 20, 100);
    pdf.text("Status : BERHASIL", 20, 110);

    pdf.save("Struk-Paket-Data.pdf");

}