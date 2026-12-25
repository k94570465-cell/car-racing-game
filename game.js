
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
    x: 220,
    y: 570,
    width: 45,
    height: 80,
    speed: 5
};

let enemies = [];
let score = 0;
let nitro = 100;
let gameOver = false;
let keys = {};

function drawCar(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 45, 80);

    ctx.fillStyle = "#111";
    ctx.fillRect(x - 5, y + 12, 7, 20);
    ctx.fillRect(x + 43, y + 12, 7, 20);
    ctx.fillRect(x - 5, y + 50, 7, 20);
    ctx.fillRect(x + 43, y + 50, 7, 20);

    ctx.fillStyle = "#00d9ff";
    ctx.fillRect(x + 7, y + 12, 31, 18);

    ctx.fillStyle = "yellow";
    ctx.fillRect(x + 5, y, 9, 5);
    ctx.fillRect(x + 31, y, 9, 5);
}

function spawnEnemy() {
    enemies.push({
        x: Math.random() * 400 + 30,
        y: -100,
        speed: 4
    });
}

function drawRoad() {
    ctx.fillStyle = "#444";
    ctx.fillRect(50, 0, 400, 700);

    ctx.fillStyle = "white";

    for (let y = 0; y < 700; y += 100) {
        ctx.fillRect(247, y + (score % 100), 6, 50);
    }
}

function update() {
    if (gameOver) return;

    let boost = keys[" "] && nitro > 0;

    let speed = boost ? 9 : 5;

    if (boost) {
        nitro -= 0.5;
    } else {
        nitro = Math.min(100, nitro + 0.15);
    }

    if (keys["ArrowLeft"] || keys["a"]) {
        player.x -= player.speed;
    }

    if (keys["ArrowRight"] || keys["d"]) {
        player.x += player.speed;
    }

    player.x = Math.max(55, Math.min(400, player.x));

    enemies.forEach(enemy => {
        enemy.y += speed * 0.6;
    });

    enemies = enemies.filter(enemy => enemy.y < 750);

    enemies.forEach(enemy => {
        if (
            player.x < enemy.x + 45 &&
            player.x + 45 > enemy.x &&
            player.y < enemy.y + 80 &&
            player.y + 80 > enemy.y
        ) {
            gameOver = true;
        }
    });

    score++;
}

function draw() {
    ctx.clearRect(0, 0, 500, 700);

    drawRoad();

    drawCar(player.x, player.y, "red");

    enemies.forEach(enemy => {
        drawCar(enemy.x, enemy.y, "blue");
    });

    ctx.fillStyle = "white";
    ctx.font = "22px Arial";
    ctx.fillText("Score: " + Math.floor(score / 10), 15, 30);

    ctx.fillText("NITRO", 350, 30);

    ctx.fillStyle = "#333";
    ctx.fillRect(350, 40, 120, 12);

    ctx.fillStyle = "#00d9ff";
    ctx.fillRect(350, 40, 120 * nitro / 100, 12);

    if (gameOver) {
        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER", 120, 330);

        ctx.font = "20px Arial";
        ctx.fillText("Press ENTER to Restart", 130, 370);
    }
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

setInterval(() => {
    if (!gameOver) spawnEnemy();
}, 1500);

document.addEventListener("keydown", e => {
    keys[e.key] = true;

    if (e.key === "Enter" && gameOver) {
        player.x = 220;
        enemies = [];
        score = 0;
        nitro = 100;
        gameOver = false;
    }
});

document.addEventListener("keyup", e => {
    keys[e.key] = false;
});

loop();

function mobileControl(buttonId, key) {
    const button = document.getElementById(buttonId);

    button.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys[key] = true;
    });

    button.addEventListener("pointerup", () => {
        keys[key] = false;
    });

    button.addEventListener("pointerleave", () => {
        keys[key] = false;
    });

    button.addEventListener("pointercancel", () => {
        keys[key] = false;
    });
}

mobileControl("leftBtn", "ArrowLeft");
mobileControl("rightBtn", "ArrowRight");
mobileControl("nitroBtn", " ");
