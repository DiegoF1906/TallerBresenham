const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/**
 * Dibuja un pixel en el canvas
 */
function plot(x, y) {
    ctx.fillRect(x, canvas.height - y, 2, 2);
}