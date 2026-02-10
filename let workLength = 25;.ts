let workLength = 25;
let breakLength = 5;
let timeLeft = workLength * 60;
let timerInterval = null;
let isRunning = false;
let isWork = true;

const workDisplay = document.getElementById("work-length");
const breakDisplay = document.getElementById("break-length");
const timeLeftDisplay = document.getElementById("time-left");
const timerLabel = document.getElementById("timer-label");

// Update timer display
function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timeLeftDisplay.textContent =
    `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Start / Stop timer
document.getElementById("start-stop").addEventListener("click", () => {
  if (!isRunning) {
    timerInterval = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        isRunning = false;

        // Switch between work and break
        isWork = !isWork;
        timerLabel.textContent = isWork ? "Work" : "Break";
        timeLeft = (isWork ? workLength : breakLength) * 60;
        updateDisplay();
      }
    }, 1000);

    isRunning = true;
    document.getElementById("start-stop").textContent = "Pause";
  } else {
    clearInterval(timerInterval);
    isRunning = false;
    document.getElementById("start-stop").textContent = "Start";
  }
});

// Reset timer
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
  isWork = true;
  workLength = 25;
  breakLength = 5;
  timeLeft = workLength * 60;

  workDisplay.textContent = workLength;
  breakDisplay.textContent = breakLength;
  timerLabel.textContent = "Work";
  updateDisplay();

  document.getElementById("start-stop").textContent = "Start";
});

// Adjust work/break lengths
document.getElementById("work-increase").onclick = () => {
  workLength++;
  workDisplay.textContent = workLength;
  if (!isRunning && isWork) {
    timeLeft = workLength * 60;
    updateDisplay();
  }
};

document.getElementById("work-decrease").onclick = () => {
  if (workLength > 1) {
    workLength--;
    workDisplay.textContent = workLength;
    if (!isRunning && isWork) {
      timeLeft = workLength * 60;
      updateDisplay();
    }
  }
};

document.getElementById("break-increase").onclick = () => {
  breakLength++;
  breakDisplay.textContent = breakLength;
};

document.getElementById("break-decrease").onclick = () => {
  if (breakLength > 1) {
    breakLength--;
    breakDisplay.textContent = breakLength;
  }
};

// Initialize display
updateDisplay();
