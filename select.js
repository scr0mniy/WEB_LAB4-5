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

const hSoup    = document.querySelector("#selected_soup");
const hMain    = document.querySelector("#selected_main");
const hSalad   = document.querySelector("#selected_salad");
const hDrink   = document.querySelector("#selected_drink");
const hDessert = document.querySelector("#selected_dessert");
const hTotal   = document.querySelector("#total_price");

function resetHighlight(category) {
  document.querySelectorAll(".Cell").forEach(card => {
    const keyword = card.dataset.dish;
    const dish = dishes.find(d => d.keyword === keyword);
    if (dish && dish.category === category) {
      card.classList.remove("selected");
    }
  });
}

function calcTotal() {
  return (selected.soup?.price || 0) +
    (selected.main?.price || 0) +
    (selected.salad?.price || 0) +
    (selected.drink?.price || 0) +
    (selected.dessert?.price || 0);
}

function updateOrderAndHidden() {
  orderSoup.textContent    = selected.soup    ? `${selected.soup.name} — ${selected.soup.price}р` : "Блюдо не выбрано";
  orderMain.textContent    = selected.main    ? `${selected.main.name} — ${selected.main.price}р` : "Блюдо не выбрано";
  orderSalad.textContent   = selected.salad   ? `${selected.salad.name} — ${selected.salad.price}р` : "Блюдо не выбрано";
  orderDrink.textContent   = selected.drink   ? `${selected.drink.name} — ${selected.drink.price}р` : "Напиток не выбран";
  orderDessert.textContent = selected.dessert ? `${selected.dessert.name} — ${selected.dessert.price}р` : "Блюдо не выбрано";

  const total = calcTotal();

  if (total > 0) {
    totalBlock.style.display = "block";
    totalBlock.textContent = `Стоимость заказа: ${total} р`;
  } else {
    totalBlock.style.display = "none";
    totalBlock.textContent = "";
  }

  hSoup.value    = selected.soup    ? selected.soup.keyword : "";
  hMain.value    = selected.main    ? selected.main.keyword : "";
  hSalad.value   = selected.salad   ? selected.salad.keyword : "";
  hDrink.value   = selected.drink   ? selected.drink.keyword : "";
  hDessert.value = selected.dessert ? selected.dessert.keyword : "";
  hTotal.value   = total > 0 ? String(total) : "";
}

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("add-btn")) return;

  const card = event.target.closest(".Cell");
  const keyword = card.dataset.dish;
  const dish = dishes.find(d => d.keyword === keyword);
  if (!dish) return;

  selected[dish.category] = dish;
  resetHighlight(dish.category);
  card.classList.add("selected");
  updateOrderAndHidden();
});

function showNotify(message) {
  document.querySelectorAll(".notify-overlay").forEach(n => n.remove());

  const overlay = document.createElement("div");
  overlay.className = "notify-overlay";

  const box = document.createElement("div");
  box.className = "notify";
  box.innerHTML = `
    <p>${message}</p>
    <button type="button">Окей 👌</button>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  box.querySelector("button").addEventListener("click", () => overlay.remove());
}

function isValidCombo() {
  const soup = !!selected.soup;
  const main = !!selected.main;
  const salad = !!selected.salad;
  const drink = !!selected.drink;

  if (!drink) return false;

  const v1 = soup && main && salad && drink;
  const v2 = soup && main && !salad && drink;
  const v3 = soup && !main && salad && drink;
  const v4 = !soup && main && salad && drink;
  const v5 = !soup && main && !salad && drink;

  return v1 || v2 || v3 || v4 || v5;
}

function getNotifyMessage() {
  const soup = !!selected.soup;
  const main = !!selected.main;
  const salad = !!selected.salad;
  const drink = !!selected.drink;
  const dessert = !!selected.dessert;

  if (!soup && !main && !salad && !drink && !dessert) {
    return "Ничего не выбрано. Выберите блюда для заказа";
  }
  if ((soup || main || salad) && !drink) {
    return "Выберите напиток";
  }
  if (soup && !main && !salad) {
    return "Выберите главное блюдо/салат/стартер";
  }
  if (salad && !soup && !main) {
    return "Выберите суп или главное блюдо";
  }
  if (!main && (drink || dessert)) {
    return "Выберите главное блюдо";
  }
  return "Состав ланча не соответствует доступным вариантам комбо";
}



updateOrderAndHidden();
