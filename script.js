const container = document.getElementById("container");

for (let i = 0; i < 256; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("items");
    newDiv.addEventListener("mouseenter", (e) => {
        let element = e.target.closest("div");
        element.style.backgroundColor = "black";
    });
    container.appendChild(newDiv);
}

