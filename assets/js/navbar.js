const page = window.location.pathname.split("/").pop();

let title = "ALI PAYMENT";

switch (page) {

    case "":
    case "index.html":
        title = "Dashboard";
        break;

    case "bayar-pln.html":
        title = "Pembayaran PLN";
        break;

    case "bayar-pdam.html":
        title = "Pembayaran PDAM";
        break;

    case "bayar-internet.html":
        title = "Pembayaran Internet";
        break;

    case "bayar-seminar.html":
        title = "Pembayaran Seminar";
        break;

    case "spp.html":
        title = "Pembayaran SPP";
        break;

    case "pulsa.html":
        title = "Isi Pulsa";
        break;

    case "paket.html":
        title = "Paket Data";
        break;

    case "riwayat.html":
        title = "Riwayat Transaksi";
        break;
}

// =====================
// Judul Halaman
// =====================

const pageTitle = document.getElementById("pageTitle");

if (pageTitle) {
    pageTitle.innerText = title;
}

// =====================
// User Profile
// =====================

const profile = document.querySelector(".user-profile");

if (profile) {

    profile.innerHTML = `

        <div class="d-flex align-items-center">

          

                <i class="fa-solid fa-user"></i>

            </div>

            <div class="ms-2">

                <div class="fw-bold">
                    Nur Ali Mahpudin
                </div>

                <small class="text-success">

                    <i class="fa-solid fa-circle" style="font-size:8px"></i>

                    Online

                </small>

            </div>

        </div>

    `;

}