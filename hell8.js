const gameScreen = document.getElementById('gameScreen');
const scoreElement = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const replayBtn = document.getElementById('replayBtn');
let score = 0;
let starGenerationInterval;
let isGameRunning = false;
let starCounter = 0;
function updateScore() {
    score++;
    scoreElement.textContent = score;
}
function createStar() {
    if (!isGameRunning) return;
    starCounter++;
    const star = document.createElement('div');
    star.classList.add('star');
    const screenWidth = gameScreen.clientWidth;
    star.style.left = `${Math.random() * (screenWidth - 30)}px`;
    const duration = Math.random() * 15 + 15;
    star.style.animationDuration = `${duration}s`;
    gameScreen.appendChild(star);
    star.addEventListener('click', function () {
        if (isGameRunning) {
            updateScore();
            star.remove();
        }
    });
    star.addEventListener('animationend', function () {
        star.remove();
    });
}
function startStarGeneration() {
    if (starGenerationInterval) clearInterval(starGenerationInterval);

    starGenerationInterval = setInterval(createStar, 1000);
}
function startGame() {
    if (isGameRunning) return;
    isGameRunning = true;
    document.querySelectorAll('.star').forEach(star => {
        star.style.animationPlayState = 'running';
    });
    startStarGeneration();
}
function stopGame() {
    isGameRunning = false;
    if (starGenerationInterval) clearInterval(starGenerationInterval);
    document.querySelectorAll('.star').forEach(star => {
        star.style.animationPlayState = 'paused';
    });
}
function replayGame() {
    stopGame();
    document.querySelectorAll('.star').forEach(star => star.remove());
    score = 0;
    scoreElement.textContent = score;
    startGame();
}
startBtn.addEventListener('click', startGame);
stopBtn.addEventListener('click', stopGame);
replayBtn.addEventListener('click', replayGame);
startGame();