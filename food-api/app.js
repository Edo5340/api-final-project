
const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#search-inp');
const recipeDisplay = document.querySelector('#recipe-disp');


searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    recipeSearch(searchTerm);
  }
});

async function recipeSearch(searchTerm) {
  const cleanTerm = searchTerm.toLowerCase();
  const firstLetter = cleanTerm[0];

  // Use '?f=' for a single letter, and '?s=' for 2 or more letters
  const endpoint = cleanTerm.length === 1
    ? `https://themealdb.com/api/json/v1/1/search.php?f=${firstLetter}`
    : `https://www.themealdb.com/api/json/v1/1/search.php?s=${cleanTerm}`;

  const searchRecipe = await fetch(endpoint);
  const searchTermData = await searchRecipe.json();
  const recipes = Array.isArray(searchTermData.meals) ? searchTermData.meals : [];

  // Filter using cleanTerm (lowercase) so capital letters still match
  const filteredRecipes = recipes.filter(recipe => 
    recipe.strMeal.toLowerCase().startsWith(cleanTerm)
  );

  recipeDisplay.innerHTML = filteredRecipes.map((recipe) => `<div class="recipe-card">
    <img
      class="recipe-card__img"
      src="${recipe.strMealThumb}"
      alt="${recipe.strMeal}"
    />
    <h2 class="recipe-card__title">${recipe.strMeal}</h2>
    <p class="recipe-card__country">${recipe.strArea}</p>
    <p class="recipe-card__source">${recipe.strSource || ''}</p>
  </div>`
  ).join('');
}

// async function recipeSearch(searchTerm) {
//   const searchRecipe = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
//   const searchTermData = await searchRecipe.json();
//   const recipes = searchTermData.meals || [];
//   const filteredRecipes = recipes.filter(recipe => 
//         recipe.strMeal.toLowerCase().startsWith(searchTerm)
//       );
//   console.log(searchRecipe);
//   recipeDisplay.innerHTML = filteredRecipes.map((recipe) => `<div class="recipe-card">
//     <img
//       class="recipe-card__img"
//       src="${recipe.strMealThumb}"
//       alt=""
//     />
//     <h2 class="recipe-card__title">${recipe.strMeal}</h2>
//     <p class="recipe-card__country">${recipe.strCountry}</p>
//     <p class="recipe-card__source">${recipe.strSource}</p>
//   </div>`
//   ).join('')
  
// }

// recipeSearch(searchTerm);



const resultsInfo = document.querySelector('#results-info');
const sortSelect = document.querySelector('#sort-select');

let currentRecipes = [];


// async function recipeSearch() {
//   const searchRecipe = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
//   const data = await searchRecipe.json();
  
//   // Access the .meals array from the response object
//   const recipes = data.meals || []; 

//   recipeDisplay.innerHTML = recipes.map((recipe) => `<div class="recipe-card">
//     <img
//       class="recipe-card__img"
//       src="${recipe.strMealThumb}"
//       alt="${recipe.strMeal}"
//     />
//     <h2 class="recipe-card__title">${recipe.strMeal}</h2>
//     <p class="recipe-card__year">${recipe.strCategory}</p>
//   </div>`).join(''); // .join('') converts the array of strings into one HTML string
// }