const fotot = ["Refleks.png", "shtepite.png", "Horizonti.png"];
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
    let ok = true;
    ["emri", "mbiemri"].forEach(function (id) {
        ok = gabim(v(id), v(id).value.trim() ? "" : "Plotëso këtë fushë.") && ok;
    });
    ok = gabim(v("email"), emailOk(v("email").value) ? "" : "Shkruaj një email të vlefshëm.") && ok;
    ok = gabim(v("telefoni"), /^\+?[0-9\s]{8,15}$/.test(v("telefoni").value.trim()) ? "" : "Shkruaj një numër telefoni të vlefshëm.") && ok;
    const fj = v("fjalekalimi").value;
    ok = gabim(v("fjalekalimi"), fj.length >= 8 ? "" : "Fjalëkalimi duhet të ketë të paktën 8 karaktere.") && ok;
    ok = gabim(v("konfirmo"), v("konfirmo").value === fj ? "" : "Fjalëkalimet nuk përputhen.") && ok;
    ok = gabim(v("kushtet"), v("kushtet").checked ? "" : "Duhet të pajtohesh me kushtet.") && ok;
    if (ok) {
        mesazhi.textContent = "Llogaria u krijua me sukses.";
    }
});