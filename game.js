const story = document.getElementById("story");
const choices = document.getElementById("choices");
const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("safe-code");
const feedback = document.getElementById("feedback");

const clues = {
  carpet: "You lift the red carpet and find a clue: 12.",
  table: "Inside the wooden table, you discover a clue: 23.",
  mug: "A mysterious code is written on the mug: 45.",
  frame: "Behind the photo frame, you find a clue: 67."
};

function render(text, options = []) {
  story.textContent = text;
  choices.replaceChildren();
  feedback.textContent = "";
  codeForm.hidden = true;
  for (const [label, action] of options) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", action);
    choices.append(button);
  }
}

function showRoom(extra = "") {
  const intro = "Dostoskey is trapped inside room 17. Your mission is to help him escape!\n\nIn the room you see a red carpet, a wooden table, a mug, a photo frame, and a locked safe.";
  render(`${intro}${extra ? `\n\n${extra}` : ""}\n\nWhat do you want to investigate?`, [
    ["Check the red carpet", () => showRoom(clues.carpet)],
    ["Check the wooden table", () => showRoom(clues.table)],
    ["Inspect the mug", () => showRoom(clues.mug)],
    ["Inspect the photo frame", () => showRoom(clues.frame)],
    ["Open the safe", openSafe],
    ["Exit game", () => render("Thanks for playing!", [["Play again", start]])]
  ]);
}

function openSafe() {
  render("The safe has a 10-digit combination. The clues you found fit together in ascending order.");
  codeForm.hidden = false;
  codeInput.value = "";
  codeInput.focus();
}

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (codeInput.value.trim() === "1217234567") {
    render("The safe clicks open! Nice work — Dostoskey escaped room 17!", [["Play again", start]]);
  } else {
    feedback.textContent = "Incorrect code. Check the clues and try again! Room no. 17 is itself a code.";
    codeInput.select();
  }
});

function start() {
  render("WELCOME TO THE LOCKED ROOM GAME!\n\nDostoskey is trapped inside room 17. Will you help him escape?", [
    ["Begin the adventure", () => showRoom()],
    ["Exit game", () => render("Thanks for visiting!", [["Play again", start]])]
  ]);
}

start();
