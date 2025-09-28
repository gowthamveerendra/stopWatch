let time = document.getElementById("time");
let milli = 0;
let seconds = 0;
let minutes = 0;
let hour = 0;
let timer;
let isWorking = false;
function startbtn() {
  if (isWorking) {
    return;
  }
  isWorking = true;
  timer = setInterval(function () {
    milli++;
    if (milli == 99) {
      seconds++;
      milli = 0;
      if (seconds == 60) {
        minutes++;
        seconds = 0;
      }
    }
    let mil;
    let sec;
    let min;
    if (minutes < 10) {
      min = "0" + minutes;
    } else {
      min = minutes;
    }
    if (seconds < 10) {
      sec = "0" + seconds;
    } else {
      sec = seconds;
    }
    if (milli < 10) {
      mil = "0" + milli;
    } else {
      mil = milli;
    }
    console.log(time);
    time.textContent = min + ":" + sec + ":" + mil;
  }, 10);
}
function stopbtn() {
  clearInterval(timer);
  isWorking = false;
}
function resetbtn() {
  clearInterval(timer);
  minutes = 0;
  seconds = 0;
  milli = 0;
  time.textContent = "00:00:00";
  isWorking = false;
}
