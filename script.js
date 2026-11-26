const TOTAL_SECONDS = 10 * 60;

const timerElement = document.getElementById("timer");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const statusElement = document.getElementById("timer-status");
const progressBar = document.getElementById("progress-bar");
const startButton = document.getElementById("start-btn");
const pauseButton = document.getElementById("pause-btn");
const resetButton = document.getElementById("reset-btn");
const modal = document.getElementById("time-up-modal");
const closeModalButton = document.getElementById("close-modal-btn");

let remainingSeconds = TOTAL_SECONDS;
let intervalId = null;
let deadline = null;

function renderTimer() {
  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");
  minutesElement.textContent = minutes;
  secondsElement.textContent = seconds;
  timerElement.setAttribute("aria-label", `Thời gian còn lại ${minutes} phút ${seconds} giây`);
  progressBar.style.width = `${((TOTAL_SECONDS - remainingSeconds) / TOTAL_SECONDS) * 100}%`;
  timerElement.classList.toggle("warning", remainingSeconds > 0 && remainingSeconds < 60);
}

function stopInterval() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function finishTimer() {
  stopInterval();
  remainingSeconds = 0;
  deadline = null;
  renderTimer();
  statusElement.textContent = "Đã hoàn thành!";
  startButton.disabled = true;
  pauseButton.disabled = true;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  closeModalButton.focus();
}

function tick() {
  if (deadline === null) return;
  // Dùng deadline giúp giảm sai lệch khi setInterval bị trình duyệt trì hoãn.
  remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  renderTimer();
  if (remainingSeconds === 0) finishTimer();
}

function startTimer() {
  if (intervalId !== null || remainingSeconds <= 0) return;
  deadline = Date.now() + remainingSeconds * 1000;
  statusElement.textContent = "Đang đếm ngược...";
  startButton.disabled = true;
  pauseButton.disabled = false;
  tick();
  intervalId = setInterval(tick, 250);
}

function pauseTimer() {
  if (intervalId === null) return;
  tick();
  stopInterval();
  deadline = null;
  if (remainingSeconds > 0) {
    statusElement.textContent = "Đã tạm dừng";
    startButton.disabled = false;
    pauseButton.disabled = true;
  }
}

function resetTimer() {
  stopInterval();
  deadline = null;
  remainingSeconds = TOTAL_SECONDS;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  statusElement.textContent = "Sẵn sàng bắt đầu";
  startButton.disabled = false;
  pauseButton.disabled = true;
  renderTimer();
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  resetButton.focus();
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
closeModalButton.addEventListener("click", closeModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("show")) closeModal();
});
// Dọn interval khi người dùng rời trang.
window.addEventListener("pagehide", stopInterval);

renderTimer();
