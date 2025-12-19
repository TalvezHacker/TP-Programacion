let colorIndex = 0;
const colores = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

document.addEventListener('DOMContentLoaded', function() {

    document.getElementById('btnCambiar').addEventListener('click', cambiarTexto); 
    document.getElementById('btnPintador').addEventListener('click', colorear);
    document.getElementById('btnDiv').addEventListener('click', esctibirDiv)
    
});

function colorear() {
    console.log ('boton Apretado', colorIndex, 'color', colores[colorIndex]);
    const parrafosPintados = document.querySelectorAll('.parrafoAColorear');
    parrafosPintados.forEach(function(parrafosPintados) {
        parrafosPintados.style.color = colores[colorIndex];
    });
    colorIndex = (colorIndex + 1); // % colores.lenght;
    if (colorIndex > colores.length) {
        colorIndex = 0;
    }
    console.log ('boton Apretado', colorIndex, 'color', colores[colorIndex]);
}
function cambiarTexto() {

    document.getElementById('textoACambiar').textContent = 'Felices vacaciones';


}
function esctibirDiv() {

    document.getElementById('resultados').textContent = 'Nos vemos el anio que viene';


}