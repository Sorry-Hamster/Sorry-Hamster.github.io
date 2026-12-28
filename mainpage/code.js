const text = document.querySelector("#text");
const but = document.querySelector("#btn");
const title = document.querySelector("#title");

const l1 = document.querySelector('#line1')
const l2 = document.querySelector('#line2')
const l3 = document.querySelector('#line3')
const l4 = document.querySelector('#line4')
const tps = 12;

const lines = [l1, l2, l3, l4]
let obj = [0,0,1,2,3,3,3,4,5,0]
const objl = [document.querySelector('#objl1'),document.querySelector('#objl2'),document.querySelector('#objl3'),document.querySelector('#objl4')]
let curs = 0

but.addEventListener("click", () => {
    text.textContent = "but hit";
    text.style.color = "blue";
    title.textContent = "still the MainPage";
});

document.addEventListener('keydown', (event) => {
    console.log('key preesed ',event.key);
    console.log('physical key code ', event.code);
    if (event.key === 'Enter') {
        console.log('user hit key');
    }
    text.textContent = event.key
    if (event.key === 'ArrowDown') {
        curs = ((curs - 1 + 4) % 4);
    }
    if (event.key === 'ArrowUp') {
        curs = ((curs + 1)%4);
    }
    console.log(curs)
    console.log(lines)
});

const ful = "\nX";
const Em = "\nO";

const loopmain = setInterval(() => {
for (let i = 0;i < lines.length; i++) {//sets char spots to blank
    lines[i].textContent = Em;
}
lines[curs].textContent = ful;

for (let i = 0;i < lines.length; i++) {//sets obj spots
    let text = '';
    for (let v = 0;v < 10; v++) {
        if (i == obj[v]) {
            text += 'x';
        } else {
            text += 'O';
        }
    }
    lines[i].textContent = text;
}
}, (1000/tps))