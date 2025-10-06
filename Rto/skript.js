let obstacleCount = 10; // начальное количество препятствий
let maxObstacleCount = 50; // максимальное количество препятствий
const obstacleIncrementInterval = 3000; // интервал для увеличения в миллисекундах
const obstacleIncrementAmount = 2; // сколько добавлять за раз

// функция для добавления препятствий
function addObstacles(count) {
  for (let i = 0; i < count; i++) {
    const obs = document.createElement('div');
    obs.className = 'obstacle';
    resetObstacle(obs);
    field.appendChild(obs);
    obstacles.push(obs);
  }
}

// стартовая инициализация
addObstacles(obstacleCount);

// через интервал продолжаем добавлять препятствия
setInterval(() => {
  if (obstacles.length < maxObstacleCount) {
    addObstacles(obstacleIncrementAmount);
  }
}, obstacleIncrementInterval);

let obstacleSpeed = 4;
const accelerationRate = 0.001;
let obstaclesCount = 10; //начальное количество препятствий

// в основном цикле
function gameLoop() {
  obstacleSpeed += accelerationRate;
  // добавляем новые препятствия в зависимости от скорости
  if (obstacleSpeed > определённого значения) {
    // добавляем новых препятствий
  }
  ...
}

function createObstacle() {
  const obs = document.createElement('div');
  obs.className = 'obstacle';

  // Выбор скина случайным образом
  const skins = ['obstacle-skin-red', 'obstacle-skin-blue', 'obstacle-skin-green'];
  const randomSkin = skins[Math.floor(Math.random() * skins.length)];

  obs.classList.add(randomSkin);
  resetObstacle(obs);
  field.appendChild(obs);
  obstacles.push(obs);
}

// Изначально создаем препятствия
for (let i = 0; i < obstacleCount; i++) {
  createObstacle();
}