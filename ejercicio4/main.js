// 1.1

let btn = document.createElement("button");

btn.id = "btnToClick";

btn.textContent = "Información";

document.body.appendChild(btn);

btn.addEventListener("click", function(ev) {
  console.log(ev);
})


// 1.2

let inputFocus = document.querySelector(".focus")

inputFocus.addEventListener("focus", function(ev) {
  console.log(ev.target.value);
})

// 1.3

let inputEvent = document.querySelector(".value")

inputEvent.addEventListener("input", function(ev) {
  console.log(ev.target.value);
})

// Parte 2

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

let ul = document.createElement("ul");

for (const album of albums) {
  let li =  document.createElement("li");
  li.textContent = album;
  ul.appendChild(li);
}

document.body.appendChild(ul);