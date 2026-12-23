/* ==========================
   OUR LITTLE UNIVERSE
   INTERACTIVE GALAXY
========================== */

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let width, height;

let pointer = {
    x: -1000,
    y: -1000
};

// CREATE GALAXY STARS

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = [];

    const count = Math.min(
        180,
        Math.floor(width * height / 4500)
    );

    for (let i = 0; i < count; i++) {

        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.3,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.003
        });

    }
}

// DRAW STARS

function animateStars() {

    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha >= 1 || star.alpha <= 0.15) {
            star.speed *= -1;
        }

        let opacity = star.alpha;

        // INTERACTION WITH TOUCH / MOUSE

        const dx = star.x - pointer.x;
        const dy = star.y - pointer.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
            opacity = 1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 230, 250, ${opacity})`;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#e9a5e8";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateStars);
}

// MOUSE AND TOUCH INTERACTION

window.addEventListener("pointermove", function(e) {

    pointer.x = e.clientX;
    pointer.y = e.clientY;

});

window.addEventListener("pointerleave", function() {

    pointer.x = -1000;
    pointer.y = -1000;

});

window.addEventListener("pointerdown", function(e) {

    pointer.x = e.clientX;
    pointer.y = e.clientY;

});

// SHOOTING STARS

function createShootingStar() {

    const container = document.querySelector(".shooting-stars");

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.top = Math.random() * 65 + "%";
    star.style.left = Math.random() * 100 + "%";

    container.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);

}

// NEW SHOOTING STAR EVERY FEW SECONDS

setInterval(createShootingStar, 3500);

// START GALAXY

resizeCanvas();

animateStars();

window.addEventListener("resize", resizeCanvas);


// ==========================
// BACKGROUND MUSIC CONTROL
// ==========================

const music = document.getElementById("backgroundMusic");
const toggle = document.getElementById("musicToggle");
const icon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

music.volume = 0.5;

// MUSIC ON / OFF BUTTON

toggle.addEventListener("click", async (e) => {

    e.preventDefault();
    e.stopPropagation();

    if (music.paused) {

        try {

            await music.play();

            icon.textContent = "♫";
            musicText.textContent = "ON";

        } catch (error) {

            console.log("Music playback failed:", error);

            musicText.textContent = "OFF";

        }

    } else {

        music.pause();

        icon.textContent = "♪";
        musicText.textContent = "OFF";

    }

});



// ==========================
// SCREEN NAVIGATION
// ==========================

const enterButton = document.getElementById("enterButton");
const welcomeScreen = document.getElementById("welcomeScreen");

const nextScreen = document.getElementById("nextScreen");
const exploreButton = document.getElementById("exploreButton");

const dashboardScreen = document.getElementById("dashboardScreen");

// LANDING PAGE → WELCOME PAGE

enterButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hide");

    setTimeout(() => {
        nextScreen.classList.add("active");
    }, 1000);

});

// WELCOME PAGE → DASHBOARD

exploreButton.addEventListener("click", () => {

    nextScreen.classList.add("hide-screen");

    setTimeout(() => {

        nextScreen.classList.remove("active");

        dashboardScreen.classList.add("active");

    }, 1000);

});

console.log("Our Little Universe is ready ❤️");

