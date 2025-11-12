const container = document.querySelector("#container");

for(let i = 0; i < 10; i++){
    const btn = document.createElement("button");
    btn.classList.add("btn", "number");
    btn.id = i;
    btn.textContent = i;
    container.appendChild(btn);
}
