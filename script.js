const canvas = document.querySelector("#gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.querySelector("#score");
const bestScoreEl = document.querySelector("#bestScore");
const hpEl = document.querySelector("#hp");
const statusText = document.querySelector("#statusText");
const overlay = document.querySelector("#overlay");
const restartBtn = document.querySelector("#restartBtn");
const speedDownBtn = document.querySelector("#speedDownBtn");
const speedUpBtn = document.querySelector("#speedUpBtn");
const speedLabel = document.querySelector("#speedLabel");
const boardWrap = document.querySelector(".board-wrap");

const mapImage = new Image();
const snakeHeadImage = new Image();
const snakeTailImage = new Image();
const enemyImages = [];
const giftImages = [];
let mapLoaded = false;
let snakeHeadLoaded = false;
let snakeTailLoaded = false;

const mapSize = 1254;
const gridSize = 33;
canvas.width = mapSize;
canvas.height = mapSize;
const cellCount = canvas.width / gridSize;
const bestScoreKey = "canvasSnakeBestScore";
const initialHp = 3;
const winningScore = 100;
const trapSpawnDelay = 5000;
const trapLifetime = 3000;
const enemySpawnDelay = 5000;
const enemyLifetime = 10000;
const obstacleDamageCooldown = 900;
const rewardCount = 2;
const showObstacleMarkers = false;
const speedOptions = [
  { label: "慢速", delay: 210 },
  { label: "普通", delay: 165 },
  { label: "快速", delay: 125 },
  { label: "极速", delay: 90 },
];
const giftTypes = [
  { name: "star", src: "assets/gifts/gift-1.png", value: 1 },
  { name: "apple", src: "assets/gifts/gift-2.png", value: 2 },
  { name: "flameCup", src: "assets/gifts/gift-3.png", value: 2 },
  { name: "goldCup", src: "assets/gifts/gift-4.png", value: 5 },
];
const enemyTypes = Array.from({ length: 8 }, (_, index) => ({
  name: `enemy-${index + 1}`,
  src: `assets/enemies/enemy-${index + 1}.png`,
}));
const leafObstacles = [
  { x: 11, y: 6 },
  { x: 12, y: 6 },
  { x: 13, y: 6 },
  { x: 14, y: 6 },
  { x: 15, y: 6 },
  { x: 11, y: 7 },
  { x: 12, y: 7 },
  { x: 13, y: 7 },
  { x: 14, y: 7 },
  { x: 15, y: 7 },
  { x: 29, y: 8 },
  { x: 30, y: 8 },
  { x: 29, y: 9 },
  { x: 30, y: 9 },
  { x: 29, y: 10 },
  { x: 30, y: 10 },
  { x: 13, y: 14 },
  { x: 14, y: 14 },
  { x: 15, y: 14 },
  { x: 16, y: 14 },
  { x: 17, y: 14 },
  { x: 18, y: 14 },
  { x: 13, y: 15 },
  { x: 14, y: 15 },
  { x: 15, y: 15 },
  { x: 16, y: 15 },
  { x: 17, y: 15 },
  { x: 18, y: 15 },
  { x: 13, y: 20 },
  { x: 14, y: 20 },
  { x: 13, y: 21 },
  { x: 14, y: 21 },
  { x: 4, y: 22 },
  { x: 5, y: 22 },
  { x: 4, y: 23 },
  { x: 5, y: 23 },
  { x: 17, y: 24 },
  { x: 18, y: 24 },
  { x: 19, y: 24 },
  { x: 20, y: 24 },
  { x: 21, y: 24 },
  { x: 22, y: 24 },
  { x: 17, y: 25 },
  { x: 18, y: 25 },
  { x: 19, y: 25 },
  { x: 20, y: 25 },
  { x: 21, y: 25 },
  { x: 22, y: 25 },
  { x: 29, y: 23 },
  { x: 30, y: 23 },
  { x: 29, y: 24 },
  { x: 30, y: 24 },
  { x: 33, y: 29 },
  { x: 34, y: 29 },
  { x: 33, y: 30 },
  { x: 34, y: 30 },
  { x: 29, y: 32 },
  { x: 30, y: 32 },
];
const woodObstacles = [
  { x: 9, y: 1 },
  { x: 9, y: 2 },
  { x: 18, y: 0 },
  { x: 18, y: 1 },
  { x: 22, y: 7 },
  { x: 23, y: 7 },
  { x: 22, y: 8 },
  { x: 23, y: 8 },
  { x: 4, y: 17 },
  { x: 5, y: 17 },
  { x: 6, y: 17 },
  { x: 7, y: 17 },
  { x: 8, y: 17 },
  { x: 22, y: 21 },
  { x: 23, y: 21 },
  { x: 24, y: 21 },
  { x: 28, y: 19 },
  { x: 29, y: 19 },
  { x: 30, y: 19 },
  { x: 31, y: 19 },
  { x: 32, y: 19 },
  { x: 13, y: 30 },
  { x: 14, y: 30 },
  { x: 15, y: 30 },
  { x: 14, y: 31 },
  { x: 15, y: 31 },
  { x: 11, y: 32 },
  { x: 12, y: 32 },
  { x: 13, y: 32 },
  { x: 14, y: 32 },
  { x: 15, y: 32 },
  { x: 16, y: 32 },
  { x: 31, y: 26 },
  { x: 32, y: 26 },
  { x: 33, y: 26 },
  { x: 22, y: 35 },
  { x: 23, y: 35 },
  { x: 24, y: 35 },
  { x: 25, y: 35 },
  { x: 26, y: 35 },
];
const stoneObstacles = [
  { x: 7, y: 7 },
  { x: 7, y: 8 },
  { x: 7, y: 9 },
  { x: 7, y: 10 },
  { x: 7, y: 11 },
  { x: 5, y: 11 },
  { x: 6, y: 11 },
  { x: 4, y: 12 },
  { x: 4, y: 13 },
  { x: 5, y: 14 },
  { x: 6, y: 14 },
  { x: 23, y: 10 },
  { x: 23, y: 11 },
  { x: 23, y: 12 },
  { x: 23, y: 13 },
  { x: 23, y: 14 },
  { x: 24, y: 15 },
  { x: 25, y: 15 },
  { x: 26, y: 15 },
  { x: 27, y: 15 },
  { x: 28, y: 15 },
  { x: 6, y: 26 },
  { x: 6, y: 27 },
  { x: 6, y: 28 },
  { x: 6, y: 29 },
  { x: 6, y: 30 },
  { x: 7, y: 27 },
  { x: 8, y: 27 },
  { x: 9, y: 27 },
  { x: 10, y: 27 },
  { x: 24, y: 28 },
  { x: 24, y: 29 },
  { x: 23, y: 30 },
  { x: 22, y: 30 },
  { x: 21, y: 30 },
  { x: 30, y: 32 },
  { x: 31, y: 32 },
  { x: 32, y: 32 },
  { x: 33, y: 32 },
  { x: 34, y: 32 },
  { x: 33, y: 31 },
  { x: 34, y: 31 },
];
const obstacles = [
  ...leafObstacles.map((point) => ({ ...point, type: "leaf" })),
  ...woodObstacles.map((point) => ({ ...point, type: "wood" })),
  ...stoneObstacles.map((point) => ({ ...point, type: "stone" })),
];
const directions = {
  ArrowUp: { x: 0, y: -1 },
  KeyW: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  KeyS: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  KeyA: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  KeyD: { x: 1, y: 0 },
};

let snake;
let rewards;
let direction;
let nextDirection;
let score;
let bestScore;
let hp;
let traps;
let enemy;
let gameState;
let loopId;
let trapSpawnerId;
let enemySpawnTimerId;
let enemyDespawnTimerId;
let enemyAnimationId;
let speedIndex = 1;
let lastObstacleDamageAt = 0;
let touchStart;

function loadBestScore() {
  const stored = Number(localStorage.getItem(bestScoreKey));
  return Number.isFinite(stored) ? stored : 0;
}

function createInitialSnake() {
  const middle = Math.floor(cellCount / 2);
  return [
    { x: middle + 1, y: middle },
    { x: middle, y: middle },
    { x: middle - 1, y: middle },
  ];
}

function resetGame() {
  stopLoop();
  stopTrapSpawner();
  stopEnemySystem();
  clearTraps();
  enemy = null;
  snake = createInitialSnake();
  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };
  score = 0;
  hp = initialHp;
  lastObstacleDamageAt = 0;
  rewards = [];
  gameState = "ready";
  ensureRewards();
  updateUi();
  draw();
  setOverlay("按任意键开始游戏", "方向键 / WASD / 滑动 控制移动");
}

function startGame() {
  if (gameState === "running") return;
  if (gameState === "gameover") resetGame();
  gameState = "running";
  overlay.classList.add("hidden");
  statusText.textContent = "开吃！";
  scheduleTick();
  startEnemySystem();
}

function pauseGame() {
  if (gameState !== "running") return;
  gameState = "paused";
  stopLoop();
  pauseEnemySystem();
  updateUi();
  setOverlay("已暂停", "按任意键继续");
}

function toggleStartPause() {
  if (gameState === "running") {
    pauseGame();
  } else {
    startGame();
  }
}

function stopLoop() {
  window.clearTimeout(loopId);
}

function startTrapSpawner() {
  stopTrapSpawner();
  trapSpawnerId = window.setInterval(spawnTrap, trapSpawnDelay);
}

function stopTrapSpawner() {
  window.clearInterval(trapSpawnerId);
  trapSpawnerId = undefined;
}

function startEnemySystem() {
  if (enemy) {
    enemy.createdAt = Date.now() - (enemyLifetime - (enemy.remainingLifetime ?? enemyLifetime));
    startEnemyAnimation();
    scheduleEnemyDespawn(enemy.remainingLifetime ?? enemyLifetime);
    return;
  }

  scheduleEnemySpawn(enemySpawnDelay);
}

function pauseEnemySystem() {
  if (enemy?.createdAt) {
    enemy.remainingLifetime = Math.max(0, enemyLifetime - (Date.now() - enemy.createdAt));
  }
  stopEnemyTimers();
}

function stopEnemySystem() {
  stopEnemyTimers();
  enemy = null;
}

function stopEnemyTimers() {
  window.clearTimeout(enemySpawnTimerId);
  window.clearTimeout(enemyDespawnTimerId);
  window.cancelAnimationFrame(enemyAnimationId);
  enemySpawnTimerId = undefined;
  enemyDespawnTimerId = undefined;
  enemyAnimationId = undefined;
}

function scheduleEnemySpawn(delay) {
  window.clearTimeout(enemySpawnTimerId);
  enemySpawnTimerId = window.setTimeout(spawnEnemy, delay);
}

function scheduleEnemyDespawn(delay) {
  window.clearTimeout(enemyDespawnTimerId);
  enemyDespawnTimerId = window.setTimeout(removeEnemy, delay);
}

function spawnEnemy() {
  if (gameState !== "running" || enemy) return;

  const openCells = getOpenCells();
  const cell = openCells[Math.floor(Math.random() * openCells.length)];
  if (!cell) {
    scheduleEnemySpawn(enemySpawnDelay);
    return;
  }

  const type = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
  enemy = { ...cell, ...type, createdAt: Date.now(), remainingLifetime: enemyLifetime };
  scheduleEnemyDespawn(enemyLifetime);
  startEnemyAnimation();
  draw();
}

function removeEnemy() {
  enemy = null;
  window.clearTimeout(enemyDespawnTimerId);
  enemyDespawnTimerId = undefined;
  window.cancelAnimationFrame(enemyAnimationId);
  enemyAnimationId = undefined;
  draw();

  if (gameState === "running") {
    scheduleEnemySpawn(enemySpawnDelay);
  }
}

function startEnemyAnimation() {
  window.cancelAnimationFrame(enemyAnimationId);

  const animate = () => {
    if (!enemy || gameState !== "running") {
      enemyAnimationId = undefined;
      return;
    }

    draw();
    enemyAnimationId = window.requestAnimationFrame(animate);
  };

  enemyAnimationId = window.requestAnimationFrame(animate);
}

function scheduleTick() {
  stopLoop();
  loopId = window.setTimeout(tick, getSpeed());
}

function getSpeed() {
  return Math.max(60, speedOptions[speedIndex].delay - score * 4);
}

function changeSpeed(delta) {
  speedIndex = Math.min(speedOptions.length - 1, Math.max(0, speedIndex + delta));
  updateUi();

  if (gameState === "running") {
    scheduleTick();
  }
}

function tick() {
  if (gameState !== "running") return;

  direction = nextDirection;
  const head = snake[0];
  const nextHead = wrapPoint({
    x: head.x + direction.x,
    y: head.y + direction.y,
  });

  if (hitsSelf(nextHead)) {
    endGame();
    return;
  }

  snake.unshift(nextHead);
  handleObstacleHit(nextHead);
  handleEnemyHit(nextHead);

  if (gameState !== "running") {
    draw();
    return;
  }

  const reward = takeRewardAt(nextHead);

  if (reward) {
    score = Math.min(winningScore, score + reward.value);
    updateBestScore();
    if (checkWin()) return;
    ensureRewards();
  } else {
    snake.pop();
  }

  updateUi();
  draw();
  scheduleTick();
}

function hitsWall(point) {
  return point.x < 0 || point.y < 0 || point.x >= cellCount || point.y >= cellCount;
}

function wrapPoint(point) {
  return {
    x: (point.x + cellCount) % cellCount,
    y: (point.y + cellCount) % cellCount,
  };
}

function hitsSelf(point) {
  return snake.some((segment) => segment.x === point.x && segment.y === point.y);
}

function hitsObstacle(point) {
  return obstacles.some((obstacle) => sameCell(obstacle, point));
}

function handleObstacleHit(point) {
  if (!hitsObstacle(point)) return;
  const now = Date.now();
  if (now - lastObstacleDamageAt < obstacleDamageCooldown) return;

  lastObstacleDamageAt = now;
  loseHp();
}

function endGame() {
  gameState = "gameover";
  stopLoop();
  stopTrapSpawner();
  stopEnemyTimers();
  updateUi();
  draw();
  setOverlay("游戏结束", hp <= 0 ? "生命耗尽，点重开再来一局" : "撞到了，点重开再来一局");
}

function winGame() {
  gameState = "gameover";
  stopLoop();
  stopTrapSpawner();
  stopEnemyTimers();
  updateUi();
  draw();
  setOverlay("胜利！", "达到 100 分，点重开再来一局");
}

function checkWin() {
  if (score >= winningScore) {
    winGame();
    return true;
  }

  return false;
}

function loseHp() {
  hp -= 1;
  updateUi();

  if (hp <= 0) {
    endGame();
  }
}

function updateBestScore() {
  if (score <= bestScore) return;

  bestScore = score;
  localStorage.setItem(bestScoreKey, String(bestScore));
}

function ensureRewards() {
  while (rewards.length < rewardCount) {
    const reward = createReward();
    if (!reward) return;
    rewards.push(reward);
  }
}

function createReward() {
  const openCells = getOpenCells();
  const cell = openCells[Math.floor(Math.random() * openCells.length)];
  if (!cell) return null;

  const activeGiftNames = new Set(rewards.map((reward) => reward.name));
  const availableTypes = giftTypes.filter((type) => !activeGiftNames.has(type.name));
  const typePool = availableTypes.length > 0 ? availableTypes : giftTypes;
  const type = typePool[Math.floor(Math.random() * typePool.length)];
  return { ...cell, ...type };
}

function takeRewardAt(point) {
  const index = rewards.findIndex((reward) => sameCell(reward, point));
  if (index === -1) return null;

  const [reward] = rewards.splice(index, 1);
  return reward;
}

function spawnTrap() {
  if (gameState !== "running") return;

  const openCells = getOpenCells();
  const trap = openCells[Math.floor(Math.random() * openCells.length)];
  if (!trap) return;

  trap.timeoutId = window.setTimeout(() => removeTrap(trap), trapLifetime);
  traps.push(trap);
  draw();
}

function handleTrapHit(point) {
  const trap = traps.find((item) => sameCell(item, point));
  if (!trap) return;

  removeTrap(trap);
  loseHp();
}

function handleEnemyHit(point) {
  if (!enemy || !sameCell(enemy, point)) return;

  removeEnemy();
  loseHp();
}

function removeTrap(trap) {
  window.clearTimeout(trap.timeoutId);
  traps = traps.filter((item) => item !== trap);
  if (gameState !== "gameover") draw();
}

function clearTraps() {
  if (!traps) {
    traps = [];
    return;
  }

  traps.forEach((trap) => window.clearTimeout(trap.timeoutId));
  traps = [];
}

function getOpenCells() {
  const openCells = [];

  for (let y = 0; y < cellCount; y += 1) {
    for (let x = 0; x < cellCount; x += 1) {
      const cell = { x, y };
      if (isOpenCell(cell)) openCells.push(cell);
    }
  }

  return openCells;
}

function isOpenCell(cell) {
  const onSnake = snake?.some((segment) => sameCell(segment, cell));
  const onObstacle = obstacles.some((obstacle) => sameCell(obstacle, cell));
  const onTrap = traps?.some((trap) => sameCell(trap, cell));
  const onReward = rewards?.some((reward) => sameCell(reward, cell));
  const onEnemy = enemy && sameCell(enemy, cell);
  return !onSnake && !onObstacle && !onTrap && !onReward && !onEnemy;
}

function sameCell(a, b) {
  return a.x === b.x && a.y === b.y;
}

function setDirection(newDirection) {
  const reversing = newDirection.x + direction.x === 0 && newDirection.y + direction.y === 0;
  if (reversing) return;
  nextDirection = newDirection;
  if (gameState !== "running") startGame();
}

function updateUi() {
  scoreEl.textContent = score;
  bestScoreEl.textContent = bestScore;
  hpEl.textContent = hp;
  speedLabel.textContent = speedOptions[speedIndex].label;
  speedDownBtn.disabled = speedIndex === 0;
  speedUpBtn.disabled = speedIndex === speedOptions.length - 1;

  if (gameState === "ready") statusText.textContent = "按任意键开始游戏";
  if (gameState === "paused") statusText.textContent = `暂停中 · 生命 ${hp}`;
  if (gameState === "gameover") statusText.textContent = `最终得分 ${score}`;
}

function setOverlay(title, subtitle) {
  overlay.innerHTML = `<strong>${title}</strong><span>${subtitle}</span>`;
  overlay.classList.remove("hidden");
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBoard();
  drawObstacleMarkers();
  drawRewards();
  drawEnemy();
  drawSnake();
}

function drawBoard() {
  if (mapLoaded) {
    ctx.drawImage(mapImage, 0, 0, canvas.width, canvas.height);
    return;
  }

  ctx.fillStyle = getCss("--board");
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = getCss("--grid");
  ctx.lineWidth = 1;

  for (let i = 0; i <= cellCount; i += 1) {
    const position = i * gridSize + 0.5;
    ctx.beginPath();
    ctx.moveTo(position, 0);
    ctx.lineTo(position, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, position);
    ctx.lineTo(canvas.width, position);
    ctx.stroke();
  }
}

function drawObstacleMarkers() {
  if (!showObstacleMarkers) return;

  obstacles.forEach((obstacle) => {
    const inset = 3;
    const x = obstacle.x * gridSize + inset;
    const y = obstacle.y * gridSize + inset;
    const size = gridSize - inset * 2;

    ctx.fillStyle = getObstacleMarkerColor(obstacle.type);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.74)";
    ctx.lineWidth = 2;
    roundRect(x, y, size, size, 5);
    ctx.fill();
    ctx.stroke();
  });
}

function getObstacleMarkerColor(type) {
  if (type === "leaf") return "rgba(12, 122, 95, 0.52)";
  if (type === "wood") return "rgba(132, 76, 28, 0.58)";
  return "rgba(62, 70, 83, 0.58)";
}

function drawTraps() {
  traps.forEach((trap) => {
    const centerX = trap.x * gridSize + gridSize / 2;
    const centerY = trap.y * gridSize + gridSize / 2;
    const radius = gridSize * 0.34;

    ctx.fillStyle = getCss("--trap");
    ctx.strokeStyle = "rgba(93, 50, 0, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radius);
    ctx.lineTo(centerX + radius, centerY + radius);
    ctx.lineTo(centerX - radius, centerY + radius);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });
}

function drawSnake() {
  snake.forEach((segment, index) => {
    const isHead = index === 0;

    if (isHead && snakeHeadLoaded) {
      drawSnakeImage(snakeHeadImage, segment, 1.9);
      return;
    }

    if (!isHead && snakeTailLoaded) {
      drawSnakeImage(snakeTailImage, segment, 1.18);
      return;
    }

    const inset = isHead ? 2 : 3;
    const size = gridSize - inset * 2;
    const x = segment.x * gridSize + inset;
    const y = segment.y * gridSize + inset;

    ctx.fillStyle = isHead ? getCss("--snake-head") : getCss("--snake");
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(7, 77, 63, 0.26)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    roundRect(x, y, size, size, 6);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.stroke();
  });
}

function drawEnemy() {
  if (!enemy) return;

  const centerX = enemy.x * gridSize + gridSize / 2;
  const centerY = enemy.y * gridSize + gridSize / 2;
  const size = gridSize * 2.35;
  const angle = (Date.now() / 520) % (Math.PI * 2);

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(angle);
  ctx.shadowColor = "rgba(120, 26, 80, 0.45)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;

  const image = enemyImages[enemy.name];

  if (image?.complete && image.naturalWidth > 0) {
    ctx.drawImage(image, -size / 2, -size / 2, size, size);
  } else {
    ctx.fillStyle = "rgba(220, 38, 38, 0.9)";
    ctx.beginPath();
    ctx.arc(0, 0, gridSize * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawSnakeImage(image, segment, scale) {
  const size = gridSize * scale;
  const x = segment.x * gridSize + gridSize / 2 - size / 2;
  const y = segment.y * gridSize + gridSize / 2 - size / 2;

  ctx.save();
  ctx.shadowColor = "rgba(20, 24, 30, 0.35)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  ctx.drawImage(image, x, y, size, size);
  ctx.restore();
}

function drawRewards() {
  rewards.forEach((reward) => {
    const image = giftImages[reward.name];

    if (image?.complete && image.naturalWidth > 0) {
      drawRewardImage(image, reward);
      return;
    }

    drawRewardFallback(reward);
  });
}

function drawRewardImage(image, reward) {
  const size = gridSize * 1.45;
  const x = reward.x * gridSize + gridSize / 2 - size / 2;
  const y = reward.y * gridSize + gridSize / 2 - size / 2;

  ctx.save();
  ctx.shadowColor = "rgba(228, 190, 52, 0.42)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;
  ctx.drawImage(image, x, y, size, size);
  ctx.restore();
}

function drawRewardFallback(reward) {
  const centerX = reward.x * gridSize + gridSize / 2;
  const centerY = reward.y * gridSize + gridSize / 2;

  ctx.fillStyle = getCss("--food");
  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(centerX, centerY, gridSize * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function roundRect(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function getCss(variable) {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    toggleStartPause();
    return;
  }

  const newDirection = directions[event.code];
  if (!newDirection) {
    if (gameState !== "running") startGame();
    return;
  }
  event.preventDefault();
  setDirection(newDirection);
});

boardWrap.addEventListener(
  "touchstart",
  (event) => {
    const [touch] = event.changedTouches;
    touchStart = { x: touch.clientX, y: touch.clientY };
  },
  { passive: true },
);

boardWrap.addEventListener(
  "touchend",
  (event) => {
    if (!touchStart) return;
    const [touch] = event.changedTouches;
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      setDirection(dx > 0 ? directions.ArrowRight : directions.ArrowLeft);
    } else {
      setDirection(dy > 0 ? directions.ArrowDown : directions.ArrowUp);
    }
  },
  { passive: true },
);

restartBtn.addEventListener("click", resetGame);
speedDownBtn.addEventListener("click", () => changeSpeed(-1));
speedUpBtn.addEventListener("click", () => changeSpeed(1));
overlay.addEventListener("click", toggleStartPause);

mapImage.addEventListener("load", () => {
  mapLoaded = true;
  draw();
});
mapImage.src = "assets/maps/map.jpg";

snakeHeadImage.addEventListener("load", () => {
  snakeHeadLoaded = true;
  draw();
});
snakeHeadImage.src = "assets/characters/character_bb.png";

snakeTailImage.addEventListener("load", () => {
  snakeTailLoaded = true;
  draw();
});
snakeTailImage.src = "assets/characters/character_bb_tail.png";

enemyTypes.forEach((enemyType) => {
  const image = new Image();
  image.addEventListener("load", draw);
  image.src = enemyType.src;
  enemyImages[enemyType.name] = image;
});

giftTypes.forEach((gift) => {
  const image = new Image();
  image.addEventListener("load", draw);
  image.src = gift.src;
  giftImages[gift.name] = image;
});

bestScore = loadBestScore();
resetGame();
