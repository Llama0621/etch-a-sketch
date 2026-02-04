const container = document.getElementById("container");
const button = document.getElementById("myButton");
const rainbow = document.getElementById("color");
const challenge = document.getElementById("challenge");

let isRainbow = false;
let isChallenge = false;

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function addOpacity(opac) {
    if (opac === 1) {
        return 1;
    }
    return opac + 0.1;
}

rainbow.addEventListener("click", () => {
    isRainbow = !isRainbow;
});

challenge.addEventListener("click", () => {
    isChallenge = !isChallenge;
});

for (let i = 0; i < 256; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("items");
    let opacity = 0;
    newDiv.addEventListener("mouseenter", (e) => {
        let element = e.target.closest("div");
        opacity = addOpacity(opacity);
        if (isRainbow) {
            element.style.backgroundColor = getRandomColor()
        }
        else {
            element.style.backgroundColor = "black";
        }
        if (isChallenge) {
            element.style.opacity = opacity;
        }
    });
    container.appendChild(newDiv);
}

button.addEventListener("click", () => {
    const num = prompt("Enter a grid size");
    if (num < 1 || num > 100) return;

    container.replaceChildren();
    container.style.setProperty('--n', num);

    for (let i = 0; i < (num*num); i++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("items");
        let opacity = 0;
        newDiv.addEventListener("mouseenter", (e) => {
            let element = e.target.closest("div");
            opacity = addOpacity(opacity);
            if (isRainbow) {
                element.style.backgroundColor = getRandomColor()
            }
            else {
                element.style.backgroundColor = "black";
            }
            if (isChallenge) {
                element.style.opacity = opacity;
            }
        });
    container.appendChild(newDiv);
    }
});