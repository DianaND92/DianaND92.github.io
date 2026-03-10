function schimbaCuloarea() {

let culori = ["lightblue","lightgreen","lightyellow","lightpink","orange"];

let random = Math.floor(Math.random() * culori.length);

document.body.style.backgroundColor = culori[random];

}

function darkMode() {
document.body.classList.toggle("dark");

}

function mergiLaSectiune() {

document.getElementById("sectiuneInvatare").scrollIntoView({ behavior: "smooth" });

document.getElementById("mesajTest").style.display = "block";

}

poza.jpg