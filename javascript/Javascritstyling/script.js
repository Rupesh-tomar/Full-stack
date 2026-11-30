let heading = document.getElementById("heading");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    heading.style.color = "red";
    heading.style.backgroundColor = "yellow";
    heading.style.fontSize = "40px";
});