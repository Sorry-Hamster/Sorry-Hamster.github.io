const title = document.querySelector("#title");
const scoretext = document.querySelector("#score")
const highscoretext = document.querySelector("#scorehigh")

const l1 = document.querySelector('#line1')
const l2 = document.querySelector('#line2')
const l3 = document.querySelector('#line3')
const l4 = document.querySelector('#line4')
const tps = 8;//how fast things move

let obj = [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]//put how ever many as long as the rows will be
const objl = [document.querySelector('#objl1'),document.querySelector('#objl2'),document.querySelector('#objl3'),document.querySelector('#objl4')]
let curs = 0

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        curs = ((curs - 1 + 4) % 4);
    }
    if (event.key === 'ArrowDown') {
        curs = ((curs + 1)%4);
    }
});

const ful = "\n⬛";
const Em = "\n⬜";

let tracker = 0
let score = 0
let highscore = 0

const loopmain = setInterval(() => {
    tracker += 1 ;
    for (let i = 0;i < objl.length; i++) {//sets obj spots
        let text = '';
        for (let v = 0;v < obj.length-1; v++) {
            if (i == obj[v]) {
                text += '🟥';
            } else {
                if (v == 1 && curs == i) {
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
    if ((tracker % 3)===1) {
        obj[obj.length-1] = Math.floor(Math.random() * 4)
        score += 1
        scoretext.textContent = score
    }else{
        obj[obj.length-1] = -1
    }
    if (obj[1] == curs) {
        if (score > highscore) {
            highscore = score;
        }
        score = 0
        scoretext.textContent = score
        highscoretext.textContent = highscore
    }
}, (1000/tps))