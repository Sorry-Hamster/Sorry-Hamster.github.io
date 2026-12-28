const text = document.querySelector("#text");
const but = document.querySelector("#btn");
const title = document.querySelector("#title");
but.addEventListener("click", () => {
    text.textContent = "but hit";
    text.style.color = "blue";
    title.textContent = "still the MainPage";
});

document.addEventListener('keydown', (event) => {
    console.log('key preesed ',event.key);
    console.log('physical key code ', event.code);
    if (event.key === 'enter') {
        console.log('user hit key');
    }
    text.textContent = event.key
});