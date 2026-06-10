function plantarFlor(){

    const jardin = document.getElementById("jardin");
    const mensaje = document.getElementById("mensaje");

    const flor = document.createElement("div");

    flor.classList.add("flor");
    flor.innerHTML = "🌱";

    jardin.appendChild(flor);

    mensaje.innerHTML = "";

    setTimeout(() => {
        flor.classList.add("crecer");
    }, 100);

    setTimeout(() => {
        flor.innerHTML = "🌹";
    }, 1800);

    setTimeout(() => {

        mensaje.innerHTML =
        "💌 Para ti: así como esta rosa florece con paciencia y belleza, deseo que cada uno de tus sueños también florezca. Gracias por iluminar el mundo con tu sonrisa. 🌹❤️✨";

        lanzarCorazones();

    }, 3000);
}

function limpiarJardin(){

    document.getElementById("jardin").innerHTML = "";
    document.getElementById("mensaje").innerHTML = "";

}

function lanzarCorazones(){

    for(let i = 0; i < 15; i++){

        const corazon = document.createElement("div");

        corazon.classList.add("corazon");
        corazon.innerHTML = "❤️";

        corazon.style.left =
        Math.random() * window.innerWidth + "px";

        corazon.style.top =
        (window.innerHeight - 120) + "px";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 4000);
    }
}
