const FAVORITES_KEY = "pantrypilot_favorites_v1";

const recipeLibrary = [
  {
    id: "lemon-herb-chicken-rice-bowl",
    title: "Lemon Herb Chicken Rice Bowl",
    cuisine: "Mediterranean",
    meal: "Dinner",
    time: 32,
    difficulty: "Easy",
    serves: 2,
    dietary: ["gluten-free", "dairy-free", "high-protein"],
    description: "Seared chicken with rice, cucumber, and tomato in a bright lemon dressing.",
    ingredients: ["chicken breast", "rice", "cucumber", "tomato", "olive oil", "lemon", "garlic", "parsley"],
    steps: [
      "Season chicken with salt, pepper, and minced garlic.",
      "Cook rice according to package instructions.",
      "Sear chicken in olive oil until cooked through and golden.",
      "Mix chopped cucumber and tomato with lemon juice and parsley.",
      "Slice chicken, layer over rice, and finish with the fresh salad."
    ],
    tip: "Add a spoon of yogurt sauce if you are not dairy-free."
  },
  {
    id: "smoky-chickpea-tomato-skillet",
    title: "Smoky Chickpea Tomato Skillet",
    cuisine: "Mediterranean",
    meal: "Dinner",
    time: 24,
    difficulty: "Easy",
    serves: 3,
    dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"],
    description: "A one-pan chickpea dish with tomato, onion, and warm spices.",
    ingredients: ["chickpeas", "tomato", "onion", "garlic", "paprika", "olive oil", "spinach", "lemon"],
    steps: [
      "Saute onion and garlic in olive oil until soft.",
      "Add paprika and cook for 30 seconds.",
      "Stir in chopped tomato and chickpeas, then simmer for 10 minutes.",
      "Fold in spinach until wilted.",
      "Finish with lemon juice and serve with warm bread or rice."
    ],
    tip: "Top with chili flakes for extra heat."
  },
  {
    id: "ginger-garlic-tofu-stir-fry",
    title: "Ginger Garlic Tofu Stir-Fry",
    cuisine: "Asian",
    meal: "Dinner",
    time: 28,
    difficulty: "Medium",
    serves: 2,
    dietary: ["vegetarian", "vegan", "dairy-free"],
    description: "Crisp tofu and vegetables tossed in a savory ginger garlic sauce.",
    ingredients: ["tofu", "broccoli", "carrot", "bell pepper", "soy sauce", "ginger", "garlic", "rice"],
    steps: [
      "Press tofu, cube it, and pan-sear until lightly crisp.",
      "Stir-fry broccoli, carrot, and bell pepper for 4 to 5 minutes.",
      "Mix soy sauce, ginger, garlic, and a splash of water.",
      "Return tofu to the pan and coat everything with sauce.",
      "Serve immediately over hot rice."
    ],
    tip: "Use tamari if you need a gluten-free option."
  },
  {
    id: "creamy-tomato-basil-pasta",
    title: "Creamy Tomato Basil Pasta",
    cuisine: "Italian",
    meal: "Dinner",
    time: 30,
    difficulty: "Easy",
    serves: 3,
    dietary: ["vegetarian"],
    description: "Comforting pasta in a tomato sauce with basil and a touch of cream.",
    ingredients: ["pasta", "tomato", "onion", "garlic", "basil", "cream", "olive oil", "parmesan"],
    steps: [
      "Cook pasta until al dente.",
      "Saute onion and garlic in olive oil.",
      "Add tomato and simmer until thickened.",
      "Stir in cream and basil, then season.",
      "Toss pasta with sauce and finish with parmesan."
    ],
    tip: "Reserve pasta water to adjust sauce consistency."
  },
  {
    id: "black-bean-breakfast-tacos",
    title: "Black Bean Breakfast Tacos",
    cuisine: "Mexican",
    meal: "Breakfast",
    time: 20,
    difficulty: "Easy",
    serves: 2,
    dietary: ["vegetarian"],
    description: "Quick breakfast tacos with black beans, eggs, and salsa.",
    ingredients: ["black beans", "eggs", "tortilla", "onion", "tomato", "avocado", "salsa", "cilantro"],
    steps: [
      "Warm tortillas on a dry pan.",
      "Scramble eggs with a pinch of salt.",
      "Heat black beans with onion and tomato.",
      "Fill tortillas with eggs and beans.",
      "Top with avocado, salsa, and cilantro."
    ],
    tip: "Use tofu scramble for a vegan variation."
  },
  {
    id: "spinach-mushroom-egg-wrap",
    title: "Spinach Mushroom Egg Wrap",
    cuisine: "American",
    meal: "Breakfast",
    time: 18,
    difficulty: "Easy",
    serves: 1,
    dietary: ["vegetarian", "high-protein"],
    description: "A protein-forward breakfast wrap with sauteed vegetables and eggs.",
    ingredients: ["eggs", "spinach", "mushroom", "whole wheat wrap", "onion", "olive oil", "pepper", "cheese"],
    steps: [
      "Saute onion and mushroom until browned.",
      "Add spinach and cook until wilted.",
      "Scramble eggs in the same pan.",
      "Warm the wrap and fill with eggs and vegetables.",
      "Add cheese, roll tightly, and slice in half."
    ],
    tip: "Add hot sauce or mustard for extra flavor."
  },
  {
    id: "roasted-veggie-quinoa-salad",
    title: "Roasted Veggie Quinoa Salad",
    cuisine: "Mediterranean",
    meal: "Lunch",
    time: 35,
    difficulty: "Medium",
    serves: 3,
    dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"],
    description: "Roasted vegetables and quinoa with a citrus herb dressing.",
    ingredients: ["quinoa", "zucchini", "bell pepper", "chickpeas", "olive oil", "lemon", "parsley", "cucumber"],
    steps: [
      "Roast zucchini and bell pepper at high heat until charred.",
      "Cook quinoa and let it cool slightly.",
      "Whisk olive oil, lemon juice, and chopped parsley.",
      "Combine quinoa, roasted veggies, chickpeas, and cucumber.",
      "Toss with dressing and serve warm or chilled."
    ],
    tip: "Great for meal prep for up to three days."
  },
  {
    id: "turkey-bean-chili",
    title: "Turkey Bean Chili",
    cuisine: "American",
    meal: "Dinner",
    time: 40,
    difficulty: "Medium",
    serves: 4,
    dietary: ["gluten-free", "dairy-free", "high-protein"],
    description: "Hearty turkey chili with beans and tomatoes in one pot.",
    ingredients: ["ground turkey", "kidney beans", "tomato", "onion", "garlic", "chili powder", "cumin", "bell pepper"],
    steps: [
      "Brown turkey with onion and garlic.",
      "Add bell pepper and spices, then cook briefly.",
      "Stir in tomato and kidney beans.",
      "Simmer for 20 to 25 minutes until thick.",
      "Adjust seasoning and serve hot."
    ],
    tip: "Add corn for a sweeter bite and extra texture."
  },
  {
    id: "paneer-pepper-rice-bowl",
    title: "Paneer Pepper Rice Bowl",
    cuisine: "Indian",
    meal: "Lunch",
    time: 30,
    difficulty: "Medium",
    serves: 2,
    dietary: ["vegetarian", "high-protein"],
    description: "Spiced paneer and peppers served over rice.",
    ingredients: ["paneer", "rice", "bell pepper", "onion", "ginger", "garlic", "turmeric", "coriander"],
    steps: [
      "Cook rice and keep warm.",
      "Saute onion, ginger, and garlic until fragrant.",
      "Add bell pepper and cook until just tender.",
      "Add paneer cubes and spices, then toss gently.",
      "Serve over rice and garnish with fresh herbs."
    ],
    tip: "Use tofu if you need a dairy-free alternative."
  },
  {
    id: "coconut-lentil-curry",
    title: "Coconut Lentil Curry",
    cuisine: "Indian",
    meal: "Dinner",
    time: 38,
    difficulty: "Easy",
    serves: 4,
    dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"],
    description: "Creamy lentil curry with coconut milk and warming spices.",
    ingredients: ["lentils", "coconut milk", "tomato", "onion", "garlic", "ginger", "curry powder", "spinach"],
    steps: [
      "Cook onion, garlic, and ginger in oil until soft.",
      "Add curry powder and toast briefly.",
      "Stir in lentils, tomato, and water; simmer until lentils soften.",
      "Add coconut milk and spinach, then cook for 5 more minutes.",
      "Serve with rice or flatbread."
    ],
    tip: "A squeeze of lime brightens the finish."
  },
  {
    id: "shrimp-garlic-rice-skillet",
    title: "Shrimp Garlic Rice Skillet",
    cuisine: "Asian",
    meal: "Dinner",
    time: 25,
    difficulty: "Easy",
    serves: 2,
    dietary: ["gluten-free", "dairy-free", "high-protein"],
    description: "Fast skillet meal with shrimp, garlic rice, and green vegetables.",
    ingredients: ["shrimp", "rice", "garlic", "peas", "carrot", "soy sauce", "sesame oil", "green onion"],
    steps: [
      "Cook rice and let it cool slightly.",
      "Saute shrimp with garlic until pink and just cooked.",
      "Add peas and carrot, then cook until tender.",
      "Stir in rice, soy sauce, and sesame oil.",
      "Finish with green onion and serve hot."
    ],
    tip: "Use leftover rice for better texture."
  },
  {
    id: "yogurt-berry-granola-cup",
    title: "Yogurt Berry Granola Cup",
    cuisine: "American",
    meal: "Snack",
    time: 10,
    difficulty: "Easy",
    serves: 1,
    dietary: ["vegetarian", "high-protein"],
    description: "Layered yogurt, berries, and granola for a quick high-protein snack.",
    ingredients: ["greek yogurt", "berries", "granola", "honey", "chia seeds", "banana"],
    steps: [
      "Spoon yogurt into a bowl or jar.",
      "Layer berries and sliced banana.",
      "Top with granola and chia seeds.",
      "Drizzle honey on top.",
      "Serve immediately."
    ],
    tip: "Use unsweetened yogurt and fruit for a lighter option."
  },
  {
    id: "avocado-hummus-toast",
    title: "Avocado Hummus Toast",
    cuisine: "Mediterranean",
    meal: "Snack",
    time: 12,
    difficulty: "Easy",
    serves: 1,
    dietary: ["vegetarian", "vegan", "dairy-free"],
    description: "Crunchy toast topped with hummus, avocado, and quick salad garnish.",
    ingredients: ["bread", "hummus", "avocado", "tomato", "cucumber", "lemon", "pepper"],
    steps: [
      "Toast bread until crisp.",
      "Spread hummus generously.",
      "Top with sliced avocado.",
      "Add tomato and cucumber pieces.",
      "Finish with lemon, pepper, and serve."
    ],
    tip: "Add chili flakes for extra bite."
  },
  {
    id: "sheet-pan-salmon-greens",
    title: "Sheet Pan Salmon and Greens",
    cuisine: "American",
    meal: "Dinner",
    time: 30,
    difficulty: "Easy",
    serves: 2,
    dietary: ["gluten-free", "dairy-free", "high-protein"],
    description: "Oven-roasted salmon with broccoli and green beans.",
    ingredients: ["salmon", "broccoli", "green beans", "olive oil", "lemon", "garlic", "pepper", "salt"],
    steps: [
      "Heat oven to 425F.",
      "Toss broccoli and green beans with oil, salt, and pepper.",
      "Place salmon and vegetables on a sheet pan.",
      "Roast until salmon flakes and vegetables are tender.",
      "Finish with lemon juice and serve."
    ],
    tip: "Line the tray with parchment for easier cleanup."
  }
];

const difficultyBonus = {
  Easy: 2,
  Medium: 1,
  Hard: 0
};

const state = {
  ingredients: [],
  favorites: loadFavorites(),
  currentResults: []
};

const refs = {
  form: document.getElementById("recipe-form"),
  ingredientInput: document.getElementById("ingredient-input"),
  addIngredientBtn: document.getElementById("add-ingredient-btn"),
  ingredientTags: document.getElementById("ingredient-tags"),
  suggestionChips: document.querySelectorAll(".suggestion-chip"),
  cuisineSelect: document.getElementById("cuisine-select"),
  mealSelect: document.getElementById("meal-select"),
  timeRange: document.getElementById("time-range"),
  timeValue: document.getElementById("time-value"),
  dietaryInputs: document.querySelectorAll('input[name="dietary"]'),
  surpriseBtn: document.getElementById("surprise-btn"),
  formMessage: document.getElementById("form-message"),
  statusEmpty: document.getElementById("status-empty"),
  statusLoading: document.getElementById("status-loading"),
  statusError: document.getElementById("status-error"),
  errorText: document.getElementById("error-text"),
  resultsGrid: document.getElementById("results-grid"),
  favoritesEmpty: document.getElementById("favorites-empty"),
  favoritesGrid: document.getElementById("favorites-grid"),
  clearFavoritesBtn: document.getElementById("clear-favorites-btn"),
  yearLabel: document.getElementById("year-label")
};

initialize();

function initialize() {
  bindEvents();
  updateTimeLabel();
  renderIngredientTags();
  renderFavorites();
  setResultsState("empty");
  refs.yearLabel.textContent = `Updated ${new Date().getFullYear()}`;
}

function bindEvents() {
  refs.addIngredientBtn.addEventListener("click", () => {
    addIngredient(refs.ingredientInput.value);
  });

  refs.ingredientInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addIngredient(refs.ingredientInput.value);
    }
  });

  refs.ingredientTags.addEventListener("click", (event) => {
    const chip = event.target.closest("button.ingredient-tag");
    if (!chip) {
      return;
    }

    const index = Number(chip.dataset.index);
    if (!Number.isInteger(index)) {
      return;
    }

    const removed = state.ingredients.splice(index, 1);
    renderIngredientTags();
    if (removed.length) {
      setFormMessage(`${toTitleCase(removed[0])} removed.`, "success");
    }
  });

  refs.suggestionChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      addIngredient(chip.dataset.ingredient || "");
    });
  });

  refs.timeRange.addEventListener("input", updateTimeLabel);

  refs.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await generateRecipes();
  });

  refs.surpriseBtn.addEventListener("click", async () => {
    applySurpriseInputs();
    await generateRecipes();
  });

  refs.resultsGrid.addEventListener("click", async (event) => {
    const actionButton = event.target.closest("button[data-action]");
    if (!actionButton) {
      return;
    }

    const recipe = state.currentResults.find((item) => item.id === actionButton.dataset.id);
    if (!recipe) {
      return;
    }

    const action = actionButton.dataset.action;
    if (action === "favorite") {
      toggleFavorite(recipe);
      renderResultCards(state.currentResults);
      renderFavorites();
      return;
    }

    if (action === "copy") {
      await copyRecipe(recipe);
    }
  });

  refs.favoritesGrid.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-fav-action]");
    if (!button) {
      return;
    }

    const recipe = state.favorites[button.dataset.id];
    if (!recipe) {
      return;
    }

    const action = button.dataset.favAction;

    if (action === "remove") {
      delete state.favorites[recipe.id];
      saveFavorites();
      renderFavorites();
      renderResultCards(state.currentResults);
      return;
    }

    if (action === "view") {
      state.currentResults = [recipe];
      renderResultCards(state.currentResults);
      setResultsState("results");
      document.getElementById("recipes").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (action === "copy") {
      await copyRecipe(recipe);
    }
  });

  refs.clearFavoritesBtn.addEventListener("click", () => {
    state.favorites = {};
    saveFavorites();
    renderFavorites();
    if (state.currentResults.length) {
      renderResultCards(state.currentResults);
    }
    setFormMessage("Favorites cleared.", "success");
  });
}

function addIngredient(rawValue) {
  const normalized = normalizeIngredient(rawValue);

  if (!normalized) {
    setFormMessage("Enter a valid ingredient first.", "error");
    return;
  }

  if (state.ingredients.includes(normalized)) {
    setFormMessage(`${toTitleCase(normalized)} is already added.`, "error");
    refs.ingredientInput.value = "";
    return;
  }

  if (state.ingredients.length >= 14) {
    setFormMessage("Ingredient limit reached (14).", "error");
    refs.ingredientInput.value = "";
    return;
  }

  state.ingredients.push(normalized);
  refs.ingredientInput.value = "";
  renderIngredientTags();
  setFormMessage(`${toTitleCase(normalized)} added.`, "success");
}

function renderIngredientTags() {
  refs.ingredientTags.innerHTML = "";

  if (!state.ingredients.length) {
    const empty = document.createElement("span");
    empty.className = "tag-empty";
    empty.textContent = "No ingredients added yet.";
    refs.ingredientTags.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  state.ingredients.forEach((ingredient, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "ingredient-tag";
    chip.dataset.index = String(index);

    const name = document.createElement("span");
    name.textContent = toTitleCase(ingredient);

    const close = document.createElement("span");
    close.setAttribute("aria-hidden", "true");
    close.textContent = "x";

    chip.append(name, close);
    fragment.appendChild(chip);
  });

  refs.ingredientTags.appendChild(fragment);
}

function updateTimeLabel() {
  refs.timeValue.textContent = `${refs.timeRange.value} min`;
}

async function generateRecipes() {
  if (!state.ingredients.length) {
    setFormMessage("Add at least one ingredient before generating.", "error");
    setResultsState("error", "Add ingredients to generate recipe matches.");
    return;
  }

  setFormMessage("Generating recipe matches...", "success");
  setResultsState("loading");

  await sleep(550);

  const preferences = collectPreferences();
  const rankedRecipes = rankRecipes(preferences);

  if (!rankedRecipes.length) {
    state.currentResults = [];
    setResultsState(
      "error",
      "No recipes matched your exact settings. Try adding ingredients or relaxing filters."
    );
    setFormMessage("No matches found. Adjust your filters and try again.", "error");
    return;
  }

  state.currentResults = rankedRecipes.slice(0, 6);
  renderResultCards(state.currentResults);
  setResultsState("results");
  setFormMessage(`${state.currentResults.length} recipes generated.`, "success");
}

function collectPreferences() {
  return {
    cuisine: refs.cuisineSelect.value,
    meal: refs.mealSelect.value,
    maxTime: Number(refs.timeRange.value),
    dietary: Array.from(refs.dietaryInputs)
      .filter((input) => input.checked)
      .map((input) => normalizeIngredient(input.value))
  };
}

function rankRecipes(preferences) {
  const scored = [];

  for (const recipe of recipeLibrary) {
    if (!recipeMatchesDietary(recipe, preferences.dietary)) {
      continue;
    }

    const ingredientHits = countIngredientMatches(recipe.ingredients, state.ingredients);
    let score = ingredientHits * 5;

    if (ingredientHits === 0) {
      score -= 5;
    }

    if (preferences.cuisine !== "Any") {
      score += recipe.cuisine === preferences.cuisine ? 5 : -2;
    }

    if (preferences.meal !== "Any") {
      score += recipe.meal === preferences.meal ? 4 : -1;
    }

    if (recipe.time <= preferences.maxTime) {
      score += 3;
    } else {
      score -= Math.min(5, Math.ceil((recipe.time - preferences.maxTime) / 10));
    }

    score += difficultyBonus[recipe.difficulty] || 0;

    if (score > 0 && ingredientHits > 0) {
      scored.push({ recipe, score, ingredientHits });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    if (b.ingredientHits !== a.ingredientHits) {
      return b.ingredientHits - a.ingredientHits;
    }
    return a.recipe.time - b.recipe.time;
  });

  const ranked = scored.map((item) => item.recipe);

  if (ranked.length) {
    return ranked;
  }

  const customRecipe = buildCustomRecipe(preferences);
  return customRecipe ? [customRecipe] : [];
}

function recipeMatchesDietary(recipe, requiredTags) {
  return requiredTags.every((tag) => recipe.dietary.includes(tag));
}

function countIngredientMatches(recipeIngredients, selectedIngredients) {
  const normalizedRecipeIngredients = recipeIngredients.map((item) => normalizeIngredient(item));
  let matches = 0;

  for (const selected of selectedIngredients) {
    if (
      normalizedRecipeIngredients.some(
        (ingredient) => ingredient.includes(selected) || selected.includes(ingredient)
      )
    ) {
      matches += 1;
    }
  }

  return matches;
}

function buildCustomRecipe(preferences) {
  if (state.ingredients.length < 2) {
    return null;
  }

  const primaryIngredients = state.ingredients.slice(0, 5).map((ingredient) => toTitleCase(ingredient));
  const recipeId =
    "custom-" +
    hashString(
      `${state.ingredients.slice().sort().join("|")}_${preferences.cuisine}_${preferences.meal}_${
        preferences.maxTime
      }_${preferences.dietary.join("|")}`
    );

  return {
    id: recipeId,
    title: `${preferences.cuisine === "Any" ? "Pantry" : preferences.cuisine} ${
      preferences.meal === "Any" ? "Skillet" : preferences.meal
    } Remix`,
    cuisine: preferences.cuisine === "Any" ? "Fusion" : preferences.cuisine,
    meal: preferences.meal === "Any" ? "Dinner" : preferences.meal,
    time: Math.min(preferences.maxTime, 35),
    difficulty: "Easy",
    serves: 2,
    dietary: preferences.dietary.length ? preferences.dietary : ["flexible"],
    description: "A generated fallback recipe based on your pantry ingredients.",
    ingredients: [
      ...primaryIngredients,
      "Olive Oil",
      "Garlic",
      "Salt",
      "Black Pepper"
    ],
    steps: [
      `Prep ${primaryIngredients.join(", ")} into similar-size pieces for even cooking.`,
      "Heat olive oil in a wide pan and cook garlic for 30 seconds.",
      "Add the main ingredients and cook over medium heat, stirring often.",
      "Season with salt, black pepper, and your preferred spice blend.",
      "Finish with a splash of lemon or vinegar and serve warm."
    ],
    tip: "Use herbs or chili flakes at the end to boost flavor.",
    isCustom: true
  };
}

function renderResultCards(recipes) {
  refs.resultsGrid.innerHTML = "";

  if (!recipes.length) {
    return;
  }

  const fragment = document.createDocumentFragment();

  recipes.forEach((recipe, index) => {
    const card = document.createElement("article");
    card.className = "recipe-card reveal-card";
    card.style.setProperty("--delay", `${index * 80}ms`);

    const favoriteActive = Boolean(state.favorites[recipe.id]);
    const dietarySummary = recipe.dietary.map((tag) => toTitleCase(tag)).join(", ");

    card.innerHTML = `
      <div class="recipe-head">
        <div class="recipe-title">
          <h4>${escapeHtml(recipe.title)}</h4>
          <p>${escapeHtml(recipe.description)}</p>
        </div>
        <div class="recipe-meta">
          <span class="meta-badge">${escapeHtml(recipe.cuisine)}</span>
          <span class="meta-badge">${escapeHtml(recipe.meal)}</span>
          <span class="meta-badge">${escapeHtml(`${recipe.time} min`)}</span>
          <span class="meta-badge">${escapeHtml(recipe.difficulty)}</span>
          <span class="meta-badge">${escapeHtml(`${recipe.serves} servings`)}</span>
        </div>
      </div>

      <div class="recipe-body">
        <div class="recipe-block">
          <h5>Ingredients</h5>
          <ul class="recipe-list">
            ${recipe.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>

        <div class="recipe-block">
          <h5>Steps</h5>
          <ol class="step-list">
            ${recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
          <p><strong>Tip:</strong> ${escapeHtml(recipe.tip)}</p>
          <p><strong>Dietary:</strong> ${escapeHtml(dietarySummary)}</p>
        </div>
      </div>

      <div class="recipe-actions">
        <button class="btn btn-ghost btn-small favorite-btn ${
          favoriteActive ? "is-active" : ""
        }" data-action="favorite" data-id="${escapeHtml(recipe.id)}">${
          favoriteActive ? "Saved" : "Save"
        }</button>
        <button class="btn btn-secondary btn-small" data-action="copy" data-id="${escapeHtml(
          recipe.id
        )}">Copy Recipe</button>
      </div>
    `;

    fragment.appendChild(card);
  });

  refs.resultsGrid.appendChild(fragment);
}

function setResultsState(stateName, errorMessage = "") {
  refs.statusEmpty.classList.toggle("hidden", stateName !== "empty");
  refs.statusLoading.classList.toggle("hidden", stateName !== "loading");
  refs.statusError.classList.toggle("hidden", stateName !== "error");
  refs.resultsGrid.classList.toggle("hidden", stateName !== "results");

  if (stateName === "error") {
    refs.errorText.textContent = errorMessage || "Unable to generate recipes right now.";
  }

  if (stateName !== "results") {
    refs.resultsGrid.innerHTML = "";
  }
}

function toggleFavorite(recipe) {
  if (state.favorites[recipe.id]) {
    delete state.favorites[recipe.id];
    setFormMessage(`Removed ${recipe.title} from favorites.`, "success");
  } else {
    state.favorites[recipe.id] = {
      id: recipe.id,
      title: recipe.title,
      cuisine: recipe.cuisine,
      meal: recipe.meal,
      time: recipe.time,
      difficulty: recipe.difficulty,
      serves: recipe.serves,
      dietary: recipe.dietary,
      description: recipe.description,
      ingredients: recipe.ingredients,
      steps: recipe.steps,
      tip: recipe.tip,
      isCustom: Boolean(recipe.isCustom)
    };
    setFormMessage(`Saved ${recipe.title} to favorites.`, "success");
  }

  saveFavorites();
}

function renderFavorites() {
  const favoriteRecipes = Object.values(state.favorites);
  refs.favoritesGrid.innerHTML = "";

  refs.favoritesEmpty.classList.toggle("hidden", favoriteRecipes.length > 0);
  refs.clearFavoritesBtn.disabled = favoriteRecipes.length === 0;

  if (!favoriteRecipes.length) {
    return;
  }

  const fragment = document.createDocumentFragment();

  favoriteRecipes.forEach((recipe) => {
    const card = document.createElement("article");
    card.className = "favorite-card";

    card.innerHTML = `
      <h4>${escapeHtml(recipe.title)}</h4>
      <p>${escapeHtml(recipe.cuisine)} | ${escapeHtml(recipe.meal)} | ${escapeHtml(
      `${recipe.time} min`
    )}</p>
      <p>${escapeHtml(recipe.description)}</p>
      <div class="favorite-actions">
        <button class="btn btn-secondary btn-small" data-fav-action="view" data-id="${escapeHtml(
          recipe.id
        )}">View</button>
        <button class="btn btn-ghost btn-small" data-fav-action="copy" data-id="${escapeHtml(
          recipe.id
        )}">Copy</button>
        <button class="btn btn-ghost btn-small" data-fav-action="remove" data-id="${escapeHtml(
          recipe.id
        )}">Remove</button>
      </div>
    `;

    fragment.appendChild(card);
  });

  refs.favoritesGrid.appendChild(fragment);
}

async function copyRecipe(recipe) {
  const formatted = formatRecipeForCopy(recipe);

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(formatted);
    } else {
      fallbackCopy(formatted);
    }

    setFormMessage(`Copied ${recipe.title} to clipboard.`, "success");
  } catch (error) {
    setFormMessage("Clipboard copy failed. Try copying manually.", "error");
  }
}

function formatRecipeForCopy(recipe) {
  const ingredients = recipe.ingredients.map((item) => `- ${item}`).join("\n");
  const steps = recipe.steps.map((step, index) => `${index + 1}. ${step}`).join("\n");

  return `${recipe.title}\nCuisine: ${recipe.cuisine}\nMeal: ${recipe.meal}\nTime: ${recipe.time} min\nDifficulty: ${recipe.difficulty}\n\nIngredients:\n${ingredients}\n\nSteps:\n${steps}\n\nTip: ${recipe.tip}`;
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "absolute";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

function applySurpriseInputs() {
  const pool = [
    "chicken",
    "rice",
    "tomato",
    "spinach",
    "eggs",
    "tofu",
    "onion",
    "garlic",
    "broccoli",
    "beans",
    "shrimp",
    "avocado",
    "mushroom",
    "lentils",
    "cucumber",
    "quinoa"
  ];

  state.ingredients = shuffle(pool).slice(0, 4).map((item) => normalizeIngredient(item));
  renderIngredientTags();

  const cuisines = ["Any", "Italian", "Mexican", "Indian", "Mediterranean", "Asian", "American"];
  const meals = ["Any", "Breakfast", "Lunch", "Dinner", "Snack"];

  refs.cuisineSelect.value = cuisines[randomIndex(cuisines.length)];
  refs.mealSelect.value = meals[randomIndex(meals.length)];
  refs.timeRange.value = String(20 + randomIndex(11) * 5);
  updateTimeLabel();

  refs.dietaryInputs.forEach((input) => {
    input.checked = false;
  });

  if (Math.random() > 0.6) {
    refs.dietaryInputs[randomIndex(refs.dietaryInputs.length)].checked = true;
  }

  setFormMessage("Surprise inputs loaded.", "success");
}

function setFormMessage(text, type) {
  refs.formMessage.className = "form-message";
  if (type) {
    refs.formMessage.classList.add(type);
  }
  refs.formMessage.textContent = text;
}

function normalizeIngredient(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, " ");
}

function toTitleCase(value) {
  return String(value)
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return parsed;
  } catch (error) {
    return {};
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
  } catch (error) {
    setFormMessage("Unable to persist favorites in this browser mode.", "error");
  }
}

function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16);
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function randomIndex(size) {
  return Math.floor(Math.random() * size);
}

function sleep(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
