const recipes = [
  {
    name: "Green Salad",
    category: "veg",
    time: "quick",
    image: "salad.jpg"
  },
  {
    name: "Grilled Chicken",
    category: "non-veg",
    time: "quick",
    image: "grilled-chicken.jpg"
  },
  {
    name: "Fruit Smoothie",
    category: "veg",
    time: "quick",
    image: "smoothie.jpg"
  },
  {
    name: "Veggie Soup",
    category: "veg",
    time: "normal",
    image: "soup.jpg"
  },
  {
    name: "Boiled Eggs",
    category: "non-veg",
    time: "quick",
    image: "boiled-eggs.jpg"
  }
];

function displayRecipes(filtered) {
  const container = document.getElementById("recipe-container");
  container.innerHTML = "";

  const filteredRecipes = recipes.filter(recipe => {
    if (filtered === "all") return true;
    return recipe.category === filtered || recipe.time === filtered;
  });

  filteredRecipes.forEach(recipe => {
    const card = `
      <div class="recipe-card">
        <img src="${recipe.image}" alt="${recipe.name}" />
        <h3>${recipe.name}</h3>
        <p>${recipe.category.toUpperCase()} | ${recipe.time === 'quick' ? "Quick Recipe" : "Normal"}</p>
      </div>
    `;
    container.innerHTML += card;
  });
}

function filterRecipes(type) {
  displayRecipes(type);
}

window.onload = () => {
  displayRecipes("all");
};
