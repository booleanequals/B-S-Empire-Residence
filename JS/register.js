const viti = document.getElementById("viti");
const forma = document.getElementById("forma");
const mesazhi = document.getElementById("mesazh-forme");

const emri = document.getElementById("emri");
const mbiemri = document.getElementById("mbiemri");
const email = document.getElementById("email");
const telefoni = document.getElementById("telefoni");
const fjalekalimi = document.getElementById("fjalekalimi");
const konfirmo = document.getElementById("konfirmo");
const kushtet = document.getElementById("kushtet");

viti.textContent = new Date().getFullYear();

const butonat = forma.querySelectorAll(".shfaq-fjalekalimin");

butonat.forEach(function (butoni) {
    butoni.onclick = function () {
        const fusha = document.getElementById(butoni.getAttribute("aria-controls"));
        const eshteFshehur = fusha.type === "password";
        const veprimi = eshteFshehur ? "Fshih" : "Shfaq";
        const emertimi = fusha.id === "konfirmo"
            ? "konfirmimin e fjalëkalimit"
            : "fjalëkalimin";

        fusha.type = eshteFshehur ? "text" : "password";
        butoni.textContent = veprimi;
        butoni.setAttribute("aria-label", veprimi + " " + emertimi);
    };
});

function shfaqGabimin(fusha, teksti) {
    const grupi = fusha.closest(".fushe");
    grupi.querySelector(".gabim").textContent = teksti;

    if (teksti) {
        grupi.classList.add("ka-gabim");
        fusha.setAttribute("aria-invalid", "true");
    } else {
        grupi.classList.remove("ka-gabim");
        fusha.removeAttribute("aria-invalid");
    }
}

forma.onsubmit = function (ngjarja) {
    ngjarja.preventDefault();
    mesazhi.textContent = "";

    const emailIVlefshem = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const numri = telefoni.value.trim().replace(/\s/g, "");
    const telefoniIVlefshem = /^\+?[0-9]{8,15}$/.test(numri);

    let gabimiKonfirmimit = "";

    if (konfirmo.value === "") {
        gabimiKonfirmimit = "Konfirmo fjalëkalimin.";
    } else if (konfirmo.value !== fjalekalimi.value) {
        gabimiKonfirmimit = "Fjalëkalimet nuk përputhen.";
    }

    const kontrollet = [
        [emri, emri.value.trim() ? "" : "Shkruaj emrin."],
        [mbiemri, mbiemri.value.trim() ? "" : "Shkruaj mbiemrin."],
        [email, emailIVlefshem ? "" : "Shkruaj një email të vlefshëm."],
        [telefoni, telefoniIVlefshem ? "" : "Shkruaj një numër telefoni të vlefshëm."],
        [fjalekalimi, fjalekalimi.value.length >= 8 ? "" : "Përdor të paktën 8 karaktere."],
        [konfirmo, gabimiKonfirmimit],
        [kushtet, kushtet.checked ? "" : "Duhet të pajtohesh me kushtet."]
    ];

    let fushaEPareMeGabim = null;

    for (let i = 0; i < kontrollet.length; i++) {
        const fusha = kontrollet[i][0];
        const gabimi = kontrollet[i][1];

        shfaqGabimin(fusha, gabimi);

        if (gabimi && fushaEPareMeGabim === null) {
            fushaEPareMeGabim = fusha;
        }
    }

    if (fushaEPareMeGabim !== null) {
        fushaEPareMeGabim.focus();
        return;
    }

    mesazhi.textContent = "Formulari është plotësuar. Regjistrimi ende nuk është aktiv.";
};