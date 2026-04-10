console.log("Game check");

let score = Number(prompt("Enter your score"));
let hasPower = prompt("Do you have a power? (yes/no)");

if (score >= 80 || hasPower === "yes") {
    alert("You passed the level!");
} else {
    alert("You failed the level");
}