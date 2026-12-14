const IMG="../Images/";
const SHOW_PRICES_TO_ALL=false;
const C={
 banesat:{label:"Banesat",items:[
  {n:"Horizonti",img:"trailer.banesat1.png",d:"Banesa me ndriçim natyror, tarracë private dhe shërbime në katin përdhes: market, kafe dhe autolarje. Çdo kat ruan privatësinë dhe dritën.",loc:"Prishtinë, Dardani",q:"Dardani Prishtinë",area:"55 – 90 m²",rooms:"1 – 3 dhoma gjumi",price:"65.000 – 90.000 €",f:["Tarracë private","Parking nëntokësor","Market dhe shërbime","Siguri 24/7"]},
  {n:"Monolit",img:"trailer.banesat2.png",d:"Ndërtesa me 6 hyrje, restorant të firmës dhe zbritje për banorët në çdo shërbim të zonës.",loc:"Prishtinë, Arbëria",q:"Arbëria Prishtinë",area:"60 – 105 m²",rooms:"1 – 3 dhoma gjumi",price:"70.000 – 105.000 €",f:["6 hyrje","Restorant i firmës","Parking nëntokësor","Siguri 24/7"]},
  {n:"Refleks",img:"trailer.banesat3.png",d:"Banesa luksoze me pamje të hapur, hapësira të gjera dhe rojë që lëvizin ditë e natë.",loc:"Prishtinë, Veternik",q:"Veternik Prishtinë",area:"70 – 120 m²",rooms:"2 – 4 dhoma gjumi",price:"80.000 – 120.000 €",f:["Pamje e hapur","Autolarje","Market","Siguri 24/7"]},
  {n:"Guri",img:"trailer.banesat4.png",d:"Zona më e gjerë e banesave: hapësira deri në 140 m², garazhe nëntokësore dhe të gjitha shërbimet në këmbë.",loc:"Prishtinë, Lakrishtë",q:"Lakrishtë Prishtinë",area:"90 – 140 m²",rooms:"2 – 4 dhoma gjumi",price:"90.000 – 140.000 €",f:["Garazhë nëntokë","2 restorante","Market","Siguri 24/7"]}]},
 vilat:{label:"Vilat",items:[
  {n:"Panorama",img:"trailer.vila1.png",d:"Vila me pishinë private, oborr ku luhet edhe futboll dhe pamje nga natyra, larg fqinjëve për privatësi të plotë.",loc:"Mramor",q:"Mramor Prishtinë",area:"220 – 420 m²",rooms:"4 – 6 dhoma gjumi",price:"240.000 – 380.000 €",f:["Pishinë private","Oborr i madh","Parking nëntokësor","Siguri 24/7"]},
  {n:"Oniks",img:"trailer.vila2.png",d:"Vila të ndara me hapësirë, restorant luksoz me pamje nga lumi dhe qyteti dhe market në zonë.",loc:"Siqevë",q:"Siqevë Prishtinë",area:"240 – 440 m²",rooms:"4 – 6 dhoma gjumi",price:"260.000 – 420.000 €",f:["Pishinë private","Restorant me pamje","Market në zonë","Siguri 24/7"]},
  {n:"Vera",img:"trailer.vila3.png",d:"Zona me më shumë gjelbërim: vila me tarracë, oborr të gjerë dhe garazhë private nëntokësore.",loc:"Makoc",q:"Makoc Prishtinë",area:"260 – 480 m²",rooms:"5 – 6 dhoma gjumi",price:"280.000 – 480.000 €",f:["Tarracë e madhe","Pishinë","Garazhë private","Siguri 24/7"]}]},
 shtepite:{label:"Shtëpitë",items:[
  {n:"Shtëpia 2-katëshe",img:"trailer.shtepite.png",d:"Shtëpi moderne me garazh për 3-4 makina dhe oborr të gjelbëruar. 40 shtëpi në një zonë të vetme.",loc:"Prishtinë, Matiçan",q:"Matiçan Prishtinë",area:"140 – 220 m²",rooms:"3 – 4 dhoma gjumi",price:"180.000 – 240.000 €",f:["Garazh 3-4 makina","Oborr privat","2 markete","Siguri 24/7"]},
  {n:"Shtëpia moderne",img:"shtepite.png",d:"Linja të pastra, xhama të mëdhenj dhe ndriçim që të shoqëron në çdo hapësirë. Oborr privat dhe garazh për 4 makina.",loc:"Prishtinë, Matiçan",q:"Matiçan Prishtinë",area:"210 – 320 m²",rooms:"4 – 5 dhoma gjumi",price:"230.000 – 310.000 €",f:["Dizajn modern","Garazh 4 makina","Oborr i gjelbëruar","Siguri 24/7"]},
  {n:"Shtëpia 3-katëshe",img:"Refleks.png",d:"Tre nivele me tarracë, hapësirë për familje të mëdha dhe restorant me tarracë afër zonës.",loc:"Prishtinë, Matiçan",q:"Matiçan Prishtinë",area:"260 – 380 m²",rooms:"5 – 6 dhoma gjumi",price:"290.000 – 400.000 €",f:["3 kate","Tarracë","Garazh 4 makina","Siguri 24/7"]}]}
};
let member=false;try{member=!!localStorage.getItem("bsUser")}catch(_){}
const $=id=>document.getElementById(id), keys=Object.keys(C), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const h=location.hash.slice(1).split("-");               // #banesat-2 = kategoria + zona
let cat=keys.includes(h[0])?h[0]:keys[0], i=Math.min(Math.max(+h[1]||0,0),C[cat].items.length-1), f=0, timer;
const bgs=[...document.querySelectorAll(".bg")];
const open=()=>member||SHOW_PRICES_TO_ALL;

function render(){
  const items=C[cat].items, it=items[i];
  $("cats").innerHTML=keys.map(k=>`<button data-k="${k}" class="${k===cat?"on":""}">${C[k].label}</button>`).join("");
  $("subs").innerHTML=items.map((x,j)=>`<button data-j="${j}" class="${j===i?"on":""}">${x.n}</button>`).join("");
  $("name").textContent=it.n; $("desc").textContent=it.d; $("area").textContent=it.area; $("rooms").textContent=it.rooms;
  $("loc").innerHTML=`${it.loc}<br><a href="https://www.google.com/maps/search/${encodeURIComponent(it.q)}" target="_blank" rel="noopener">Shiko në hartë</a>`;
  $("price").className=open()?"gold":"locked";
  $("price").innerHTML=open()?"nga "+it.price:`<span class="blur" aria-hidden="true">000.000 – 000.000 €</span><span class="lockmsg">Çmimin e shohin vetëm anëtarët</span><span class="acts"><a href="login.html" data-auth>Hyr dhe shiko çmimin</a><a href="register.html" data-auth>Krijo llogari</a></span>`;
  $("feat").innerHTML=it.f.map(x=>`<li>${x}</li>`).join("");
  $("prog").innerHTML=items.map((_,j)=>`<span class="${j===i?"on":""}"></span>`).join("");
  history.replaceState(null,"","#"+cat+"-"+i);
  f^=1; const on=bgs[f]; on.style.backgroundImage=`url("${IMG+it.img}")`; on.classList.add("on"); bgs[f^1].classList.remove("on");
  if(!reduce) on.animate([{transform:"scale(1.04)"},{transform:"scale(1.12) translate(-1.5%,-1%)"}],{duration:12000,fill:"forwards",easing:"ease-in-out"});
  clearInterval(timer); timer=setInterval(()=>step(1),10000);
}
function step(d){const n=C[cat].items.length;i=(i+d+n)%n;render()}
$("cats").onclick=e=>{const k=e.target.dataset.k;if(k){cat=k;i=0;render()}};
$("subs").onclick=e=>{const j=e.target.dataset.j;if(j!==undefined){i=+j;render()}};
$("prev").onclick=()=>step(-1); $("next").onclick=()=>step(1);
addEventListener("keydown",e=>{if($("modal").hidden){if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}else if(e.key==="Escape")closeM()});

document.addEventListener("click",e=>{if(e.target.closest("[data-auth]")){try{localStorage.setItem("bsNext",location.pathname.split("/").pop()+"#"+cat+"-"+i)}catch(_){}}});

const modal=$("modal"), form=$("mf"), secs=[...form.querySelectorAll("section")];
let ms=0, tick=null;
const TIMES=["10:00","12:00","14:00","16:00","18:00"], MODES=["Vizitë në vend","Telefonatë","Video thirrje"];
const radios=(name,list)=>list.map((t,k)=>`<label class="slot"><input type="radio" name="${name}" value="${t}"${k===0?" checked":""}><span>${t}</span></label>`).join("");
$("slots").innerHTML=radios("ora",TIMES); $("modes").innerHTML=radios("mode",MODES);
$("md").min=new Date().toISOString().split("T")[0];

function go(n){
  ms=n; secs.forEach((s,k)=>s.hidden=k!==n);
  [...$("steps").children].forEach((s,k)=>s.classList.toggle("on",k<=Math.min(n,2)));
  $("steps").hidden=$("foot").hidden=n===3; $("bk").hidden=n===0;
  $("nx").textContent=n===2?"Konfirmo terminin":"Vazhdo"; $("me").hidden=true;
}
function problem(d){
  if(ms===0){
    if(d.emri.trim().length<2||d.mbiemri.trim().length<2) return "Shkruaj emrin dhe mbiemrin.";
    if(d.tel.replace(/\D/g,"").length<8) return "Shkruaj një numër telefoni të vlefshëm (min. 8 shifra).";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) return "Shkruaj një email të vlefshëm.";
    if(d.qyteti.trim().length<2) return "Na thuaj ku gjendesh (qyteti ose lagjja).";
  }
  if(ms===1&&!d.data) return "Zgjidh datën e terminit.";
  return "";
}
function longDate(v){const D=["e diel","e hënë","e martë","e mërkurë","e enjte","e premte","e shtunë"],M=["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","nëntor","dhjetor"],t=new Date(v+"T12:00:00");return isNaN(t)?v:D[t.getDay()]+", "+t.getDate()+" "+M[t.getMonth()]+" "+t.getFullYear()}
function summary(d){
  const it=C[cat].items[i], rows=[["Prona",C[cat].label+" - "+it.n],["Emri",d.emri+" "+d.mbiemri],["Telefoni",d.tel],["Email",d.email],["Ku gjendesh",d.qyteti],["Data",longDate(d.data)+", ora "+d.ora],["Mënyra",d.mode],["Tema",d.tema]];
  if(d.shenim.trim()) rows.push(["Shënim",d.shenim.trim()]);
  const sum=$("sum"); sum.innerHTML="";
  rows.forEach(r=>{const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=r[0];dd.textContent=r[1];sum.append(dt,dd)});
}
function openM(){
  const it=C[cat].items[i]; $("mp").textContent=C[cat].label+" - "+it.n;
  try{const k=JSON.parse(localStorage.getItem("bsKontakt")||"{}"); ["emri","mbiemri","tel","email","qyteti"].forEach(n=>{if(k[n]&&!form[n].value)form[n].value=k[n]}); if(!form.emri.value){const u=localStorage.getItem("bsUser"); if(u&&!u.includes("@"))form.emri.value=u}}catch(_){}
  go(0); modal.hidden=false; form.emri.focus();
}
function closeM(){ clearInterval(tick); if(ms===3){location.href="kryefaqja.html";return} modal.hidden=true; $("offer").focus() }
function finish(d){
  const it=C[cat].items[i];
  try{
    const all=JSON.parse(localStorage.getItem("bsTermine")||"[]"); all.push({prona:C[cat].label+" - "+it.n,...d,krijuar:new Date().toISOString()});
    localStorage.setItem("bsTermine",JSON.stringify(all));
    localStorage.setItem("bsKontakt",JSON.stringify({emri:d.emri,mbiemri:d.mbiemri,tel:d.tel,email:d.email,qyteti:d.qyteti}));
  }catch(_){}
  $("dp").textContent=`${d.emri}, termini yt është ${longDate(d.data)}, ora ${d.ora}. Do të kontaktojmë në ${d.tel}.`;
  go(3); let s=8; $("cd").textContent=`Po të kthejmë në kryefaqe për ${s} sekonda.`;
  tick=setInterval(()=>{s--; if(s<=0){clearInterval(tick);location.href="kryefaqja.html"}else $("cd").textContent=`Po të kthejmë në kryefaqe për ${s} sekonda.`},1000);
}
$("offer").onclick=openM; $("mx").onclick=closeM; $("home").onclick=()=>{location.href="kryefaqja.html"};
$("bk").onclick=()=>go(ms-1);
modal.onclick=e=>{if(e.target===modal)closeM()};
form.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(form)), p=problem(d);
  if(p){$("me").textContent=p;$("me").hidden=false;return}
  if(ms===0)go(1); else if(ms===1){summary(d);go(2)} else if(ms===2)finish(d);
};
render();