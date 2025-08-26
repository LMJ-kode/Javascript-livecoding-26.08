const btn = document.getElementById("file-btn");
const clicked = document.getElementById("clicked");

let num = 0;

function buttonClicked() {
  num += 1;
  console.log(num);
  clicked.textContent = num;
}

btn.addEventListener("click", buttonClicked);
