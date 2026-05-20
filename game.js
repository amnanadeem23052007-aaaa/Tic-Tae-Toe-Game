const boxes = document.querySelectorAll(".boxes");
const reset = document.querySelector(".reset");
let turn = "X";
let gameOver = false;
// false means game is still running.

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

boxes.forEach((c, i) => {
  c.onclick = () => {
    if (c.textContent || gameOver) return;
    c.textContent = turn;  

    let winningPattern = checkWin();
  if (winningPattern) {
  highlight(winningPattern);
  gameOver = true;

  // Delay alert so highlight appears first
  setTimeout(() => {
    alert(turn + " Wins!");
  }, 150);

  return;
}


    turn = turn === "X" ? "O" : "X";
  };
});


function checkWin() {
  return wins.find(p => {
    return p.every(i => boxes[i].textContent === turn);
  });
}
// wins.find() → searches for the first winning pattern

// p.every() → checks if all three positions have the current player's symbol

// If yes → returns that pattern

// If no pattern matches → returns undefined


function highlight(pattern) {
  pattern.forEach(i => {
    boxes[i].style.color = "#00eaff";
    boxes[i].style.boxShadow = "0 0 20px #00eaff";
  });
}

reset.onclick = () => {
  boxes.forEach(c => {
    c.textContent = "";
    c.style.color = "#fff";
    c.style.boxShadow = "none";
  });
  turn = "X";
  gameOver = false;
};
