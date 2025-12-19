const canvas = document.querySelector(".canvas");
const ctx = canvas.getContext("2d");

const scale = 20;
const rows = canvas.height / scale;
const columns = canvas.width / scale;

let snake;
let food;
let direction;
let score;
let speed;
let game;

const scoreEl = document.getElementById("score");
const speedSelect = document.getElementById("speed");
const restartBtn = document.getElementById("restart");

function startGame() {
  snake = [{ x: 200, y: 200 }];
  food = randomFood();
  direction = "right";
  score = 0;
  scoreEl.textContent = score;
  speed = speedSelect.value;
  clearInterval(game);
  game = setInterval(draw, speed);
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * columns) * scale,
    y: Math.floor(Math.random() * rows) * scale
  };
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  if (e.key === "ArrowRight" && direction !== "left") direction = "right";
  if (e.key === "ArrowDown" && direction !== "up") direction = "down";
});

speedSelect.addEventListener("change", () => {
  speed = speedSelect.value;
  clearInterval(game);
  game = setInterval(draw, speed);
});

restartBtn.addEventListener("click", startGame);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#FFB60A";
  ctx.fillRect(food.x, food.y, scale, scale);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#22c55e" : "#7DF9FF";
    ctx.strokeStyle = "#1B3B53";
    ctx.fillRect(snake[i].x, snake[i].y, scale, scale);
    ctx.strokeRect(snake[i].x, snake[i].y, scale, scale);
  }

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "right") headX += scale;
  if (direction === "left") headX -= scale;
  if (direction === "up") headY -= scale;
  if (direction === "down") headY += scale;

  if (
    headX < 0 ||
    headY < 0 ||
    headX >= canvas.width ||
    headY >= canvas.height
  ) {
    alert("Game Over!");
    clearInterval(game);
    return;
  }

  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === headX && snake[i].y === headY) {
      alert("Game Over!");
      clearInterval(game);
      return;
    }
  }

  if (headX === food.x && headY === food.y) {
    food = randomFood();
    score++;
    scoreEl.textContent = score;
  } else {
    snake.pop();
  }

  snake.unshift({ x: headX, y: headY });
}

startGame();
