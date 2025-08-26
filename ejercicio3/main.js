// 1.1

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

let ul = document.createElement("ul");

for (const country of countries) {
  let li = document.createElement("li")
  ul.appendChild(li);
  li.textContent = country;
}

document.body.appendChild(ul);

// 1.2

let removeMe = document.querySelector(".fn-remove-me");

removeMe.remove();

// 1.3

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

let printHere = document.querySelector('[data-function="printHere"]');

let secondUl = document.createElement("ul");

printHere.appendChild(secondUl);

for (const car of cars) {
  let li = document.createElement("li");
  secondUl.appendChild(li);
}

// 1.4

const regions = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (const region of regions) {
  let div = document.createElement("div");
  let h4 = document.createElement("h4");
  let img = document.createElement("img");
  h4.textContent = region.title;
  img.src = region.imgUrl;
  div.appendChild(h4);
  div.appendChild(img);
  document.body.appendChild(div);
}

// 1.5

let btn = document.createElement("button");

btn.onclick = function () {
 let removeDiv = document.querySelectorAll("body > div");
  if (removeDiv.length > 0) {
    removeDiv[removeDiv.length - 1].remove();
  }
}

document.body.appendChild(btn);

// 1.6

let divs = document.querySelectorAll("body > div");

for (const div of divs) {
  if (!div.hasAttribute("data-function")) {
  let divBtn = document.createElement("button")
  divBtn.onclick = function () {
    div.remove();
  }
  div.appendChild(divBtn);
  }
}