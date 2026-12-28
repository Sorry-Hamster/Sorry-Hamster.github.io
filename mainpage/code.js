const text = document.querySelector("#text");
const but = document.querySelector("#btn");
const title = document.querySelector("#title");
but.addEventListener("click", () => {
    text.textContent = "but hit";
    text.style.color = "blue";
    title.textContent = "still the MainPage";
});