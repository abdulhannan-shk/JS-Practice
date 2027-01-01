console.log("Hello JS!");

const bubbleContainer = document.querySelector("#bubble-container");

const hit = document.querySelector("#hit");

const timer = document.querySelector("#timer");

let score = document.querySelector("#score");

let btn = document.querySelector("#btn");

let msg = document.querySelector(".message");

let sBtn = document.querySelector(".sBtn");

let topScore = Number(localStorage.getItem("topScore")) || 0;

let currentScore = 0;

let currentHit = 0;

let gameTime = 60;

function setScore() {
  if (currentScore > topScore) {
    localStorage.setItem("topScore", JSON.stringify(currentScore));
  }
}

setScore();

function createBubbles() {
  bubbleContainer.innerHTML = "";

  for (let i = 1; i <= 80; i++) {
    let color = "#";
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    for (let i = 1; i <= 6; i++) {
      let rand = Math.floor(Math.random() * 16);
      let chars = "1234567890abcdef";
      let ch = chars[rand];
      color += ch;
      console.log(color);
    }

    let bubble = document.createElement("div");

    bubble.classList.add("bubble");
    bubble.style.backgroundColor = color;

    bubble.textContent = randomNumber;

    bubbleContainer.appendChild(bubble);
  }
}

function generateHit() {
  currentHit = Math.floor(Math.random() * 10) + 1;

  hit.textContent = currentHit;
}

function increaseScore() {
  currentScore += 20;

  score.textContent = currentScore;
}

function startTimer() {
  let interval = setInterval(function () {
    if (gameTime > 0) {
      gameTime--;
      timer.textContent = gameTime;
    } else {
      clearInterval(interval);
      if (currentScore > topScore) {
        localStorage.setItem("topScore", JSON.stringify(currentScore));
      }
      bubbleContainer.innerHTML = `
        <h2>Game Over!</h2>
        <h3>Your Score: ${currentScore}</h3>
        <button id="btn">Start Over!</button>
        `;
    }
  }, 1000);
}

bubbleContainer.addEventListener("click", function (event) {
  if (event.target.id == "btn") {
    startGame();
    return;
  }

  if (event.target.classList.contains("bubble")) {
    let clickedNumber = Number(event.target.textContent);

    if (clickedNumber == currentHit) {
      increaseScore();
      generateHit();
      createBubbles();

      msg.style.display = "none";
    } else {
      msg.style.display = "block";
      setInterval(function () {
        msg.style.display = "none";
      }, 2000);
    }
  }
});

function startGame() {
  setScore();
  gameTime = 60;
  currentScore = 0;
  timer.textContent = gameTime;
  score.textContent = currentScore;
  createBubbles();
  generateHit();
  startTimer();
}

sBtn.addEventListener("click", function () {
  startGame();
});
