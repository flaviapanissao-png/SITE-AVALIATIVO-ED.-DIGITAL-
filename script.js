// --- DADOS DA PÁGINA ---
const periodos = [
    { title: "Paleolítico", desc: "Idade da Pedra Lascada: caça, coleta e a descoberta do fogo." },
    { title: "Mesolítico", desc: "Transição e adaptação ao fim da última era glacial." },
    { title: "Neolítico", desc: "Revolução Agrícola: sedentarismo e domesticação de animais." }
];

const descobertas = [
    { title: "Pintura Rupestre", text: "A primeira forma de comunicação visual da humanidade." },
    { title: "Roda", text: "Invenção que revolucionou o transporte e o comércio." },
    { title: "Metalurgia", text: "O fim da pré-história com a manipulação de metais." }
];

// --- RENDERIZAÇÃO DINÂMICA ---
function initData() {
    // Renderiza Cards
    const grid = document.getElementById('grid-periodos');
    grid.innerHTML = periodos.map(p => `
        <article class="card">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
        </article>
    `).join('');

    // Renderiza Carrossel
    const track = document.getElementById('carousel-track');
    track.innerHTML = descobertas.map(d => `
        <div class="carousel-item">
            <h3>${d.title}</h3>
            <p>${d.text}</p>
        </div>
    `).join('');
}

// --- ACESSIBILIDADE: FONTE E CONTRASTE ---
let fontSizePercent = 100;
const root = document.documentElement;

document.getElementById('font-increase').addEventListener('click', () => {
    fontSizePercent += 10;
    root.style.setProperty('--base-font-size', `${fontSizePercent}%`);
});

document.getElementById('font-decrease').addEventListener('click', () => {
    fontSizePercent -= 10;
    root.style.setProperty('--base-font-size', `${fontSizePercent}%`);
});

document.getElementById('toggle-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
});

// --- CARROSSEL ---
let index = 0;
document.getElementById('next').addEventListener('click', () => {
    const items = document.querySelectorAll('.carousel-item');
    index = (index + 1) % items.length;
    document.getElementById('carousel-track').style.transform = `translateX(-${index * 100}%)`;
});

document.getElementById('prev').addEventListener('click', () => {
    const items = document.querySelectorAll('.carousel-item');
    index = (index - 1 + items.length) % items.length;
    document.getElementById('carousel-track').style.transform = `translateX(-${index * 100}%)`;
});

// --- SCROLL REVEAL (INTERSECTION OBSERVER) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    initData();
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
});
