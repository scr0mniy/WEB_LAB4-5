import { dishes } from "./dishes.js";

const selected = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

const orderSoup    = document.querySelector("#order-soup");
const orderMain    = document.querySelector("#order-main");
const orderSalad   = document.querySelector("#order-salad");
const orderDrink   = document.querySelector("#order-drink");
const orderDessert = document.querySelector("#order-dessert");
const totalBlock   = document.querySelector("#total");



function resetHighlight(category) {
    document.querySelectorAll(".Cell").forEach(card => {
        const keyword = card.dataset.dish;
        const dish = dishes.find(d => d.keyword === keyword);
        if (dish && dish.category === category) {
            card.classList.remove("selected");
        }
    });
}

function updateOrder() {
    orderSoup.textContent    = selected.soup    ? `${selected.soup.name} — ${selected.soup.price}р` : "Блюдо не выбрано";
    orderMain.textContent    = selected.main    ? `${selected.main.name} — ${selected.main.price}р` : "Блюдо не выбрано";
    orderSalad.textContent   = selected.salad   ? `${selected.salad.name} — ${selected.salad.price}р` : "Блюдо не выбрано";
    orderDrink.textContent   = selected.drink   ? `${selected.drink.name} — ${selected.drink.price}р` : "Напиток не выбран";
    orderDessert.textContent = selected.dessert ? `${selected.dessert.name} — ${selected.dessert.price}р` : "Блюдо не выбрано";

    const total =
        (selected.soup?.price || 0) +
        (selected.main?.price || 0) +
        (selected.salad?.price || 0) +
        (selected.drink?.price || 0) +
        (selected.dessert?.price || 0);

    if (total > 0) {
        totalBlock.style.display = "block";
        totalBlock.textContent = `Стоимость заказа: ${total} р`;
    } else {
        totalBlock.style.display = "none";
    }
}

document.addEventListener("click", event => {
    if (!event.target.classList.contains("add-btn")) return;

    const card = event.target.closest(".Cell");
    const keyword = card.dataset.dish;
    const dish = dishes.find(d => d.keyword === keyword);
    if (!dish) return;

    selected[dish.category] = dish;
    resetHighlight(dish.category);
    card.classList.add("selected");
    updateOrder();
});

