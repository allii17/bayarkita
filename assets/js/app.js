/* ======================================================
   DARK MODE
====================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // kalau tombol belum ada, buat otomatis
    let userProfile = document.querySelector(".user-profile");

    if (userProfile && !document.getElementById("themeToggle")) {

        let btn = document.createElement("button");

        btn.id = "themeToggle";

        btn.className = "btn btn-outline-secondary btn-sm me-3";

        btn.innerHTML = '<i class="fa-solid fa-moon"></i>';

        userProfile.parentNode.insertBefore(btn, userProfile);

    }

    const btn = document.getElementById("themeToggle");

    // Load Theme
    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }

    }

    if (btn) {

        btn.onclick = function () {

            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {

                localStorage.setItem("theme", "dark");

                btn.innerHTML = '<i class="fa-solid fa-sun"></i>';

            } else {

                localStorage.setItem("theme", "light");

                btn.innerHTML = '<i class="fa-solid fa-moon"></i>';

            }

        }

    }

});