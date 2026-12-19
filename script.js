let seconds = 0;
let minutes = 0;
let hours = 0;

let interval = null;

let display = document.getElementById("display");
let laps = document.getElementById("laps");


// Display Timer

function updateDisplay() {

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    display.textContent = h + ":" + m + ":" + s;
}


// Start Stopwatch

document.getElementById("start").onclick = function() {

    if (interval !== null) return;

    interval = setInterval(function() {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);

};


// Pause Stopwatch

document.getElementById("pause").onclick = function() {

    clearInterval(interval);
    interval = null;

};


// Reset Stopwatch

document.getElementById("reset").onclick = function() {

    clearInterval(interval);

    interval = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    laps.innerHTML = "";

    updateDisplay();

};


// Lap Time

document.getElementById("lap").onclick = function() {

    if (interval === null) return;

    let li = document.createElement("li");

    li.textContent = "Lap " +
        (laps.children.length + 1) +
        " - " + display.textContent;

    laps.appendChild(li);

};