document.addEventListener("DOMContentLoaded", function () {

    const tbody = document.getElementById("tbodyHistory");
    const kosong = document.getElementById("dataKosong");

    tampilkanRiwayat();

    function tampilkanRiwayat() {

        let history = JSON.parse(localStorage.getItem("history")) || [];

        tbody.innerHTML = "";

        if (history.length === 0) {

            kosong.style.display = "block";
            return;

        }

        kosong.style.display = "none";

        history.reverse();

        history.forEach((item, index) => {

            tbody.innerHTML += `
                <tr>

                    <td>${index + 1}</td>

                    <td>${item.tanggal}</td>

                    <td>${item.pelanggan}</td>

                    <td>
                        <span class="badge bg-primary">
                            ${item.jenis}
                        </span>
                    </td>

                    <td>${item.total}</td>

                    <td>${item.metode}</td>

                    <td>
                        <span class="badge bg-success">
                            ${item.status}
                        </span>
                    </td>

                    <td>

                        <button
                            class="btn btn-sm btn-info detailBtn"
                            data-index="${index}">

                            <i class="fa-solid fa-eye"></i>

                        </button>

                    </td>

                </tr>
            `;

        });

        tombolDetail(history);

    }

    function tombolDetail(history) {

        document.querySelectorAll(".detailBtn").forEach(btn => {

            btn.addEventListener("click", function () {

                let data = history[this.dataset.index];

                document.getElementById("dTanggal").innerText =
                    data.tanggal;

                document.getElementById("dNama").innerText =
                    data.pelanggan;

                document.getElementById("dJenis").innerText =
                    data.jenis;

                document.getElementById("dMetode").innerText =
                    data.metode;

                document.getElementById("dTotal").innerText =
                    data.total;

                document.getElementById("dStatus").innerHTML =
                    `<span class="badge bg-success">${data.status}</span>`;

                new bootstrap.Modal(
                    document.getElementById("detailModal")
                ).show();

            });

        });

    }

});
// ================= SEARCH =================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    document.querySelectorAll("#tbodyHistory tr").forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(keyword) ? "" : "none";

    });

});

// ================= FILTER =================

const filter = document.getElementById("filterJenis");

filter.addEventListener("change", function () {

    const jenis = this.value.toLowerCase();

    document.querySelectorAll("#tbodyHistory tr").forEach(row => {

        if (jenis === "") {

            row.style.display = "";

            return;

        }

        const isi = row.children[3].innerText.toLowerCase();

        row.style.display = isi.includes(jenis) ? "" : "none";

    });

});

// ================= HAPUS SEMUA =================

const hapusBtn = document.getElementById("hapusBtn");

hapusBtn.addEventListener("click", function () {

    if (!confirm("Yakin ingin menghapus seluruh riwayat transaksi?")) {

        return;

    }

    localStorage.removeItem("history");

    alert("Riwayat berhasil dihapus.");

    location.reload();

});
// ================= PRINT =================

function printRiwayat() {

    let isi = document.querySelector(".modal-body").innerHTML;

    let win = window.open("", "", "width=800,height=700");

    win.document.write(`
        <html>

        <head>

            <title>Print Detail</title>

            <link
                href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
                rel="stylesheet">

        </head>

        <body class="p-4">

            <h3>Detail Transaksi</h3>

            <hr>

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

    pdf.text("Detail Riwayat Transaksi",20,20);

    pdf.setFontSize(12);

    pdf.text(
        "Tanggal : " +
        document.getElementById("dTanggal").innerText,
        20,
        40
    );

    pdf.text(
        "Nama : " +
        document.getElementById("dNama").innerText,
        20,
        50
    );

    pdf.text(
        "Jenis : " +
        document.getElementById("dJenis").innerText,
        20,
        60
    );

    pdf.text(
        "Total : " +
        document.getElementById("dTotal").innerText,
        20,
        70
    );

    pdf.text(
        "Metode : " +
        document.getElementById("dMetode").innerText,
        20,
        80
    );

    pdf.text(
        "Status : " +
        document.getElementById("dStatus").innerText,
        20,
        90
    );

    pdf.save("riwayat-transaksi.pdf");

}