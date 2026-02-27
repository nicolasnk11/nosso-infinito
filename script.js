// 1. CONFIGURAÇÕES
const DATA_INICIO = "2026-01-01T20:00:00"; 
const LINK_SPOTIFY = "https://open.spotify.com/embed/track/2zYj8QBimVP8Knq8tGqCou?utm_source=generator"; 
const TEXTO_DECLARACAO = "Desde que você chegou, cada dia tem um brilho diferente. Esse site é apenas um pedacinhosi de tudo que eu sinto por você. Obrigado por ser minha melhor escolha todos os dias. Eu te amosi daqui até o infinito!";

const motivos = [
    "Pelo seu sorriso que ilumina meu dia.",
    "Pela forma como você me apoia em tudo.",
    "Pelo seu abraço que é meu lugar seguro.",
    "Porque você é minha melhor escolha todos os dias.",
    "Pela sua paciência e pelo seu carinho infinito.",
    "Pelo futuro lindo que estamos construindo juntos.",
    "Pelo seu jeito único de me fazer rir."
];

// 2. CONTADOR
function updateTimer() {
    const start = new Date(DATA_INICIO);
    const now = new Date();
    const diff = now - start;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    document.getElementById('days').innerText = d;
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;
}
setInterval(updateTimer, 1000);

// 3. BARRA DE PROGRESSO
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};

// 4. MÚSICA
const btnMusic = document.getElementById('reveal-music');
const spotifyWrapper = document.getElementById('spotify-wrapper');
btnMusic.addEventListener('click', () => {
    btnMusic.style.display = 'none';
    spotifyWrapper.classList.remove('hidden');
    spotifyWrapper.innerHTML = `<iframe src="${LINK_SPOTIFY}" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
});

// 5. MODO NOTURNO
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.innerText = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// 6. POTE DE MOTIVOS
const btnReason = document.getElementById('new-reason-btn');
const textReason = document.getElementById('reason-text');
btnReason.addEventListener('click', () => {
    const randomReason = motivos[Math.floor(Math.random() * motivos.length)];
    textReason.style.opacity = 0;
    setTimeout(() => {
        textReason.innerText = randomReason;
        textReason.style.opacity = 1;
    }, 300);
});

// 7. DIGITAÇÃO
let i = 0;
function typeWriter() {
    if (i < TEXTO_DECLARACAO.length) {
        document.getElementById("typewriter-text").innerHTML += TEXTO_DECLARACAO.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}
const observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) typeWriter();
}, { threshold: 0.5 });
observer.observe(document.getElementById('declaration'));

// 8. CONFETES
document.getElementById('heart-btn').addEventListener('click', () => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.8 }, colors: ['#d4a373', '#ff0000', '#ffffff'] });
});

// Barra de Progresso de Leitura
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};