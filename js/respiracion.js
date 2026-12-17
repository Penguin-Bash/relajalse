
const fases = [
    {
        imagen: "img/espirar.svg",
        texto: "ESPIRA"
    },
    {
        imagen: "img/inspirar.svg",
        texto: "INSPIRA"
    }
];

let indice = 0;

const imagen = document.getElementById("respiracion");
const titulo = document.getElementById("titulo-respiracion");

setInterval(() => {

    indice = (indice + 1) % fases.length;

    imagen.src = fases[indice].imagen;

    titulo.textContent = fases[indice].texto;

}, 3500);
