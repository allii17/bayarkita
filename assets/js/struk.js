// ===========================================
// STRUK UNIVERSAL BAYARKITA
// Berlaku untuk semua pembayaran
// ===========================================

function printStruk() {

    const isi = document.getElementById("strukArea").innerHTML;

    const popup = window.open("", "", "width=900,height=700");

    popup.document.write(`
    <!DOCTYPE html>
    <html>
    <head>

        <title>Nur Ali Mahpudin Payment</title>

        <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

        <style>

        body{
            padding:30px;
            font-family:Arial;
        }

        .judul{
            text-align:center;
            margin-bottom:20px;
        }

        .judul h2{
            margin:0;
        }

        </style>

    </head>

    <body>

        <div class="judul">

            <h2>Nur Ali Mahpudin Payment</h2>

            <small>Digital Payment System</small>

        </div>

        ${isi}

    </body>

    </html>
    `);

    popup.document.close();

    popup.focus();

    setTimeout(function(){

        popup.print();

    },500);

}



// ===========================================
// DOWNLOAD PDF
// ===========================================

async function downloadPDF(){

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFontSize(20);

    pdf.text("Nur Ali Mahpudin Payment",20,20);

    pdf.setFontSize(11);

    pdf.text("Digital Payment System",20,28);

    pdf.line(20,32,190,32);

    pdf.text(
        "Nama : "+document.getElementById("sNama").innerText,
        20,
        45
    );

    pdf.text(
        "Nomor : "+document.getElementById("sId").innerText,
        20,
        55
    );

    if(document.getElementById("sProvider")){

        pdf.text(
            "Provider : "+document.getElementById("sProvider").innerText,
            20,
            65
        );

    }

    if(document.getElementById("sNominal")){

        pdf.text(
            "Nominal : "+document.getElementById("sNominal").innerText,
            20,
            75
        );

    }

    pdf.text(
        "Total : "+document.getElementById("sTotal").innerText,
        20,
        90
    );

    pdf.text(
        "Metode : "+document.getElementById("sMetode").innerText,
        20,
        100
    );

    pdf.text(
        "Tanggal : "+document.getElementById("sTanggal").innerText,
        20,
        110
    );

    pdf.setFontSize(13);

    pdf.text("Status : BERHASIL",20,125);

    pdf.line(20,135,190,135);

    pdf.setFontSize(10);

    pdf.text(
        "Terima kasih telah menggunakan Nur Ali Mahpudin Payment.",
        20,
        145
    );

    pdf.save("Bukti-Pembayaran.pdf");

}