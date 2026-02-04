const RecipeApp = (() => {
    'use strict';

    // ============================================
    // PRIVATE: DATA
    // ============================================
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            description: "A traditional Italian pasta dish with eggs, cheese, pancetta, and black pepper.",
            difficulty: "medium",
            time: 25,
            ingredients: ["200g spaghetti", "100g pancetta", "2 large eggs", "50g Pecorino Romano", "Black pepper", "Salt"],
            steps: [
                "Bring a large pot of salted water to boil",
                "Cook spaghetti according to package directions",
                "Meanwhile, cook pancetta in a skillet until crispy",
                "Whisk eggs and cheese in a bowl",
                "Drain pasta, reserving 1 cup pasta water",
                "Mix hot pasta with pancetta",
                "Remove from heat and quickly stir in egg mixture",
                "Add pasta water as needed for creaminess",
                "Season with black pepper and serve immediately"
            ]
        },
        {
            id: 2,
            title: "Quick Chicken Stir-Fry",
            description: "A fast and healthy stir-fry with tender chicken and crisp vegetables.",
            difficulty: "easy",
            time: 20,
            ingredients: ["400g chicken breast", "2 bell peppers", "1 broccoli head", "3 garlic cloves", "Soy sauce", "Sesame oil", "Rice"],
            steps: [
                "Slice chicken into thin strips",
                "Chop vegetables into bite-sized pieces",
                "Heat oil in a wok or large skillet",
                "Cook chicken until browned",
                "Add garlic and cook for 1 minute",
                "Add vegetables and stir-fry for 5-7 minutes",
                "Add soy sauce and sesame oil",
                "Serve over steamed rice"
            ]
        },
        {
            id: 3,
            title: "Homemade Pizza Margherita",
            description: "Classic Neapolitan pizza with fresh mozzarella, tomatoes, and basil.",
            difficulty: "medium",
            time: 45,
            ingredients: ["Pizza dough", "200g fresh mozzarella", "4 tomatoes", "Fresh basil", "Olive oil", "Salt", "Oregano"],
            steps: [
                "Preheat oven to 250°C (500°F)",
                "Roll out pizza dough on floured surface",
                "Spread thin layer of olive oil",
                "Add sliced tomatoes and torn mozzarella",
                "Season with salt and oregano",
                "Bake for 10-12 minutes until crust is golden",
                "Top with fresh basil leaves",
                "Drizzle with olive oil before serving"
            ]
        },
        {
            id: 4,
            title: "Vegetable Curry",
            description: "A rich and flavorful vegetarian curry with mixed vegetables and spices.",
            difficulty: "medium",
            time: 35,
            ingredients: ["2 potatoes", "1 cauliflower", "2 carrots", "1 onion", "2 garlic cloves", "Ginger", "Curry powder", "Coconut milk", "Rice"],
            steps: [
                "Chop all vegetables into chunks",
                "Heat oil in a large pot",
                "Cook onion, garlic, and ginger until softened",
                "Add curry powder and cook for 1 minute",
                "Add vegetables and coconut milk",
                "Simmer for 20-25 minutes until vegetables are tender",
                "Season to taste",
                "Serve with basmati rice"
            ]
        },
        {
            id: 5,
            title: "Beef Tacos",
            description: "Authentic Mexican tacos with seasoned ground beef and fresh toppings.",
            difficulty: "easy",
            time: 25,
            ingredients: ["500g ground beef", "1 onion", "2 garlic cloves", "Taco seasoning", "8 tortillas", "Lettuce", "Tomatoes", "Cheddar cheese", "Sour cream"],
            steps: [
                "Cook ground beef in a skillet over medium heat",
                "Add chopped onion and garlic",
                "Stir in taco seasoning and cook until beef is browned",
                "Warm tortillas in microwave or skillet",
                "Fill tortillas with beef mixture",
                "Top with lettuce, tomatoes, cheese, and sour cream",
                "Serve immediately"
            ]
        },
        {
            id: 6,
            title: "Chocolate Chip Cookies",
            description: "Classic homemade cookies that are crispy on the outside and chewy inside.",
            difficulty: "easy",
            time: 30,
            ingredients: ["225g butter", "200g brown sugar", "100g white sugar", "2 eggs", "300g flour", "1 tsp baking soda", "300g chocolate chips", "Vanilla extract"],
            steps: [
                "Preheat oven to 180°C (350°F)",
                "Cream butter and sugars together",
                "Beat in eggs and vanilla",
                "Mix flour and baking soda",
                "Gradually add dry ingredients to wet",
                "Stir in chocolate chips",
                "Drop spoonfuls onto baking sheet",
                "Bake for 10-12 minutes until golden",
                "Cool on wire rack"
            ]
        },
        {
            id: 7,
            title: "Grilled Salmon",
            description: "Perfectly grilled salmon fillets with lemon and herbs.",
            difficulty: "easy",
            time: 15,
            ingredients: ["4 salmon fillets", "Lemon", "Fresh dill", "Olive oil", "Salt", "Black pepper", "Garlic powder"],
            steps: [
                "Preheat grill to medium-high heat",
                "Season salmon with salt, pepper, and garlic powder",
                "Brush with olive oil",
                "Place skin-side down on grill",
                "Cook for 4-5 minutes per side",
                "Squeeze lemon juice over fillets",
                "Sprinkle with chopped dill",
                "Serve immediately"
            ]
        },
        {
            id: 8,
            title: "Mushroom Risotto",
            description: "Creamy Italian rice dish with mushrooms and Parmesan cheese.",
            difficulty: "hard",
            time: 40,
            ingredients: ["300g Arborio rice", "200g mushrooms", "1 onion", "2 garlic cloves", "100ml white wine", "1L vegetable stock", "50g Parmesan", "Butter", "Fresh parsley"],
            steps: [
                "Heat stock in a saucepan and keep warm",
                "Sauté onion and garlic in butter",
                "Add mushrooms and cook until softened",
                "Add rice and cook for 2 minutes",
                "Pour in white wine and stir until absorbed",
                "Gradually add warm stock, one ladle at a time",
                "Stir constantly until rice is creamy",
                "Stir in Parmesan and butter",
                "Garnish with parsley and serve"
            ]
        }
    ];

    // ============================================
    // PRIVATE: STATE
    // ============================================
    let currentFilter = 'all';
    let currentSort = 'none';
    let searchQuery = '';
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
    let debounceTimer;

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const searchInput = document.querySelector('#search-input');
    const clearSearchBtn = document.querySelector('#clear-search');
    const recipeCountDisplay = document.querySelector('#recipe-count');

    // ============================================
    // PRIVATE: PURE FILTER FUNCTIONS
    // ============================================
    const filterByDifficulty = (recipes, difficulty) => {
        return recipes.filter(recipe => recipe.difficulty === difficulty);
    };

    const filterByTime = (recipes, maxTime) => {
        return recipes.filter(recipe => recipe.time <= maxTime);
    };

    const filterBySearch = (recipes, query) => {
        if (!query || query.trim() === '') {
            return recipes;
        }

        const lowerQuery = query.toLowerCase().trim();

        return recipes.filter(recipe => {
            const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);
            const ingredientMatch = recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(lowerQuery)
            );
            const descriptionMatch = recipe.description.toLowerCase().includes(lowerQuery);

            return titleMatch || ingredientMatch || descriptionMatch;
        });
    };

    const filterFavorites = (recipes) => {
        return recipes.filter(recipe => favorites.includes(recipe.id));
    };

    // ============================================
    // PRIVATE: PURE SORT FUNCTIONS
    // ============================================
    const sortByTime = (recipes) => {
        return [...recipes].sort((a, b) => a.time - b.time);
    };

    const sortByDifficulty = (recipes) => {
        const difficultyOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
        return [...recipes].sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
    };

    // ============================================
    // PRIVATE: RENDER FUNCTIONS
    // ============================================
    const renderSteps = (steps, level = 0) => {
        const listType = level === 0 ? 'ol' : 'ul';
        return `<${listType} class="${level > 0 ? 'nested' : ''}">${steps.map(step => {
            if (typeof step === 'string') {
                return `<li>${step}</li>`;
            } else {
                return `<li>${step.text}${renderSteps(step.substeps, level + 1)}</li>`;
            }
        }).join('')}</${listType}>`;
    };

    const createRecipeCard = (recipe) => {
        const isFavorited = favorites.includes(recipe.id);
        const heartIcon = isFavorited ? '❤️' : '🤍';

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                        data-recipe-id="${recipe.id}">
                    ${heartIcon}
                </button>
                <h3>${recipe.title}</h3>
                <div class="content">
                    <p><strong>Description:</strong> ${recipe.description}</p>
                    <p><strong>Difficulty:</strong> ${recipe.difficulty} | <strong>Time:</strong> ${recipe.time} minutes</p>
                    
                    <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>
                    <ul class="hidden" data-content="ingredients">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                    
                    <button class="toggle-btn" data-toggle="steps">Show Steps</button>
                    <div class="hidden" data-content="steps">
                        ${renderSteps(recipe.steps)}
                    </div>
                </div>
            </div>
        `;
    };

    const renderRecipes = (recipes) => {
        recipeContainer.innerHTML = recipes.map(createRecipeCard).join('');
    };

    // ============================================
    // PRIVATE: UI HELPER FUNCTIONS
    // ============================================
    const updateActiveButtons = () => {
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === currentFilter);
        });
        sortButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.sort === currentSort);
        });
    };

    const updateRecipeCounter = (showing, total) => {
        if (recipeCountDisplay) {
            recipeCountDisplay.textContent = `Showing ${showing} of ${total} recipes`;
        }
    };

    const updateDisplay = () => {
        let recipesToDisplay = recipes;

        recipesToDisplay = filterBySearch(recipesToDisplay, searchQuery);
        recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
        recipesToDisplay = applySort(recipesToDisplay, currentSort);

        updateRecipeCounter(recipesToDisplay.length, recipes.length);
        renderRecipes(recipesToDisplay);
        updateActiveButtons();
    };

    // ============================================
    // PRIVATE: FILTER AND SORT APPLICATION
    // ============================================
    const applyFilter = (recipes, filterType) => {
        switch (filterType) {
            case 'easy':
                return filterByDifficulty(recipes, 'easy');
            case 'medium':
                return filterByDifficulty(recipes, 'medium');
            case 'hard':
                return filterByDifficulty(recipes, 'hard');
            case 'quick':
                return filterByTime(recipes, 30);
            case 'favorites':
                return filterFavorites(recipes);
            case 'all':
            default:
                return recipes;
        }
    };

    const applySort = (recipes, sortType) => {
        switch (sortType) {
            case 'time':
                return sortByTime(recipes);
            case 'difficulty':
                return sortByDifficulty(recipes);
            case 'none':
            default:
                return recipes;
        }
    };

    // ============================================
    // PRIVATE: FAVORITES MANAGEMENT
    // ============================================
    const saveFavorites = () => {
        localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    };

    const toggleFavorite = (recipeId) => {
        const id = parseInt(recipeId);

        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites();
        updateDisplay();
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================
    const handleFilterClick = (event) => {
        currentFilter = event.target.dataset.filter;
        updateDisplay();
    };

    const handleSortClick = (event) => {
        currentSort = event.target.dataset.sort;
        updateDisplay();
    };

    const handleToggleClick = (event) => {
        if (!event.target.classList.contains('toggle-btn')) {
            return;
        }

        const button = event.target;
        const contentType = button.dataset.toggle;
        const content = button.nextElementSibling;

        content.classList.toggle('hidden');
        button.textContent = content.classList.contains('hidden')
            ? `Show ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`
            : `Hide ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`;
    };

    const handleSearchInput = (event) => {
        const query = event.target.value;

        if (clearSearchBtn) {
            clearSearchBtn.style.display = query ? 'block' : 'none';
        }

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            searchQuery = query;
            updateDisplay();
        }, 300);
    };

    const handleClearSearch = () => {
        if (searchInput) {
            searchInput.value = '';
        }
        searchQuery = '';
        if (clearSearchBtn) {
            clearSearchBtn.style.display = 'none';
        }
        updateDisplay();
    };

    const handleFavoriteClick = (event) => {
        if (!event.target.classList.contains('favorite-btn')) {
            return;
        }

        const recipeId = event.target.dataset.recipeId;
        toggleFavorite(recipeId);
    };

    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================
    const setupEventListeners = () => {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });

        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });

        recipeContainer.addEventListener('click', handleToggleClick);

        if (searchInput) {
            searchInput.addEventListener('input', handleSearchInput);
        }

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', handleClearSearch);
        }

        recipeContainer.addEventListener('click', handleFavoriteClick);

        console.log('Event listeners attached!');
    };

    const init = () => {
        console.log('🍳 RecipeJS initializing...');
        setupEventListeners();
        updateDisplay();
        console.log('✅ RecipeJS ready!');
        console.log(`📊 ${recipes.length} recipes loaded`);
        console.log(`❤️  ${favorites.length} favorites saved`);
    };

    // ============================================
    // PUBLIC API
    // ============================================
    return {
        init,
        updateDisplay
    };

})();

RecipeApp.init();
