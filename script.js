const API = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=m";

const products = document.querySelector("#prod");

async function getProducts() {
  try {
    const res = await fetch(API);
    const data = await res.json();
    console.log(data);
    show(data.drinks);
  } catch (error) {
    console.log(error);
  }
}
getProducts();

function show(drinks) {
  products.innerHTML = drinks.map(item => `
    <div class="cont">
      <div class="card">
        <img src="${item.strDrinkThumb}" />
        <h4>${item.strDrink}</h4>
        <h4>${item.strIngredient1}</h4>
        <h4>${item.strIngredient2}</h4>
        <h4>${item.strIngredient3}</h4>
        <button class = "buy">Купить</button>
      </div>
    </div>
  `).join("");
}