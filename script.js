const startBtn = document.getElementById("startBtn");
const display = document.getElementById("display");
const message = document.getElementById("message");

let timer;

startBtn.addEventListener("click", startTimer);

function startTimer() {
    clearInterval(timer);
    message.innerText = "";

    let minutes = parseInt(document.getElementById("minutes").value) || 0;
    let seconds = parseInt(document.getElementById("seconds").value) || 0;

    let totalSeconds = minutes * 60 + seconds;

    updateDisplay(totalSeconds);

    timer = setInterval(() => {
        totalSeconds--;

        if (totalSeconds < 0) {
            clearInterval(timer);
            display.innerText = "00:00";
            message.innerText = "⏰ Time's up!";
        } else {
            updateDisplay(totalSeconds);
        }
    }, 1000);
}

function updateDisplay(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    display.innerText = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}
