console.log("JavaScript is connected");

let hour = Number(prompt("Enter the hour you arrived (only the hour, like 7 or 8)"));
let minutes = Number(prompt("Enter the minutes (like 30)"));

if (hour < 7 || (hour === 7 && minutes <= 45)) {
    alert("You arrived on time!");
} else {
    alert("You arrived late");
}
