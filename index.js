const usersHTML = document.querySelector(".users");
const pizza = document.querySelector(".pizzas")

const usersArray = [
  {
    id: 1,
    name: "Nazbyike",
  },

  {
    id: 2,
    name: "Umar",
  },

  {
    id: 3,
    name: "Akmat",
  },
  { id: 4, name: "Amir" },

  { id: 5, name: "Artur" },

  { id: 6, name: "Nurel" },
];

// console.log(usersArray)

function renderUser(users) {
  return users.map((user) => {
    const checkIsEvenUser = user.id % 2 === 0 ? "even" : "odd";
    return `
            <li class="user ${checkIsEvenUser}"> ${user.name}</li>
        `;
  });
}

let renderHTML = renderUser(usersArray);

usersHTML.innerHTML = renderHTML.join("");

let pizzaArray = [
  {
    id: 1,
    title: "Пепперони",
    ing: "30 см, традиционное тесто, 585 г Пепперони из цыпленка , увеличенная порция моцареллы, томатный соус",
    image:
      "https://media.dodostatic.net/image/r:233x233/11ee7d5ffc0ee4d5a53d2067ef1e84fa.avif",
    price: 495,
  },

  {
    id: 2,
    title: "Сырный цыпленок",
    ing: "Цыпленок , моцарелла, смесь сыров чеддер и пармезан, томаты , чеснок сухой, сырный соус, соус альфредо",
    image:
      "https://media.dodostatic.net/image/r:233x233/11ee7d6007f1524da2ed9c24d3c57ace.avif",
    price: 525,
  },

  {
    id: 2,
    title: "Мексиканская",
    ing: "Цыпленок, моцарелла, сладкий перец , красный лук , острый перец халапеньо , томаты , соус сальса, томатный соус ",
    image:
      "https://media.dodostatic.net/image/r:233x233/11ef02374c703b36befb978e377346a2.avif",
    price: 495,
  },
];

function renderPizza(pizzas) {
  return pizzas.map((pizza) => {
    return `
      <li class="pizza">
        <img src="${pizza.image}"alt="pizza image"/>
        <h2 class="title">${pizza.title}</h2>
        <p class="ing">${pizza.ing}</p>
        <div class="pizza-bottom">
        <span class="pricd">от ${pizza.price} сом</span>
         <button class="button">Выбрать</button>
         </div>
        </li>
        `;
  });
}

let renderPizzaHTML = renderPizza(pizzaArray);
pizza.innerHTML = renderPizzaHTML.join("");
