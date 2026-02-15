// main.js

console.log("Hello, World!");
let targetElement = document.querySelector("h1");
targetElement.addEventListener("mouseover", function() {
    console.log(this.innerText);
    this.innerText = "Put the Consumption First.";
    this.style = "cursor: not-allowed";
});
targetElement.addEventListener("mouseout", function () {
    this.innerText = "Put the Customer First.";
    this.style = "cursor: pointer";
})
