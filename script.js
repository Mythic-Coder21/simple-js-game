const strengths = {
Fire: ["Air", "Earth"],
Water: ["Fire", "Lightning"],
Earth: ["Water", "Lightning"],
Air: ["Earth", "Water"],
Lightning: ["Air", "Fire"]
};

const elements = ["Fire", "Water", "Earth", "Air", "Lightning"];

let playerHP = 100;
let enemyHP = 100;

function playRound(playerElement) {
if (playerHP <= 0 || enemyHP <= 0) return;

document.getElementById("turn-indicator").innerText = "Enemy is thinking...";

setTimeout(() => {
const enemyElement = elements[Math.floor(Math.random() * elements.length)];

let playerDamage = 0;
let enemyDamage = 0;

if (playerElement === enemyElement) {
playerDamage = 10;
enemyDamage = 10;
} else if (strengths[playerElement].includes(enemyElement)) {
playerDamage = 25;
enemyDamage = 5;
} else {
playerDamage = 5;
enemyDamage = 25;
}

enemyHP -= playerDamage;
playerHP -= enemyDamage;

enemyHP = Math.max(enemyHP, 0);
playerHP = Math.max(playerHP, 0);

document.getElementById("player-hp").innerText = playerHP;
document.getElementById("enemy-hp").innerText = enemyHP;

// Animate attacks
document.getElementById("player-sprite").classList.add("attack-animation");
document.getElementById("enemy-sprite").classList.add("attack-animation");
setTimeout(() => {
document.getElementById("player-sprite").classList.remove("attack-animation");
document.getElementById("enemy-sprite").classList.remove("attack-animation");
}, 300);

const log = document.getElementById("log");
log.innerHTML = `
<p>You used <strong>${playerElement}</strong></p>
<p>Enemy used <strong>${enemyElement}</strong></p>
<p>You dealt <strong>${playerDamage}</strong> damage!</p>
<p>Enemy dealt <strong>${enemyDamage}</strong> damage!</p>
`;

if (playerHP <= 0 && enemyHP <= 0) {
log.innerHTML += `<h2>It's a draw!</h2>`;
gameOver();
} else if (enemyHP <= 0) {
log.innerHTML += `<h2>🎉 You win!</h2>`;
gameOver();
} else if (playerHP <= 0) {
log.innerHTML += `<h2>💀 You lose!</h2>`;
gameOver();
} else {
document.getElementById("turn-indicator").innerText = "Your Turn";
}
}, 600);
}

function restartGame() {
playerHP = 100;
enemyHP = 100;
document.getElementById("player-hp").innerText = playerHP;
document.getElementById("enemy-hp").innerText = enemyHP;
document.getElementById("log").innerHTML = "";
document.getElementById("turn-indicator").innerText = "Your Turn";
document.getElementById("restart").style.display = "none";
}

function gameOver() {
document.getElementById("turn-indicator").innerText = "Game Over";
document.getElementById("restart").style.display = "inline-block";
}
