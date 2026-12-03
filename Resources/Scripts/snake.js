const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let snake = [];
let food = {};
let direction = "RIGHT";
let score = 0;
let gameRunning = false;
let gameLoop;


function startGame() {
    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;
    gameRunning = true;

    document.getElementById("score").innerHTML = "Score: 0";

    clearInterval(gameLoop);

    createFood();
    drawGame();

    gameLoop = setInterval(updateGame, 120);
}


function drawGame() {
    ctx.fillStyle = "#18130E";
    ctx.fillRect(0, 0, 400, 400);


    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);

    ctx.fillStyle = "#75B798";

    snake.forEach(function(part) {
        ctx.fillRect(part.x, part.y, 20, 20);
    });
}

function updateGame() {
    let head = { x: snake[0].x, y: snake[0].y };

    if (direction === "UP") head.y -= 20;
    if (direction === "DOWN") head.y += 20;
    if (direction === "LEFT") head.x -= 20;
    if (direction === "RIGHT") head.x += 20;


    if (head.x < 0 || head.x >= 400 ||
        head.y < 0 || head.y >= 400) {
        endGame();
        return;
    }

  
    let ateFood = head.x === food.x && head.y === food.y;


    let body = ateFood ? snake : snake.slice(0, -1);

    if (body.some(part => part.x === head.x && part.y === head.y)) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (ateFood) {
        score += 10;
        document.getElementById("score").innerHTML = "Score: " + score;
        createFood();
    } else {
        snake.pop();
    }

    drawGame();
}


function createFood() {
    do {
        food.x = Math.floor(Math.random() * 20) * 20;
        food.y = Math.floor(Math.random() * 20) * 20;
    } while (snake.some(part =>
        part.x === food.x && part.y === food.y
    ));
}

function endGame() {
    gameRunning = false;
    clearInterval(gameLoop);

    let name = document.getElementById("playerName").value || "Player";
    let oldScore = Number(document.getElementById("highScore").innerHTML);

    if (score > oldScore) {
        document.getElementById("highScore").innerHTML = score;
        document.getElementById("highScoreName").innerHTML = name;
    }

    drawGame();

    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "30px Courier New";
    ctx.fillText("GAME OVER", 200, 190);

    ctx.font = "18px Courier New";
    ctx.fillText("Score: " + score, 200, 225);
}


document.addEventListener("keydown", function(event) {
    if (!gameRunning) return;

    let key = event.key.toLowerCase();

    if (key === "arrowup" || key === "w") {
        if (direction !== "DOWN") direction = "UP";
    }

    if (key === "arrowdown" || key === "s") {
        if (direction !== "UP") direction = "DOWN";
    }

    if (key === "arrowleft" || key === "a") {
        if (direction !== "RIGHT") direction = "LEFT";
    }

    if (key === "arrowright" || key === "d") {
        if (direction !== "LEFT") direction = "RIGHT";
    }
});


drawGame();
