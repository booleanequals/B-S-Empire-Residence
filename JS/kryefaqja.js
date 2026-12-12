const viti = document.getElementById("viti");
const lidhjet = document.querySelectorAll(".vija-motion");
viti.textContent=new Date().getFullYear(); //vendos vitin aktual te rreshtit (c)
for(const lidhja of lidhjet){
    lidhja.onmouseenter = function(){
        lidhja.classList.add("vija-aktive");
    };
    lidhja.onmouseleave =function(){
        lidhja.classList.remove("vija-aktive");
    };
}
    const fotot = document.querySelectorAll(".hero-bg");
    const kategorite =document.querySelector(".pronat-tabs");
    const butonat = kategorite.querySelectorAll(".tab");
    let currentSlide = 0;
    let autoSlideTimer;
    let kohaEFotos;

    function goToSlide(index){
        if(index===currentSlide){
            return;
        }
        clearTimeout(kohaEFotos);
        for(const foto of fotot){
            foto.classList.remove("slide-dalese");
        }
        const fotojaEVjeter = fotot[currentSlide];
        const fotojaERe = fotot[index];

        fotojaEVjeter.classList.add("slide-dalese");

        kohaEFotos = setTimeout(function(){
            fotojaEVjeter.classList.remove("slide-dalese");
        }, 570);
        fotojaEVjeter.classList.remove("active");
        fotojaERe.classList.add("active");
        currentSlide=index;

        kategorite.style.setProperty("--slajdi-aktiv", index);

        for(let i = 0; i < butonat.length; i++){
            butonat[i].classList.toggle("active",i===index);
        }
    }
    function resetAutoSlide(){
        clearInterval(autoSlideTimer);
        autoSlideTimer=setInterval(function(){
            const indeksiTjeter = (currentSlide+1)%fotot.length;
            goToSlide(indeksiTjeter);
        }, 3200);        
    }
    for(let i = 0; i<butonat.length; i++){
        butonat[i].onclick =function(){
            goToSlide(i);
            resetAutoSlide();
        };
    }
    resetAutoSlide();

