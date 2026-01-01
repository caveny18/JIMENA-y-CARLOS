// CONTADOR REGRESIVO
const countdown = document.getElementById("countdown");
const weddingDate = new Date("August 15, 2026 16:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    countdown.innerHTML = "";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  countdown.innerHTML = `${days} días para el gran día`;
}, 1000);
