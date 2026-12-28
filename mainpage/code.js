const text = document.querySelector("#text");
const but = document.querySelector("#btn");
const title = document.querySelector("#title");

const l1 = document.querySelector('#line1')
const l2 = document.querySelector('#line2')
const l3 = document.querySelector('#line3')
const l4 = document.querySelector('#line4')
const tps = 4;//how fast things move

const lines = [l1, l2, l3, l4]
let obj = [0,0,1,2,2,2,3,3,3,0]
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
    if (event.key === 'ArrowUp') {
        curs = ((curs - 1 + 4) % 4);
    }
    if (event.key === 'ArrowDown') {
        curs = ((curs + 1)%4);
    }
    console.log(curs)
    console.log(lines)
});

const ful = "\n⬛";
const Em = "\n⬜";

let tracker = 0

const loopmain = setInterval(() => {
    tracker += 1 ;
    for (let i = 0;i < lines.length; i++) {//sets char spots to blank
        lines[i].textContent = Em;
    }
    lines[curs].textContent = ful;
    for (let i = 0;i < lines.length; i++) {//sets obj spots
        let text = '';
        for (let v = 0;v < 10; v++) {
            if (i == obj[v]) {
                text += '🟥';
            } else {
                if (i == 1 && curs == v) {
                    text += '⬛';
                }else{
                text += '⬜';
                }
            }
        }
        objl[i].textContent = text;
    }
    for (let i = 0;i< obj.length-1; i++) {
        if (obj[i+1] === undefined) {
            obj[i] = -1
        }else{
            obj[i] = obj[i+1]
        }
    }
    if ((tracker % 4)===1) {
        obj[obj.length-1] = Math.floor(Math.random() * 4)
    }else{
        obj[obj.length-1] = -1
    }
}, (1000/tps))