/* ===== MODAL FUNCTIONS ===== */
function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add("open");

    if (id === 'm1') animateSongCards('m1');
    if (id === 'm2') animateSongCards('m2');
    if (id === 'm4') animateSongCards('m4');
    if (id === 'm6') animateSongCards('m6');
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function openLetter() {
    closeModal('m7');
    openModal('m8');
}

function openPoem() {
    closeModal('m7');
    openModal('m9');
}

/* ===== SONG CARD ANIMATION ===== */
function animateSongCards(modalId) {
    const modal = document.getElementById(modalId);
    const cards = modal.querySelectorAll(".song-card");
    cards.forEach((card, index) => {
        card.classList.remove("show");
        setTimeout(() => card.classList.add("show"), index * 200);
    });
}

/* ===== FIXED EMOJI ENERGY BOOST (NO RANDOM) ===== */
function energyBoost(element) {
    const message = document.createElement('div');
    message.className = 'energy-message';

    const emoji = element.innerText.trim();

    if (emoji === "⚡") {
        message.innerText = "Power surge ⚡ Here's a bit of energy from me to you";
    } 
    else if (emoji === "🌞") {
        message.innerText = "Here's some Vitamin D 🌞 You can also get my Vitamin D anytime 😉";
    } 
    else if (emoji === "💪") {
        message.innerText = "Strength mode 💪 You got this Baby! You're stronger than you think";
    }

    element.parentNode.appendChild(message);

    const rect = element.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);

    setTimeout(() => message.remove(), 2000);
}

/* ===== FLOATING HEARTS ===== */
const heartsContainer = document.getElementById("hearts-container");

function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 10 + 16) + "px";
    heart.style.setProperty("--drift", (Math.random() * 40 - 20) + "px");
    heart.style.bottom = "-20px";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}

for (let i = 0; i < 6; i++) {
    setTimeout(spawnHeart, i * 150);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(spawnHeart, 1100);

/* ===== HEART BURST ===== */
function burstHearts(x, y) {
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement("div");
        heart.className = "heart burst-heart";
        heart.innerText = "❤️";
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        heart.style.fontSize = (Math.random() * 10 + 18) + "px";
        heart.style.setProperty("--bx", (Math.random() * 80 - 40) + "px");
        heart.style.setProperty("--by", (Math.random() * -80 - 20) + "px");
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 1200);
    }
}

document.addEventListener("click", e => burstHearts(e.clientX, e.clientY));


/* Close dialogs with Escape or by clicking outside. */
document.addEventListener('keydown', e => {if(e.key==='Escape'){document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));}});
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
