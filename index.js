var timeDisplay = document.getElementById("timeDisplay");
var startBtn = document.getElementById("startBtn");
var stopBtn = document.getElementById("stopBtn");
var resetBtn = document.getElementById("resetBtn");

var tenths = 0;
var timer = null;

function twoDigits(n) {
  if (n < 10) {
    return "0" + n;
  }
  return String(n);
}

function formatTime(t) {
  var totalSec = Math.floor(t / 10);
  var subSec = t % 10;
  var hr = Math.floor(totalSec / 3600);
  var min = Math.floor((totalSec % 3600) / 60);
  var sec = totalSec % 60;

  return twoDigits(hr) + ":" + twoDigits(min) + ":" + twoDigits(sec) + "." + subSec;
}

startBtn.addEventListener("click", function () {
  if (timer !== null) {
    return;
  }
  timer = setInterval(function () {
    tenths = tenths + 1;
    timeDisplay.textContent = formatTime(tenths);
  }, 100);
});

stopBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
});

resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  tenths = 0;
  timeDisplay.textContent = "00:00:00.0";
});