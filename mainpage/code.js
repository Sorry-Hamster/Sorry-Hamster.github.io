const text = document.querySelector("#text");
const but = document.querySelector("#btn");
but.addEventListener("click", () => {
    text.textContent = "you clicked the button!";
    text.style.color = "blue";
});
//things