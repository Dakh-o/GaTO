const celdas = document.querySelectorAll("td");
const mensaje = document.getElementById("mensaje");
const reiniciar = document.getElementById("reiniciar");

let turno = "X"; // Comienza el jugador X
let juegoActivo = true;

// Combinaciones ganadoras
const combinacionesGanadoras = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Escucha clics en las celdas
celdas.forEach((celda, index) => {
  celda.addEventListener("click", () => {
    if (!juegoActivo || celda.textContent !== "") return;

    celda.textContent = turno;
    celda.style.textAlign = "center";
    celda.style.fontSize = "24px";

    if (verificarGanador()) {
      mensaje.textContent = `¡${turno} ha ganado!`;
      juegoActivo = false;
    } else if (Array.from(celdas).every(c => c.textContent !== "")) {
      mensaje.textContent = "Empate";
      juegoActivo = false;
    } else {
      turno = turno === "X" ? "O" : "X";
      mensaje.textContent = `Turno de ${turno}`;
    }
  });
});

// Verifica si alguien ganó
function verificarGanador() {
  return combinacionesGanadoras.some(combinacion => {
    const [a, b, c] = combinacion;
    return (
      celdas[a].textContent === turno &&
      celdas[b].textContent === turno &&
      celdas[c].textContent === turno
    );
  });
}

// Reiniciar el juego
reiniciar.addEventListener("click", () => {
  celdas.forEach(celda => (celda.textContent = ""));
  turno = "X";
  juegoActivo = true;
  mensaje.textContent = "Turno de X";
});
