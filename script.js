const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let ball = { x: 200, y: 200, r: 20 };

function drawBall() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Xal: " + score, 10, 30);
}

canvas.addEventListener("click", function(e) {
    let rect = canvas.getBoundingClientRect();
    let mouseX = e.clientX - rect.left;
    let mouseY = e.clientY - rect.top;

    let dx = mouseX - ball.x;
    let dy = mouseY - ball.y;
    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < ball.r) {
        score++;
        ball.x = Math.random() * (canvas.width - 40) + 20;
        ball.y = Math.random() * (canvas.height - 40) + 20;
        drawBall();
    }
});

drawBall();
