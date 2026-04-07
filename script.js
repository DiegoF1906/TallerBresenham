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

    // Escala numérica
    for (let i = 0; i <= 400; i += 40) {
        ctx.fillText(i, i, canvas.height - 5);
        ctx.fillText(i, 5, canvas.height - i);
    }
}