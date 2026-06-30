// =======================
// REFERENCIAS
// =======================

const inicio = document.getElementById("inicio");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const constelacion = document.getElementById("constelacion");
const final = document.getElementById("final");

const btnInicio = document.getElementById("btnInicio");
const btnSobre = document.getElementById("btnSobre");
const btnConstelacion = document.getElementById("btnConstelacion");
const btnFinal = document.getElementById("btnFinal");

const musica = document.getElementById("musica");

const textoCarta = document.getElementById("textoCarta");

const mensaje = `Hace un mes comenzó una historia que jamás imaginé que sería tan especial.

Gracias por cada momento, cada conversación, cada risa, cada desvelo compartido, cada partida y cada video.

Este es apenas el Capítulo 1 de una aventura que espero seguir escribiendo con vos.

Te amo muchísimo. ❤️`;
// =======================
// CAMBIO DE PANTALLAS
// =======================

btnInicio.addEventListener("click", () => {

    inicio.classList.add("oculto");
    sobre.classList.remove("oculto");

    musica.volume = 0.35;

    musica.play().catch(()=>{});

});

btnSobre.addEventListener("click", () => {

    btnSobre.classList.add("abierto");

    setTimeout(()=>{

        sobre.classList.add("oculto");

      carta.classList.remove("oculto");

escribirCarta();

    },900);

});

btnConstelacion.addEventListener("click", () => {

    carta.classList.add("oculto");
    constelacion.classList.remove("oculto");

    crearConstelacion();

});

btnFinal.addEventListener("click", () => {

    constelacion.classList.add("oculto");
    final.classList.remove("oculto");

});

// =======================
// FONDO DE ESTRELLAS
// =======================

const fondo = document.getElementById("estrellas");

for(let i=0;i<120;i++){

    const estrella=document.createElement("div");

    estrella.style.position="absolute";
    estrella.style.width="2px";
    estrella.style.height="2px";
    estrella.style.borderRadius="50%";
    estrella.style.background="white";

    estrella.style.left=Math.random()*100+"%";
    estrella.style.top=Math.random()*100+"%";

    estrella.style.opacity=Math.random();

    estrella.style.boxShadow="0 0 10px white";

    estrella.style.animation=`parpadear ${2+Math.random()*4}s infinite alternate`;

    fondo.appendChild(estrella);

}

// =======================
// CONSTELACIÓN
// =======================

function crearConstelacion(){

    const zona=document.getElementById("corazon");

    if(zona.dataset.creado) return;

    zona.dataset.creado=true;

    const svg="http://www.w3.org/2000/svg";

    const dibujo=document.createElementNS(svg,"svg");

    dibujo.setAttribute("viewBox","0 0 500 450");
    dibujo.style.width="100%";

    zona.appendChild(dibujo);

    // corazón matemático

    const puntos=[];

    for(let t=0;t<Math.PI*2;t+=0.18){

        const x=16*Math.pow(Math.sin(t),3);

        const y=
        13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t);

        puntos.push([
            250+x*11,
            210-y*11
        ]);

    }

    // líneas

    const poly=document.createElementNS(svg,"polyline");

    poly.setAttribute(
        "points",
        puntos.map(p=>p.join(",")).join(" ")
    );

    poly.setAttribute("fill","none");
    poly.setAttribute("stroke","#ff2b2b");
    poly.setAttribute("stroke-width","2");

    dibujo.appendChild(poly);

    // estrellas

    puntos.forEach((p,i)=>{

        setTimeout(()=>{

            const c=document.createElementNS(svg,"circle");

            c.setAttribute("cx",p[0]);
            c.setAttribute("cy",p[1]);
            c.setAttribute("r","3.8");

            c.setAttribute("fill","white");

            dibujo.appendChild(c);

        },i*70);

    });

}
function escribirCarta(){

    textoCarta.innerHTML="";

    let i=0;

    function escribir(){

        if(i<mensaje.length){

            const letra = mensaje[i];

            if(letra=="\n"){

                textoCarta.innerHTML+="<br><br>";

            }else{

                textoCarta.innerHTML+=letra;

            }

            i++;

            setTimeout(escribir,35);

        }

    }

    escribir();

}