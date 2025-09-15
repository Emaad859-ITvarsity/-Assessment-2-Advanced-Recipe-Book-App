document.addEventListener('DOMContentLoaded', () => {
  const recipeList = document.getElementById('recipe-list');
  const recipeDetail = document.getElementById('recipe-detail');
  const searchInput = document.getElementById('search');

  function renderRecipeList(filter = '') {
    recipeList.innerHTML = '';
    const filtered = recipes.filter(r => r.name.toLowerCase().includes(filter.toLowerCase()));
    if (filtered.length === 0) {
      recipeList.innerHTML = '<p>No recipes found.</p>';
      return;
    }
    filtered.forEach(recipe => {
      const card = document.createElement('div');
      card.className = 'recipe-card';
      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <h2>${recipe.name}</h2>
      `;
      card.addEventListener('click', () => showRecipeDetail(recipe));
      recipeList.appendChild(card);
    });
  }

  function showRecipeDetail(recipe) {
    recipeDetail.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h2>${recipe.name}</h2>
      <div class="ingredients">
        <h3>Ingredients</h3>
        <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>
      <div class="instructions">
        <h3>Instructions</h3>
        <ol>${recipe.instructions.map(i => `<li>${i}</li>`).join('')}</ol>
      </div>
      <button id="close-detail">Back to list</button>
    `;
    recipeDetail.classList.remove('hidden');
    document.getElementById('close-detail').onclick = () => {
      recipeDetail.classList.add('hidden');
    };
  }

  searchInput.addEventListener('input', e => {
    renderRecipeList(e.target.value);
    recipeDetail.classList.add('hidden');
  });

  renderRecipeList();
});
