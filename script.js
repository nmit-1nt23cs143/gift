/* ==========================================
   HAPPY BIRTHDAY NIDHI
   Premium Birthday App
========================================== */

/* ==========================================
   ELEMENTS
========================================== */

const loader = document.getElementById("loader");
const app = document.getElementById("app");

const startBtn = document.getElementById("startBtn");

const hearts = document.getElementById("hearts");
const stars = document.getElementById("stars");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

            app.style.display = "flex";

        }, 1000);

    }, 2500);

});

/* ==========================================
   START BUTTON
========================================== */

startBtn.addEventListener("click", () => {

    music.play().catch(() => {});

    document.getElementById("gallery").scrollIntoView({

        behavior: "smooth"

    });

});

/* ==========================================
   MUSIC BUTTON
========================================== */

let playing = true;

musicBtn.addEventListener("click", () => {

    if (playing) {

        music.pause();

        musicBtn.innerHTML = "🔇";

    } else {

        music.play();

        musicBtn.innerHTML = "🎵";

    }

    playing = !playing;

});

/* ==========================================
   FLOATING HEARTS
========================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = 20 + Math.random() * 25 + "px";

    heart.style.animationDuration = 5 + Math.random() * 5 + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 350);

/* ==========================================
   STARS
========================================== */

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.top = Math.random() * window.innerHeight + "px";

    star.style.animationDuration = (1 + Math.random() * 2) + "s";

    stars.appendChild(star);

}

for (let i = 0; i < 120; i++) {

    createStar();

}

/* ==========================================
   SCROLL ANIMATION
========================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade");

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => observer.observe(section));
/* ==========================================
   PHOTO SLIDER
========================================== */

const photos = [

    "assets/images/photo1.jpeg",
    "assets/images/photo2.jpeg",
    "assets/images/photo3.jpeg",
    "assets/images/photo4.jpeg",
    "assets/images/photo5.jpeg",
    "assets/images/photo6.jpeg"

];

const sliderImage = document.getElementById("sliderImage");

let currentPhoto = 0;

function changePhoto(){

    currentPhoto++;

    if(currentPhoto >= photos.length){

        currentPhoto = 0;

    }

    sliderImage.style.opacity = "0";

    setTimeout(()=>{

        sliderImage.src = photos[currentPhoto];

        sliderImage.style.opacity = "1";

    },400);

}

setInterval(changePhoto,3000);

/* ==========================================
   TYPEWRITER EFFECT
========================================== */

const message = `Happy Birthday Nidhi ❤️

I hope u like this if not also u have to love it because I made it for you with all my heart ❤️.
I don't know what to gift u so I made this thing.even don't know what to express just luvvv uu lowdeeeeeee.
no one can replace you and I will not stop irritating you your premium package(means me) is extended❤️.
iste nan atra bariyoke agodhu enadru grammar mistake idre nan english alli adjust madkoo😅.
olle kelsa thago nange monthly salary akthairuuuuuu aythu maribeda
Thanks for caring me and loving mee
Yor are the best friend I ever had and I will always be there for you no matter what happens❤️.

                    
Lotsssssss of luvvvvvvvvv💋💋

Stay happy.
Stay blessed.
Stay amazing.

Happy Birthday Once Again ❤️🎂`;

const typingText = document.getElementById("typingText");

typingText.innerHTML = "";

let letterIndex = 0;

function typeLetter(){

    if(letterIndex < message.length){

        typingText.innerHTML += message.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter,40);

    }

}

setTimeout(typeLetter,1000);

/* ==========================================
   CAKE CLICK
========================================== */

const cake = document.querySelector(".cake");

cake.addEventListener("click",()=>{

    cake.classList.add("glow");

    alert("🎂 Make a Wish! 🎉\n\nMay all your dreams come true Nidhi ❤️");

});

/* ==========================================
   GIFT BOX
========================================== */

const gift = document.getElementById("giftBox");

const giftText = document.getElementById("giftText");

gift.addEventListener("click",()=>{

    gift.innerHTML="💖";

    gift.style.transform="scale(1.4) rotate(360deg)";

    gift.style.transition="1s";

    giftText.innerHTML=`

🎉 Surprise!!

Happy Birthday Nidhi ❤️

Thank you for every laugh.

Thank you for every memory.

Thank you for always being there.

You are truly an amazing best friend.

I wish you endless happiness,
success,
good health,
and lots of smiles.

❤️ Best Friends Forever ❤️

`;

});

/* ==========================================
   WISH CARDS
========================================== */

const wishes=document.querySelectorAll(".wish-card");

wishes.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    setTimeout(()=>{

        card.style.transition="1s";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*400);

});
/* ==========================================
   CONFETTI
========================================== */

const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let confetti = [];

function startConfetti(){

    confetti = [];

    for(let i=0;i<250;i++){

        confetti.push({

            x:Math.random()*confettiCanvas.width,

            y:-20,

            r:Math.random()*6+3,

            dx:Math.random()*6-3,

            dy:Math.random()*5+2,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

}

function drawConfetti(){

    confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);

    confetti.forEach(c=>{

        confettiCtx.beginPath();

        confettiCtx.arc(c.x,c.y,c.r,0,Math.PI*2);

        confettiCtx.fillStyle=c.color;

        confettiCtx.fill();

        c.x+=c.dx;
        c.y+=c.dy;

    });

    confetti=confetti.filter(c=>c.y<confettiCanvas.height+20);

    requestAnimationFrame(drawConfetti);

}

drawConfetti();

/* ==========================================
   FIREWORKS
========================================== */

const fireCanvas=document.getElementById("fireworksCanvas");
const fireCtx=fireCanvas.getContext("2d");

fireCanvas.width=window.innerWidth;
fireCanvas.height=window.innerHeight;

let fireworks=[];

function createFirework(){

    fireworks.push({

        x:Math.random()*fireCanvas.width,

        y:fireCanvas.height,

        radius:3,

        color:`hsl(${Math.random()*360},100%,60%)`

    });

}

setInterval(createFirework,700);

function animateFireworks(){

    fireCtx.clearRect(0,0,fireCanvas.width,fireCanvas.height);

    fireworks.forEach(f=>{

        fireCtx.beginPath();

        fireCtx.arc(f.x,f.y,f.radius,0,Math.PI*2);

        fireCtx.fillStyle=f.color;

        fireCtx.fill();

        f.y-=6;
        f.radius+=0.2;

    });

    fireworks=fireworks.filter(f=>f.y>0);

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* ==========================================
   CELEBRATION POPUP
========================================== */

const modal=document.getElementById("celebrationModal");
const closeBtn=document.getElementById("closeCelebration");

gift.addEventListener("click",()=>{

    startConfetti();

    setTimeout(()=>{

        modal.classList.remove("hidden");

    },1800);

});

closeBtn.addEventListener("click",()=>{

    modal.classList.add("hidden");

});

/* ==========================================
   NAVIGATION ACTIVE
========================================== */

const navLinks=document.querySelectorAll(".bottom-nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(a=>a.classList.remove("active"));

        link.classList.add("active");

    });

});

/* ==========================================
   WINDOW RESIZE
========================================== */

window.addEventListener("resize",()=>{

    confettiCanvas.width=window.innerWidth;
    confettiCanvas.height=window.innerHeight;

    fireCanvas.width=window.innerWidth;
    fireCanvas.height=window.innerHeight;

});

/* ==========================================
   END OF PART 3
========================================== */
/* ==========================================
   FLOATING SPARKLES
========================================== */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.fontSize = (10 + Math.random() * 20) + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "998";
    sparkle.style.opacity = "1";
    sparkle.style.transition = "2s linear";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.style.opacity = "0";
        sparkle.style.transform = "translateY(-60px)";
    }, 100);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);

}

setInterval(createSparkle, 800);

/* ==========================================
   AUTO GREETING
========================================== */

const hour = new Date().getHours();

let greeting = "Have an Amazing Birthday ❤️";

if (hour < 12) {

    greeting = "🌞 Good Morning Birthday Girl ❤️";

}
else if (hour < 17) {

    greeting = "☀️ Good Afternoon Birthday Girl ❤️";

}
else {

    greeting = "🌙 Good Evening Birthday Girl ❤️";

}

console.log(greeting);

/* ==========================================
   SMOOTH SCROLL FOR NAVIGATION
========================================== */

document.querySelectorAll(".bottom-nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        if (href.startsWith("#")) {

            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        }

    });

});

/* ==========================================
   MUSIC AUTOPLAY AFTER USER CLICK
========================================== */

document.body.addEventListener("click", () => {

    if (music.paused) {

        music.play().catch(() => {});

    }

}, { once: true });

/* ==========================================
   PAGE TITLE ANIMATION
========================================== */

const titles = [

    "🎂 Happy Birthday Nidhi ❤️",

    "💖 Best Friend Forever 💖",

    "🎉 Have a Wonderful Day 🎉"

];

let titleIndex = 0;

setInterval(() => {

    document.title = titles[titleIndex];

    titleIndex++;

    if (titleIndex >= titles.length) {

        titleIndex = 0;

    }

}, 2500);

/* ==========================================
   SCROLL TO TOP BUTTON
========================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "180px";
topBtn.style.width = "55px";
topBtn.style.height = "55px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#ff4081";
topBtn.style.color = "white";
topBtn.style.fontSize = "24px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================================
   END MESSAGE
========================================== */

console.log("🎂 Happy Birthday Nidhi ❤️");
console.log("Website Created Successfully 🎉");