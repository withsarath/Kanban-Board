// // Select elements
// const lists = document.querySelectorAll(".list");
// const addBtn = document.getElementById("addBtn");
// const taskInput = document.getElementById("taskInput");

// // ----------------------
// // DRAG & DROP FUNCTIONS
// // ----------------------

// // Add drag events to a card
// function addDragEvents(card) {
//   card.addEventListener("dragstart", dragStart);
//   card.addEventListener("dragend", dragEnd);
// }

// // Drag start
// function dragStart(e) {
//   e.dataTransfer.setData("text/plain", this.id);
//   this.classList.add("dragging");
// }

// // Drag end
// function dragEnd() {
//   this.classList.remove("dragging");
// }

// // Allow drop
// function dragOver(e) {
//   e.preventDefault();
// }

// // When card enters list
// function dragEnter(e) {
//   e.preventDefault();
//   this.classList.add("over");
// }

// // When leaves list
// function dragLeave() {
//   this.classList.remove("over");
// }

// // Drop card
// function dragDrop(e) {
//   const id = e.dataTransfer.getData("text/plain");
//   const card = document.getElementById(id);

//   this.appendChild(card);
//   this.classList.remove("over");

//   saveBoard();
// }

// // ----------------------
// // LOCAL STORAGE
// // ----------------------

// // Save board
// function saveBoard() {
//   const data = [];

//   document.querySelectorAll(".list").forEach((list, index) => {
//     const cards = list.querySelectorAll(".card");

//     cards.forEach((card) => {
//       data.push({
//         id: card.id,
//         text: card.textContent,
//         column: index,
//       });
//     });
//   });

//   localStorage.setItem("kanbanData", JSON.stringify(data));
// }

// // Load board
// function loadBoard() {
//   const data = JSON.parse(localStorage.getItem("kanbanData"));

//   if (!data) return;

//   data.forEach((item) => {
//     const card = document.createElement("div");

//     card.className = "card";
//     card.draggable = true;
//     card.id = item.id;
//     card.textContent = item.text;

//     addDragEvents(card);

//     lists[item.column].appendChild(card);
//   });
// }

// // ----------------------
// // ADD NEW TASK
// // ----------------------

// addBtn.addEventListener("click", () => {
//   const text = taskInput.value.trim();

//   if (text === "") return;

//   const card = document.createElement("div");

//   card.className = "card";
//   card.draggable = true;
//   card.id = "card-" + Date.now();
//   card.textContent = text;

//   addDragEvents(card);

//   // Add to first column (To-Do)
//   lists[0].appendChild(card);

//   taskInput.value = "";

//   saveBoard();
// });

// // Add with Enter key
// taskInput.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") {
//     addBtn.click();
//   }
// });

// // ----------------------
// // INIT
// // ----------------------

// // Setup existing cards
// document.querySelectorAll(".card").forEach(addDragEvents);

// // Setup list events
// lists.forEach((list) => {
//   list.addEventListener("dragover", dragOver);
//   list.addEventListener("dragenter", dragEnter);
//   list.addEventListener("dragleave", dragLeave);
//   list.addEventListener("drop", dragDrop);
// });

// // Load saved board
// loadBoard();

const lists = document.querySelectorAll(".list");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");

/* --------------------
   CREATE CARD
-------------------- */

function createCard(text, id) {

  const card = document.createElement("div");
  card.className = "card";
  card.draggable = true;
  card.id = id;

  // Text
  const span = document.createElement("span");
  span.className = "card-text";
  span.textContent = text;

  // Buttons
  const btnBox = document.createElement("div");
  btnBox.className = "card-btns";

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.className = "edit-btn";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "delete-btn";

  btnBox.append(editBtn, deleteBtn);

  card.append(span, btnBox);

  addDragEvents(card);
  addEditDelete(card, span, editBtn, deleteBtn);

  return card;
}

/* --------------------
   DRAG
-------------------- */

function addDragEvents(card) {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
}

function dragStart(e) {
  e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  this.classList.add("over");
}

function dragLeave() {
  this.classList.remove("over");
}

function dragDrop(e) {
  const id = e.dataTransfer.getData("text/plain");
  const card = document.getElementById(id);

  this.appendChild(card);
  this.classList.remove("over");

  saveBoard();
}


/* --------------------
   EDIT + DELETE
-------------------- */

function addEditDelete(card, span, editBtn, deleteBtn) {

  // Edit
  editBtn.addEventListener("click", () => {

    const newText = prompt("Edit task:", span.textContent);

    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText;
      saveBoard();
    }
  });

  // Delete
  deleteBtn.addEventListener("click", () => {

    if (confirm("Delete this task?")) {
      card.remove();
      saveBoard();
    }
  });
}

/* --------------------
   ADD TASK
-------------------- */

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {

  const text = taskInput.value.trim();

  if (!text) return;

  const id = "card-" + Date.now();

  const card = createCard(text, id);

  lists[0].appendChild(card);

  taskInput.value = "";

  saveBoard();
}

/* --------------------
   STORAGE
-------------------- */

function saveBoard() {

  const data = [];

  lists.forEach((list, i) => {

    list.querySelectorAll(".card").forEach((card) => {

      data.push({
        id: card.id,
        text: card.querySelector(".card-text").textContent,
        column: i
      });

    });

  });

  localStorage.setItem("kanbanData", JSON.stringify(data));
}

function loadBoard() {

  const data = JSON.parse(localStorage.getItem("kanbanData"));

  if (!data) return;

  data.forEach((item) => {

    const card = createCard(item.text, item.id);

    lists[item.column].appendChild(card);

  });
}

/* --------------------
   INIT
-------------------- */

lists.forEach((list) => {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
});

loadBoard();
/* --------------------
   POMODORO TIMER
-------------------- */

const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startTimer");
const pauseBtn = document.getElementById("pauseTimer");
const resetBtn = document.getElementById("resetTimer");

let focusTime = 25 * 60; // 25 min
let timeLeft = focusTime;
let timer = null;
let isRunning = false;

// Format time
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;

  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

// Update UI
function updateTimer() {
  timerEl.textContent = formatTime(timeLeft);
}

// Start
startBtn.addEventListener("click", () => {

  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {

    timeLeft--;

    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timer);
      isRunning = false;

      alert("🎉 Time's up! Take a break!");

      timeLeft = focusTime;
      updateTimer();
    }

  }, 1000);

});

// Pause
pauseBtn.addEventListener("click", () => {

  clearInterval(timer);
  isRunning = false;

});

// Reset
resetBtn.addEventListener("click", () => {

  clearInterval(timer);
  isRunning = false;

  timeLeft = focusTime;

  updateTimer();

});

// Init
updateTimer();

/* --------------------
   STATS SYSTEM
-------------------- */

const totalSessionsEl = document.getElementById("totalSessions");
const totalMinutesEl = document.getElementById("totalMinutes");
const todaySessionsEl = document.getElementById("todaySessions");
const todayMinutesEl = document.getElementById("todayMinutes");

// Get today date
function getToday() {
  return new Date().toISOString().split("T")[0];
}

// Load stats
function loadStats() {

  return JSON.parse(localStorage.getItem("pomodoroStats")) || {
    totalSessions: 0,
    totalMinutes: 0,
    today: getToday(),
    todaySessions: 0,
    todayMinutes: 0,
  };
}

// Save stats
function saveStats(stats) {
  localStorage.setItem("pomodoroStats", JSON.stringify(stats));
}

// Update UI
function updateStatsUI(stats) {

  totalSessionsEl.textContent = stats.totalSessions;
  totalMinutesEl.textContent = stats.totalMinutes;

  todaySessionsEl.textContent = stats.todaySessions;
  todayMinutesEl.textContent = stats.todayMinutes;
}

// Reset daily stats if new day
function checkNewDay(stats) {

  const today = getToday();

  if (stats.today !== today) {

    stats.today = today;
    stats.todaySessions = 0;
    stats.todayMinutes = 0;

    saveStats(stats);
  }
}

// Init stats
let stats = loadStats();

checkNewDay(stats);
updateStatsUI(stats);