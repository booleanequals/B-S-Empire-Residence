const viti = document.getElementById("viti");
const forma = document.getElementById("forma");
const email = document.getElementById("email");
const fjalekalimi = document.getElementById("fjalekalimi");
const butoniShfaq = document.getElementById("shfaq-fjalekalimin");
const lidhjaFjalekalimit = document.getElementById("harrova-fjalekalimin");
const mesazhi = document.getElementById("mesazh-forme");

viti.textContent = new Date().getFullYear();

butoniShfaq.onclick = function () {
    if (fjalekalimi.type === "password") {
        fjalekalimi.type = "text";
        butoniShfaq.textContent = "Fshih";
        butoniShfaq.setAttribute("aria-label", "Fshih fjalëkalimin");
    } else {
        fjalekalimi.type = "password";
        butoniShfaq.textContent = "Shfaq";
        butoniShfaq.setAttribute("aria-label", "Shfaq fjalëkalimin");
    }
};

lidhjaFjalekalimit.onclick = function (ngjarja) {
    ngjarja.preventDefault();
    mesazhi.textContent = "Rivendosja e fjalëkalimit ende nuk është aktive.";
};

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

    shfaqGabimin(email, emailIVlefshem ? "" : "Shkruaj një email të vlefshëm.");
    shfaqGabimin(fjalekalimi, fjalekalimi.value ? "" : "Shkruaj fjalëkalimin.");

    if (!emailIVlefshem) {
        email.focus();
        return;
    }

    if (!fjalekalimi.value) {
        fjalekalimi.focus();
        return;
    }

    mesazhi.textContent = "Formulari është plotësuar. Hyrja në llogari ende nuk është aktive.";
};