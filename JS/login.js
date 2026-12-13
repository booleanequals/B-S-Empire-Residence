const fotot = ["Horizonti.png", "Refleks.png", "shtepite.png"];
const koha = 6000;
const sfondi = document.getElementById("sfondi");
const slides = fotot.map(function (emri, i) {
    const d = document.createElement("div");
    d.className = "foto" + (i === 0 ? " active" : "");
    d.style.backgroundImage = 'url("../Images/' + emri + '")';
    sfondi.appendChild(d);
    return d;
});
let aktive = 0;
if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () {
        slides[aktive].classList.remove("active");
        aktive = (aktive + 1) % slides.length;
        slides[aktive].classList.add("active");
    }, koha);
}

document.getElementById("viti").textContent = new Date().getFullYear();

const forma = document.getElementById("forma");
const mesazhi = forma.querySelector(".mesazh-forme");
forma.querySelectorAll(".shfaq-fjalekalimin").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const inp = btn.previousElementSibling;
        const fshehur = inp.type === "password";
        inp.type = fshehur ? "text" : "password";
        btn.textContent = fshehur ? "Fshih" : "Shfaq";
    });
});
function gabim(inp, tekst) {
    const fusha = inp.closest(".fushe");
    fusha.classList.toggle("ka-gabim", !!tekst);
    fusha.querySelector(".gabim").textContent = tekst || "";
    return !tekst;
}
const v = (id) => document.getElementById(id);
const emailOk = (x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim());

forma.addEventListener("submit", function (e) {
    e.preventDefault();
    mesazhi.textContent = "";
    let ok = gabim(v("email"), emailOk(v("email").value) ? "" : "Shkruaj një email të vlefshëm.");
    ok = gabim(v("fjalekalimi"), v("fjalekalimi").value ? "" : "Shkruaj fjalëkalimin.") && ok;
    if (ok) {
        mesazhi.textContent = "Po hyn në llogari...";
    }
});