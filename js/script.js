const container = document.getElementById("container");
const texto = document.getElementById("texto");

const isMobile = window.innerWidth < 600;
const total = isMobile ? 180 : 300;
const colunas = isMobile ? 18 : 30;
const coracoes = [];

// Criar corações espalhados
for (let i = 0; i < total; i++) {
  const span = document.createElement("span");
  span.className = "coracao";
  span.textContent = "❤️";

  span.style.left = Math.random() * window.innerWidth + "px";
  span.style.top = Math.random() * window.innerHeight + "px";

  container.appendChild(span);
  coracoes.push(span);
}

// Juntar os corações
function juntarCoracoes() {
  const rect = texto.getBoundingClientRect();
  texto.style.opacity = 1;

  coracoes.forEach((c, i) => {
    const col = i % colunas;
    const row = Math.floor(i / colunas);

    c.style.left = rect.left + col * 18 + "px";
    c.style.top = rect.top + row * 26 + "px";
  });
}

document.addEventListener("mousemove", juntarCoracoes);
document.addEventListener("touchstart", juntarCoracoes);
