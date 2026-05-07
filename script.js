const character = document.getElementById("character");
const obstacle = document.getElementById("obstacle");
const scoreDisplay = document.getElementById("score");
const jumpBtn = document.getElementById("jumpBtn");

let score = 0;
let isAlive = true;

// Jump when user presses space, clicks anywhere, or taps button
document.addEventListener("keydown", e => {
  if (e.code === "Space") jump();
});
document.addEventListener("click", e => {
  // Prevent double trigger when pressing the button
  if (e.target.id !== "jumpBtn") jump();
});
jumpBtn.addEventListener("click", jump);

function jump() {
  if (character.classList != "jump") {
    character.classList.add("jump");
    setTimeout(() => {
      character.classList.remove("jump");
    }, 500);
  }
}

// Collision detection
let checkCollision = setInterval(() => {
  if (!isAlive) return;

  let characterBottom = parseInt(
    window.getComputedStyle(character).getPropertyValue("bottom")
  );
  let obstacleRight = parseInt(
    window.getComputedStyle(obstacle).getPropertyValue("right")
  );

  // Collision condition
  if (obstacleRight > 500 && obstacleRight < 540 && characterBottom <= 20) {
    alert("Game Over! Final Score: " + score);
    isAlive = false;
    obstacle.style.animation = "none";
  } else {
    score++;
    scoreDisplay.textContent = "Score: " + score;
  }
}, 100);
s