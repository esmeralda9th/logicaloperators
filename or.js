console.log("JavaScript is connected");
let admin = confirm("Are you an admin?");
let moderator = confirm("Are you a moderator");

if (admin || moderator) {
alert("You have access to the admin panel");
} else {
  alert("You do not have acess to the admin panel");
}


