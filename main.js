const API2 = "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood";

const products = document.querySelector("#prod");

async function getProducts() {
  try {
    const res = await fetch(API2);
    const data = await res.json();
    console.log(data);
    show(data.meals);
  } catch (error) {
    console.log(error);
  }
}
getProducts();

function show(meals) {
  products.innerHTML = meals.map(item => `
    <div class="cocktail-card">
      <img class="cocktail-image" src="${item.strMealThumb}" alt="${item.strMeal}" />
      <div class="cocktail-info">
        <h4 class="cocktail-name">${item.strMeal}</h4>
        <h4>${item.strAria}</h4>
        <h4>${item.strCountry}</h4>
        <p class="cocktail-type">Seafood</p>
        <button class = "buy">Купить</button>
      </div>
    </div>
  `).join("");
}