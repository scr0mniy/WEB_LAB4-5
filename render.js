import { dishes } from "./dishes.js";

function createCard(dish) {
    const div = document.createElement("div");
    div.classList.add("Cell");
    div.dataset.dish = dish.keyword;
    div.dataset.kind = dish.kind;

    div.innerHTML = `
        <img class="img" src="${dish.image}">
        <p>${dish.price}р</p>
        <p>${dish.name}</p>
        <p class="mil">${dish.count}</p>
        <button class="add-btn">Добавить</button>
    `;

    return div;
}

const categories = {
    soup: document.querySelector("#soups"),
    main: document.querySelector("#mains"),
    salad: document.querySelector("#salads"),
    drink: document.querySelector("#drinks"),
    dessert: document.querySelector("#desserts")
};

function renderCategory(category, filter = null) {
    const block = categories[category];
    block.innerHTML = "";

    const items = dishes
        .filter(d => d.category === category)
        .filter(d => !filter || d.kind === filter)
        .sort((a, b) => a.name.localeCompare(b.name));

    items.forEach(d => block.appendChild(createCard(d)));
}

Object.keys(categories).forEach(cat => renderCategory(cat));


document.addEventListener("click", e => {
    if (!e.target.matches(".filters button")) return;

    const btn = e.target;
    const category = btn.closest(".filters").dataset.category;
    const kind = btn.dataset.kind;

    if (btn.classList.contains("active")) {
        btn.classList.remove("active");
        renderCategory(category);
        return;
    }

    btn.closest(".filters").querySelectorAll("button")
        .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    renderCategory(category, kind);
});
