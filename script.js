let inc = document.getElementById("inc");
let dec = document.getElementById("dec");
let reset = document.getElementById("reset");
let Count = document.getElementById("Count");

inc.addEventListener("click", () => {
    Count.innerText = Number(Count.innerText) + 1;
})
dec.addEventListener("click", () => {
    Count.innerText = Number(Count.innerText) - 1;
})
reset.addEventListener("click", () => {
    Count.innerText = 0;
})




