const fotoA = document.getElementById("foto-a");
const fotoB = document.getElementById("foto-b");
const blloku = document.querySelector(".pershkrimi-prones");

const shigjetaMajtas = document.getElementById("prona-paraprake");
const shigjetaDjathtas = document.getElementById("prona-tjeter");

const emriKategorise = document.getElementById("kategoria-prones");
const titulli = document.getElementById("titulli-pronave");
const pershkrimi = document.getElementById("pershkrimi-prones");
const lokacionet = document.getElementById("lokacionet");

const pronat = [
    {
        kategoria: "Vilat",
        titulli: "Tre botë private.",
        pershkrimi: "B&amp;S Empire Residences prezanton koleksionin e vilave private në 3 zona: " +
            "<b>Panorama në Mramor</b>, <b>Oniks në Siqevë</b> dhe <b>Vera në Makoc</b>.<br><br> " +
            "Pishina që shkëlqejnë në natë, tarraca mbi horizont dhe hapësira të rrethuara nga pylli " +
            "ku privatësia është e paprekshme. Siguri dhe roje 24/7. Zero kompromise.<br><br> " +
            "<b>Kjo është vetëm pamja nga jashtë. Gati për më shumë?</b>",
        fotot: [
            "trailer.vila1.png",
            "trailer.vila2.png",
            "trailer.vila3.png"
        ],
        lokacionet: ["Mramor", "Siqevë", "Makoc"],
        alt: "Vilë me pishinë."
    },
    {
        kategoria: "Banesat",
        titulli: "Katër adresa urbane.",
        pershkrimi: "B&amp;S Empire Residences prezanton koleksionin e banesave moderne në 4 zona të Prishtinës: " +
            "<b>Veternik</b>, <b>Matiçan (kah Prishtina e Re – Lindje)</b>, <b>Rruga C</b> dhe " +
            "<b>Përballë Rrugës B</b>.<br><br> " +
            "Pamje që sundojnë kryeqytetin, siguri dhe roje 24/7, dhe një ekosistem VIP poshtë shtëpisë " +
            "ku si banor gëzon trajtim dhe benefite të veçanta.<br><br> " +
            "<b>Nga rruga duket vetëm xhami. Jeta e vërtetë është brenda.</b>",
        fotot: [
            "trailer.banesat1.png",
            "trailer.banesat2.png",
            "trailer.banesat3.png",
            "trailer.banesat4.png"
        ],
        lokacionet: ["Veternik", "Matiçan", "Rruga C", "Rruga B"],
        alt: "Kompleks banesash."
    },
    {
        kategoria: "Shtëpitë",
        titulli: "Aty ku qetësia bëhet luks.",
        pershkrimi: "B&amp;S Empire Residences prezanton koleksionin e shtëpive moderne në një zonë të vetme: " +
            "<b>Bërnicë e Epërme</b>.<br><br> " +
            "Pas perimetrit të ruajtur me siguri dhe roje 24/7, shtrihet një lagje elitare ku gjelbërimi, " +
            "hapësira dhe arkitektura bashkohen në harmoni. Çdo nivel fsheh një surprizë të re dhe çdo " +
            "rrugicë të çon më lart drejt një pamjeje që nuk harrohet.<br><br> " +
            "<b>Nga jashtë sheh vetëm portat. Hyr dhe zbulo çfarë fshihet pas tyre.</b>",
        fotot: ["trailer.shtepite.png"],
        lokacionet: ["Bërnicë e Epërme"],
        alt: "Lagje me shtëpi moderne."
    }
];

let kategoriaAktive = 0;
let fotojaAktive = 0;
let kohaEFotos;
let fotoAktuale = fotoA;
let animacioniNeVijim = false;

for (let k = 0; k < pronat.length; k++) {
    for (let f = 0; f < pronat[k].fotot.length; f++) {
        const foto = new Image();
        foto.src = "../Images/" + pronat[k].fotot[f];
    }
}

function perditesoLokacionin() {
    const emrat = pronat[kategoriaAktive].lokacionet;
    lokacionet.innerHTML = "";

    for (let i = 0; i < emrat.length; i++) {
        const lokacioni = document.createElement("span");
        lokacioni.className = "lokacioni";
        lokacioni.textContent = emrat[i];

        if (i === fotojaAktive) {
            lokacioni.classList.add("lokacioni-aktiv");
            lokacioni.setAttribute("aria-current", "location");
        }

        lokacionet.appendChild(lokacioni);
    }
}

function ndroFoton(drejtimi) {
    const prona = pronat[kategoriaAktive];
    const hyrese = fotoAktuale === fotoA ? fotoB : fotoA;
    const dalese = fotoAktuale;

    hyrese.src = "../Images/" + prona.fotot[fotojaAktive];
    hyrese.alt = prona.alt;
    hyrese.removeAttribute("aria-hidden");
    hyrese.className = "foto-prones";

    if (drejtimi === 1) {
        hyrese.classList.add("nga-djathtas");
    }

    if (drejtimi === -1) {
        hyrese.classList.add("nga-majtas");
    }

    void hyrese.offsetWidth;
    hyrese.classList.remove("nga-djathtas", "nga-majtas");
    hyrese.classList.add("aktive");

    dalese.className = "foto-prones";
    dalese.setAttribute("aria-hidden", "true");

    if (drejtimi === 1) {
        dalese.classList.add("shkon-majtas");
    }

    if (drejtimi === -1) {
        dalese.classList.add("shkon-djathtas");
    }

    fotoAktuale = hyrese;
    perditesoLokacionin();
}

function shkruajTekstin() {
    const prona = pronat[kategoriaAktive];

    emriKategorise.textContent = prona.kategoria;
    titulli.textContent = prona.titulli;
    pershkrimi.innerHTML = prona.pershkrimi;
}

function ndroTekstin() {
    blloku.classList.add("fshihet");

    setTimeout(function () {
        shkruajTekstin();
        blloku.classList.remove("fshihet");
    }, 400);
}

function fotojaTjeter() {
    fotojaAktive++;

    if (fotojaAktive >= pronat[kategoriaAktive].fotot.length) {
        fotojaAktive = 0;
    }

    ndroFoton(0);
    caktoFotonTjeter();
}

function caktoFotonTjeter() {
    clearTimeout(kohaEFotos);

    if (pronat[kategoriaAktive].fotot.length > 1) {
        kohaEFotos = setTimeout(fotojaTjeter, 6500);
    }
}

function levizGalerine(drejtimi) {
    if (animacioniNeVijim) {
        return;
    }

    animacioniNeVijim = true;
    kategoriaAktive = (kategoriaAktive + drejtimi + pronat.length) % pronat.length;
    fotojaAktive = 0;

    ndroFoton(drejtimi);
    ndroTekstin();
    caktoFotonTjeter();

    setTimeout(function () {
        animacioniNeVijim = false;
    }, 400);
}

shigjetaMajtas.onclick = function () {
    levizGalerine(-1);
};

shigjetaDjathtas.onclick = function () {
    levizGalerine(1);
};

shkruajTekstin();
perditesoLokacionin();
caktoFotonTjeter();