/* TIUP LILIN = GANTI GAMBAR KUE */
function blowCandle() {
    const cake = document.getElementById("cake");
    const wish = document.getElementById("wish");

    if (cake.dataset.done) return;

    cake.src = "images/cake_lilin_mati.png";
    cake.dataset.done = "true";

    setTimeout(() => {
        wish.style.display = "block";
    }, 500);
}

/* HATI JATUH */
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = Math.random() > 0.5 ? "💖" : "💕";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    heart.style.fontSize = (Math.random() * 10 + 15) + "px";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 400);

/* FULLSCREEN */
function goFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

/* DARK MODE */
function toggleDark() {
    document.body.classList.toggle("dark");
}

/* AUTO SUGGEST FULLSCREEN */
window.onload = () => {
    if (window.innerWidth < 768) {
        setTimeout(() => {
            alert("Buka fullscreen biar lebih lucu ya");
        }, 1500);
    }
};
