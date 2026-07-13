const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString();

    const date = now.toDateString();

    timeElement.textContent = time;
    dateElement.textContent = date;
}

updateClock();

setInterval(updateClock, 1000);