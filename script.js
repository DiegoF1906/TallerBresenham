const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/**
 * Dibuja un pixel en el canvas
 */
function plot(x, y) {
    ctx.fillRect(x, canvas.height - y, 2, 2);
}

/**
 * Dibuja ejes con escala
 */
function dibujarEjes() {
    ctx.beginPath();
    ctx.strokeStyle = "black";
    // Eje X
    ctx.moveTo(0, canvas.height);
    ctx.lineTo(canvas.width, canvas.height);

    // Eje Y
    ctx.moveTo(0, 0);
    ctx.lineTo(0, canvas.height);

    ctx.stroke();
}