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

    // Escala
    for (let i = 0; i <= 400; i += 40) {
        ctx.fillText(i, i, canvas.height - 5);
        ctx.fillText(i, 5, canvas.height - i);
    }
}

/**
 * Algoritmo de Bresenham
 */
function bresenham(x0, y0, x1, y1, plot) {
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
}