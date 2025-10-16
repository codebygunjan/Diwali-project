const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");
const fountain = document.getElementById("fountain");
const ballon = document.getElementById("ballon");
const firecracker = document.getElementById("firecracker");
const container = document.querySelector(".container");
const ballonSound = new Audio("balloon.mp3");
ballonSound.volume = 1;
const firecrackerSound = new Audio("firecracker.mp3");
firecrackerSound.volume = 1;
const fountainSound = new Audio("fountain.mp3");
fountainSound.volume = 1;

let clearbtn = document.createElement("button");
clearbtn.textContent = "clear";
container.appendChild(clearbtn);

clearbtn.addEventListener("click", () => {
  fireflies = []; //clear all
  ctx.clearRect(0, 0, canvas.width, canvas.height); // wipe canvas
});
let currentStyle = "fountain";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

fountain.addEventListener("click", () => (currentStyle = "fountain"));
ballon.addEventListener("click", () => (currentStyle = "ballon"));
firecracker.addEventListener("click", () => (currentStyle = "firecracker"));

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

class Firefly {
  constructor(x, y, vx, vy, radius, color, alpha, decay, style, birth, life) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = radius;
    this.color = color;
    this.alpha = alpha;
    this.decay = decay;
    this.style = style;
    this.birth = birth;
    this.life = life;
  }

  appear() {
    ctx.beginPath();
    ctx.globalAlpha = this.alpha;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  move() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.style === "ballon") {
      this.vy += 0.1;
    }

    this.alpha -= this.decay;
    if (this.alpha < 0) {
      this.alpha = 0;
    }
  }
}

const colors = ["red", "blue", "yellow", "green", "purple", "white", "orange"];
let randomColor = () => {
  return colors[Math.floor(Math.random() * colors.length)];
};

let fireflies = [];

canvas.addEventListener("click", (e) => {
  for (let i = 0; i < 60; i++) {
    let vx, vy, color, radius;
    switch (currentStyle) {
      case "fountain":
        vx = Math.random() * 2 - 1;
        vy = Math.random() * -2;
        radius = 2;
        color = randomColor();
        fountainSound.play();
        fountainSound.currentTime = 0;
        break;

      case "ballon":
        vx = Math.random() * 0.5 - 0.25;
        vy = Math.random() * -1.5;
        radius = 3;
        color = randomColor();
        ballonSound.play();
        ballonSound.currentTime = 0;
        break;

      case "firecracker":
        vx = Math.random() * 5 - 2;
        vy = Math.random() * 5 - 2;
        radius = 2;
        color = randomColor();
        firecrackerSound.play();
        firecrackerSound.currentTime = 0;
        break;
    }

    fireflies.push(
      new Firefly(
        e.clientX,
        e.clientY,
        vx,
        vy,
        radius,
        color,
        1,
       Math.random() * 0.01 + 0.003,
        currentStyle,
        Date.now(),
        999
      )
    );
  }
});

function showMessage(text, time) {
  let msg = document.createElement("div");
  msg.textContent = text;
  msg.style.position = "fixed";
  msg.style.top = "50%";
  msg.style.left = "50%";
  msg.style.transform = "translate(-50%,-50%)";
  msg.style.padding = "1rem 2rem";
  msg.style.fontSize = "17px";
  msg.style.color = "gold";
  msg.style.background = "rgba(0,0,0,0.7)";
  msg.style.borderRadius = "10px";
  msg.style.boxShadow = "0 0 7px gold";
  msg.style.zIndex = "999";
  msg.style.fontFamily = "Lucida Sans, sans-serif";
  document.body.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, time);
}

window.addEventListener("load", () => {
  setTimeout(() => {
    showMessage("🪔 Happy Diwali!", 2000);

    setTimeout(() => {
      showMessage("🎆 Click anywhere to light up the sky!", 2500);
    }, 2500);
  }, 1500);
});



function animate() {
  ctx.fillStyle = "rgba(7, 6, 22, 0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
fireflies = fireflies.filter(f => f.alpha > 0);
  for (let f of fireflies) {
    f.appear();
    f.move();
  }
  requestAnimationFrame(animate);
}

animate();
