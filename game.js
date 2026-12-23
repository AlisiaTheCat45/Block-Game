const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const player = { x: 190, y: 500, w: 40, h: 40, speed: 6 };
const keys = { left: false, right: false };

let obstacles = [];
let frame = 0;
let score = 0;
let gameOver = false;

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keys.left = true;
  if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
  if (gameOver && (e.key === "r" || e.key === "Enter")) resetGame();
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
  if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
});

function resetGame() {
  player.x = 190;
  obstacles = [];
  frame = 0;
  score = 0;
  gameOver = false;
  loop();
}

function spawnObstacle() {
  const size = 28 + Math.random() * 34;
  const x = Math.random() * (canvas.width - size);
  const speed = 3 + Math.min(6, score * 0.12);
  obstacles.push({ x, y: -size, w: size, h: size, speed });
}

function isColliding(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function update() {
  if (keys.left) player.x -= player.speed;
  if (keys.right) player.x += player.speed;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  frame++;
  if (frame % 36 === 0) spawnObstacle();

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.y += obs.speed;

    if (isColliding(player, obs)) {
      gameOver = true;
    }

    if (obs.y > canvas.height) {
      obstacles.splice(i, 1);
      score++;
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Pemain
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // Rintangan
  ctx.fillStyle = "#f43f5e";
  for (const obs of obstacles) {
    ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
  }

  // Skor
  ctx.fillStyle = "#f9fafb";
  ctx.font = "18px sans-serif";
  ctx.fillText(`Skor: ${score}`, 14, 28);

  if (gameOver) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "32px sans-serif";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 16);
    ctx.font = "18px sans-serif";
    ctx.fillText(
      `Skor akhir: ${score} — Tekan R atau Enter`,
      canvas.width / 2,
      canvas.height / 2 + 22
    );
    ctx.textAlign = "left";
  }
}

function loop() {
  update();
  draw();
  if (!gameOver) requestAnimationFrame(loop);
}

loop();
