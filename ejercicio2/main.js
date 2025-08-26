// 2.1

let firstDiv = document.createElement("div");

document.body.appendChild(firstDiv);

console.log(firstDiv);

// 2.2

let secondDiv = document.createElement("div");

let divP = document.createElement("p");

secondDiv.appendChild(divP);

document.body.appendChild(secondDiv);

console.log(secondDiv);

// 2.3

let thirdDiv = document.createElement("div");

for (let i = 0; i < 6; i++) {
  let divP = document.createElement("p");
  thirdDiv.appendChild(divP);
}

document.body.appendChild(thirdDiv);

console.log(thirdDiv);

// 2.4

let dynamicP = document.createElement("p");

let text = document.createTextNode("Soy dinámico!");

dynamicP.appendChild(text);

document.body.appendChild(dynamicP);

// 2.5 

let h2 = document.querySelector(".fn-insert-here");

let h2Text = document.createTextNode("Wubba Lubba dub dub");

h2.appendChild(h2Text);

// 2.6

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

let ul = document.createElement("ul");

for (const app of apps) {
  let li = document.createElement("li");
  ul.appendChild(li);
  li.textContent = app;
}

document.body.appendChild(ul);

// 2.7 

let nodes = document.querySelectorAll(".fn-remove-me");

for (const node of nodes) {
  node.remove();
}

// 2.8

let insertText = document.querySelector("div");

insertText.insertAdjacentHTML("afterend", "<p>Voy en medio!</p>");

// 2.9

let divInsertHere = document.querySelectorAll(".fn-insert-here");

for (const div of divInsertHere) {
  let divText = document.createTextNode("Voy dentro!");
  div.appendChild(divText);
}