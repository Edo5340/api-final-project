const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#search-inp');
const recipeDisplay = document.querySelector('#recipe-disp');
const resultsInfo = document.querySelector('#results-info');
let currentRecipes = [];
let searchedInput = '';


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
    : `https://themealdb.com/api/json/v1/1/search.php?s=${cleanTerm}`;

  const searchRecipe = await fetch(endpoint);
  const searchTermData = await searchRecipe.json();
  const recipes = Array.isArray(searchTermData.meals) ? searchTermData.meals : [];

  // Filter using cleanTerm (lowercase) so capital letters still match
  const filteredRecipes = recipes.filter(recipe => 
    recipe.strMeal.toLowerCase().includes(cleanTerm)
  );
  currentRecipes = filteredRecipes;
  searchedInput = cleanTerm;
  displayRecipes(currentRecipes) 
}

function displayRecipes(receivedRecipes) {
  const recipeSingle = 'recipe'
  const recipePlural = 'recipes'
  const wordChoice = receivedRecipes.length !== 1 ? recipePlural : recipeSingle;
  recipeDisplay.innerHTML = receivedRecipes.map((recipe) => `<div class="recipe-card">
    <img
      class="recipe-card__img"
      src="${recipe.strMealThumb}"
      alt="${recipe.strMeal}"
    />
    <h2 class="recipe-card__title">${recipe.strMeal}</h2>
    <p class="recipe-card__country">${recipe.strArea || ''}</p>
    <p class="recipe-card__source">${recipe.strSource || 'No source found'}</p>
  </div>`
  ).join('');

  resultsInfo.textContent = `Showing ${receivedRecipes.length} ${wordChoice} for ${searchedInput}`
}


function sortRecipes(event) {
  const sortType = event.target.value;
  let sortedRecipes = [...currentRecipes];
  

  if (sortType === 'a-z') {
    sortedRecipes.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
  } else if (sortType === 'z-a') {
    sortedRecipes.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
  }
  displayRecipes(sortedRecipes);
};




