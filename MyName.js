const fotos = [
    "MyFotos/foto1.jpg",
    "MyFotos/foto2.jpg",
    "MyFotos/foto3.jpg",
    "MyFotos/foto4.jpg"
];

let indice = 0;

function atualizarFoto() {
    document.getElementById("foto").src = fotos[indice];
}

function proxima() {
    indice++;
    if (indice >= fotos.length) {
        indice = 0;
    }
    atualizarFoto();
}

function voltar() {
    indice--;
    if (indice < 0) {
        indice = fotos.length - 1;
    }
    atualizarFoto();
}