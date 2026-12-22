// ==================== RECIPE DATABASE ====================
    const RECIPES = [
      { id: 1, name: "Gujarati Dhokla", category: "Indian Food", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop", description: "Soft and spongy steamed chickpea flour cake, a popular Gujarati snack.", ingredients: ["1 cup besan (chickpea flour)", "1/2 cup yogurt", "1 tsp ginger paste", "1 tsp green chili paste", "1/2 tsp turmeric", "1 tsp eno fruit salt", "Salt to taste", "Mustard seeds for tempering", "Curry leaves", "Coriander for garnish"], prepTime: "15 mins", cookTime: "20 mins", totalTime: "35 mins", difficulty: "Easy", servings: 4, steps: ["Mix besan, yogurt, ginger, chili, turmeric, and salt with water to make a smooth batter.", "Add eno fruit salt and mix gently.", "Pour into a greased steaming plate and steam for 15-20 minutes.", "Cool, cut into squares, and temper with mustard seeds and curry leaves.", "Garnish with coriander and serve."], youtube: "https://www.youtube.com/results?search_query=dhokla+recipe" },
      { id: 2, name: "Poha", category: "Breakfast", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop", description: "Flattened rice dish with onions, peanuts, and aromatic spices.", ingredients: ["2 cups thick poha", "1 onion chopped", "1/2 cup peanuts", "1 tsp mustard seeds", "1/2 tsp turmeric", "Curry leaves", "Salt to taste", "Lemon juice", "Coriander"], prepTime: "10 mins", cookTime: "15 mins", totalTime: "25 mins", difficulty: "Easy", servings: 2, steps: ["Rinse poha and drain well.", "Heat oil, add mustard seeds, peanuts, curry leaves, and onion. Sauté until golden.", "Add turmeric, salt, and poha. Mix gently.", "Cover and cook for 2-3 minutes.", "Garnish with coriander and lemon juice."], youtube: "https://www.youtube.com/results?search_query=poha+recipe" },
      { id: 3, name: "Masala Dosa", category: "Breakfast", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop", description: "Crispy dosa filled with spiced potato masala.", ingredients: ["2 cups dosa batter", "3 potatoes boiled", "1 onion chopped", "1 tsp mustard seeds", "1 tsp urad dal", "Curry leaves", "2 green chilies", "Turmeric", "Salt", "Oil"], prepTime: "20 mins", cookTime: "25 mins", totalTime: "45 mins", difficulty: "Medium", servings: 4, steps: ["Prepare potato masala by sautéing mustard seeds, urad dal, curry leaves, onions, and green chilies. Add turmeric, salt, and mashed potatoes.", "Heat dosa tawa, pour a ladle of batter, and spread in circular motion.", "Drizzle oil and cook until crispy.", "Place potato filling in the center and fold.", "Serve hot with chutney."], youtube: "https://www.youtube.com/results?search_query=masala+dosa+recipe" },
      { id: 4, name: "Pav Bhaji", category: "Street Food", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&auto=format&fit=crop", description: "Mumbai-style spicy mashed vegetable curry served with buttered pav.", ingredients: ["3 potatoes boiled", "1 cup mixed vegetables", "2 onions chopped", "2 tomatoes chopped", "1 capsicum chopped", "2 tbsp pav bhaji masala", "Butter", "Pav buns", "Salt", "Coriander"], prepTime: "15 mins", cookTime: "25 mins", totalTime: "40 mins", difficulty: "Medium", servings: 4, steps: ["Boil and mash potatoes and vegetables.", "Sauté onions, tomatoes, capsicum in butter.", "Add pav bhaji masala, salt, and mashed vegetables. Cook for 5-7 minutes.", "Toast pav with butter.", "Serve bhaji with pav, onion, and lemon."], youtube: "https://www.youtube.com/results?search_query=pav+bhaji+recipe" },
      { id: 5, name: "Paneer Butter Masala", category: "Indian Food", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop", description: "Creamy tomato-based curry with soft paneer cubes.", ingredients: ["250g paneer cubed", "3 tomatoes pureed", "1 onion chopped", "2 tbsp butter", "1/2 cup cream", "1 tsp kasuri methi", "1 tsp red chili powder", "Salt", "Garam masala"], prepTime: "15 mins", cookTime: "20 mins", totalTime: "35 mins", difficulty: "Medium", servings: 4, steps: ["Sauté onions in butter until golden. Add tomato puree and spices.", "Cook until oil separates. Add cream and kasuri methi.", "Add paneer cubes and simmer for 5 minutes.", "Serve with naan or rice."], youtube: "https://www.youtube.com/results?search_query=paneer+butter+masala" },
      { id: 6, name: "Veg Biryani", category: "Indian Food", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop", description: "Fragrant rice layered with spiced vegetables and herbs.", ingredients: ["2 cups basmati rice", "1 cup mixed vegetables", "1 onion sliced", "1/2 cup yogurt", "Biryani masala", "Saffron", "Mint leaves", "Ghee", "Salt"], prepTime: "20 mins", cookTime: "30 mins", totalTime: "50 mins", difficulty: "Medium", servings: 4, steps: ["Parboil rice with whole spices.", "Sauté onions, add vegetables and yogurt with biryani masala.", "Layer rice and vegetables in a pot. Add saffron milk and mint.", "Dum cook on low heat for 20 minutes.", "Serve with raita."], youtube: "https://www.youtube.com/results?search_query=veg+biryani+recipe" },
      { id: 7, name: "Pizza", category: "Italian Food", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop", description: "Classic pizza with tomato sauce, cheese, and toppings.", ingredients: ["1 pizza base", "1/2 cup pizza sauce", "1 cup mozzarella cheese", "Bell peppers", "Onions", "Olives", "Oregano", "Chili flakes"], prepTime: "10 mins", cookTime: "15 mins", totalTime: "25 mins", difficulty: "Easy", servings: 2, steps: ["Spread pizza sauce on base.", "Add cheese and toppings.", "Bake at 200°C for 12-15 minutes.", "Sprinkle oregano and chili flakes. Serve hot."], youtube: "https://www.youtube.com/results?search_query=pizza+recipe" },
      { id: 8, name: "Burger", category: "Fast Food", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop", description: "Juicy veggie burger with fresh lettuce and sauce.", ingredients: ["2 burger buns", "2 veggie patties", "Lettuce", "Tomato slices", "Onion rings", "Cheese slice", "Mayonnaise", "Ketchup"], prepTime: "10 mins", cookTime: "10 mins", totalTime: "20 mins", difficulty: "Easy", servings: 2, steps: ["Toast burger buns with butter.", "Cook patties according to package instructions.", "Layer lettuce, patty, cheese, tomato, onion, and sauces.", "Close bun and serve."], youtube: "https://www.youtube.com/results?search_query=burger+recipe" },
      { id: 9, name: "White Sauce Pasta", category: "Italian Food", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&auto=format&fit=crop", description: "Creamy white sauce pasta with vegetables and herbs.", ingredients: ["2 cups pasta", "2 tbsp butter", "2 tbsp flour", "1 cup milk", "Cheese", "Garlic", "Bell peppers", "Broccoli", "Salt", "Pepper"], prepTime: "10 mins", cookTime: "20 mins", totalTime: "30 mins", difficulty: "Easy", servings: 2, steps: ["Boil pasta and set aside.", "Make white sauce: melt butter, add flour, cook 1 min. Add milk gradually, whisk until thick.", "Add cheese, salt, pepper, and sautéed vegetables.", "Toss with pasta and serve."], youtube: "https://www.youtube.com/results?search_query=white+sauce+pasta" },
      { id: 10, name: "Maggie", category: "Snacks", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&auto=format&fit=crop", description: "Quick and comforting instant noodles with vegetables.", ingredients: ["1 packet Maggie noodles", "1 cup water", "1 onion chopped", "1 tomato chopped", "1/2 tsp turmeric", "Salt", "Coriander"], prepTime: "2 mins", cookTime: "8 mins", totalTime: "10 mins", difficulty: "Easy", servings: 1, steps: ["Boil water with chopped onion and tomato.", "Add Maggie masala and noodles.", "Cook for 3-4 minutes until noodles are soft.", "Garnish with coriander and serve."], youtube: "https://www.youtube.com/results?search_query=maggie+recipe" },
      { id: 11, name: "Sandwich", category: "Snacks", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop", description: "Fresh vegetable sandwich with chutney and cheese.", ingredients: ["4 bread slices", "1/2 cucumber sliced", "1 tomato sliced", "1 onion sliced", "Cheese slices", "Green chutney", "Butter", "Salt", "Pepper"], prepTime: "8 mins", cookTime: "5 mins", totalTime: "13 mins", difficulty: "Easy", servings: 2, steps: ["Apply butter and green chutney on bread slices.", "Layer vegetables, cheese, salt, and pepper.", "Grill or toast until crispy.", "Cut into triangles and serve."], youtube: "https://www.youtube.com/results?search_query=sandwich+recipe" },
      { id: 12, name: "French Fries", category: "Fast Food", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop", description: "Crispy golden potato fries with seasoning.", ingredients: ["4 potatoes cut into fries", "Oil for frying", "Salt", "Paprika", "Black pepper"], prepTime: "10 mins", cookTime: "15 mins", totalTime: "25 mins", difficulty: "Easy", servings: 2, steps: ["Soak cut potatoes in cold water for 30 minutes.", "Dry them completely.", "Deep fry until golden and crispy.", "Season with salt, paprika, and pepper. Serve hot."], youtube: "https://www.youtube.com/results?search_query=french+fries+recipe" },
      { id: 13, name: "Chocolate Cake", category: "Desserts", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop", description: "Rich and moist chocolate cake perfect for any occasion.", ingredients: ["1.5 cups flour", "1 cup sugar", "1/2 cup cocoa powder", "1 tsp baking soda", "1/2 tsp salt", "1 cup water", "1/3 cup oil", "1 tsp vanilla", "1 tbsp vinegar"], prepTime: "15 mins", cookTime: "30 mins", totalTime: "45 mins", difficulty: "Medium", servings: 8, steps: ["Preheat oven to 180°C. Grease a cake tin.", "Mix dry ingredients. Add wet ingredients and mix until smooth.", "Pour into tin and bake for 30 minutes.", "Cool completely before frosting."], youtube: "https://www.youtube.com/results?search_query=chocolate+cake+recipe" },
      { id: 14, name: "Ice Cream", category: "Desserts", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop", description: "Homemade creamy vanilla ice cream without eggs.", ingredients: ["2 cups heavy cream", "1 cup milk", "3/4 cup sugar", "1 tbsp vanilla extract", "Pinch of salt"], prepTime: "10 mins", cookTime: "15 mins", totalTime: "25 mins + freezing", difficulty: "Easy", servings: 6, steps: ["Whisk cream, milk, sugar, vanilla, and salt until sugar dissolves.", "Pour into a container and freeze for 4-6 hours, stirring every hour.", "Scoop and serve with toppings."], youtube: "https://www.youtube.com/results?search_query=vanilla+ice+cream+recipe" },
      { id: 15, name: "Tea", category: "Tea & Coffee", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop", description: "Classic Indian masala chai with milk and spices.", ingredients: ["1 cup water", "1 cup milk", "2 tsp tea leaves", "1/2 inch ginger grated", "2 cardamom pods", "1/2 tsp sugar"], prepTime: "2 mins", cookTime: "5 mins", totalTime: "7 mins", difficulty: "Easy", servings: 2, steps: ["Boil water with ginger and cardamom.", "Add tea leaves and boil for 1 minute.", "Add milk and sugar, boil for 2-3 minutes.", "Strain and serve hot."], youtube: "https://www.youtube.com/results?search_query=masala+chai+recipe" },
      { id: 16, name: "Cold Coffee", category: "Tea & Coffee", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop", description: "Chilled coffee blended with milk and ice cream.", ingredients: ["1 cup cold milk", "1 tbsp instant coffee", "2 tbsp sugar", "1 scoop vanilla ice cream", "Ice cubes"], prepTime: "5 mins", cookTime: "0 mins", totalTime: "5 mins", difficulty: "Easy", servings: 1, steps: ["Blend milk, coffee, sugar, and ice cream until frothy.", "Add ice cubes and blend again.", "Pour into a glass and serve chilled."], youtube: "https://www.youtube.com/results?search_query=cold+coffee+recipe" },
      { id: 17, name: "Veg Manchurian", category: "Indian Food", image: "https://images.unsplash.com/photo-1626500155537-8f4a3a9e9e3a?w=600&auto=format&fit=crop", description: "Indo-Chinese vegetable balls in a tangy sauce.", ingredients: ["1 cup grated cabbage", "1/2 cup grated carrot", "2 tbsp flour", "1 tsp ginger-garlic paste", "1 onion chopped", "2 tbsp tomato ketchup", "1 tsp soy sauce", "Salt", "Oil"], prepTime: "15 mins", cookTime: "20 mins", totalTime: "35 mins", difficulty: "Medium", servings: 4, steps: ["Mix vegetables, flour, and spices. Shape into small balls and deep fry.", "Sauté onions, add sauces and water to make gravy.", "Add fried balls and toss.", "Garnish with spring onions."], youtube: "https://www.youtube.com/results?search_query=veg+manchurian+recipe" },
      { id: 18, name: "Samosa", category: "Street Food", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop", description: "Crispy pastry filled with spiced potatoes and peas.", ingredients: ["2 cups flour", "1/4 cup oil", "Water for dough", "3 potatoes boiled", "1/2 cup peas", "1 tsp cumin", "1 tsp garam masala", "Salt", "Oil for frying"], prepTime: "20 mins", cookTime: "25 mins", totalTime: "45 mins", difficulty: "Medium", servings: 6, steps: ["Knead flour, oil, and water into a stiff dough.", "Prepare filling by sautéing cumin, potatoes, peas, and spices.", "Shape dough into cones, fill, and seal.", "Deep fry until golden brown. Serve with chutney."], youtube: "https://www.youtube.com/results?search_query=samosa+recipe" },
      { id: 19, name: "Idli", category: "Breakfast", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop", description: "Soft and fluffy steamed rice cakes, a South Indian staple.", ingredients: ["2 cups idli batter", "Oil for greasing", "Water for steaming"], prepTime: "5 mins", cookTime: "15 mins", totalTime: "20 mins", difficulty: "Easy", servings: 4, steps: ["Grease idli plates with oil.", "Pour batter into moulds.", "Steam for 12-15 minutes.", "Serve hot with sambar and chutney."], youtube: "https://www.youtube.com/results?search_query=idli+recipe" },
      { id: 20, name: "Fried Rice", category: "Indian Food", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop", description: "Quick stir-fried rice with vegetables and soy sauce.", ingredients: ["2 cups cooked rice", "1 cup mixed vegetables", "2 tbsp soy sauce", "1 tsp vinegar", "2 cloves garlic", "Spring onions", "Salt", "Oil"], prepTime: "10 mins", cookTime: "15 mins", totalTime: "25 mins", difficulty: "Easy", servings: 3, steps: ["Heat oil, sauté garlic and vegetables.", "Add cooked rice, soy sauce, vinegar, and salt.", "Stir fry on high heat for 3-4 minutes.", "Garnish with spring onions."], youtube: "https://www.youtube.com/results?search_query=fried+rice+recipe" }
    ];

    // ==================== FAVOURITES (localStorage) ====================
    let favourites = JSON.parse(localStorage.getItem('tastyFavourites')) || [];

    function saveFavourites() {
      localStorage.setItem('tastyFavourites', JSON.stringify(favourites));
      updateFavCount();
    }

    function updateFavCount() {
      const badge = document.getElementById('favCount');
      if (badge) badge.textContent = favourites.length;
    }

    function toggleFavourite(recipeId) {
      const index = favourites.indexOf(recipeId);
      if (index === -1) favourites.push(recipeId);
      else favourites.splice(index, 1);
      saveFavourites();
      if (currentPage === 'recipe' || currentPage === 'favourites') renderApp();
    }

    // ==================== STATE ====================
    let currentPage = 'home'; // home, category, recipe, favourites
    let currentCategory = null;
    let currentRecipeId = null;
    let searchQuery = '';
    let showCount = 6;

    // ==================== HELPERS ====================
    function getRecipeById(id) {
      return RECIPES.find(r => r.id === id);
    }

    function getCategories() {
      return [...new Set(RECIPES.map(r => r.category))];
    }

    // ==================== RENDER FUNCTIONS ====================
    function renderApp() {
      const app = document.getElementById('app');
      updateFavCount();

      if (currentPage === 'home') renderHome(app);
      else if (currentPage === 'category') renderCategoryPage(app);
      else if (currentPage === 'recipe') renderRecipeDetail(app);
      else if (currentPage === 'favourites') renderFavourites(app);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ---------- HOME PAGE ----------
    function renderHome(app) {
      const featuredCategories = [
        { name: 'Breakfast', desc: 'Start your day with energy', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&auto=format&fit=crop' },
        { name: 'Lunch', desc: 'Hearty meals for midday', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop' },
        { name: 'Dinner', desc: 'Delicious evening feasts', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop' }
      ];

      app.innerHTML = `
        <section class="hero-categories">
          ${featuredCategories.map(cat => `
            <div class="hero-card">
              <img src="${cat.img}" alt="${cat.name}">
              <h3>${cat.name}</h3>
              <p>${cat.desc}</p>
              <button class="btn btn-outline" data-category="${cat.name}"><i class="fas fa-arrow-right"></i> Explore ${cat.name}</button>
            </div>
          `).join('')}
        </section>
        <div style="text-align:center; margin: 2rem 0;">
          <button class="btn btn-primary" id="viewAllCategories"><i class="fas fa-grid"></i> Browse All Categories</button>
        </div>
      `;

      document.querySelectorAll('.hero-card .btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          currentCategory = e.currentTarget.dataset.category;
          currentPage = 'category';
          renderApp();
        });
      });

      document.getElementById('viewAllCategories').addEventListener('click', () => {
        currentPage = 'category';
        currentCategory = null;
        renderApp();
      });
    }

    // ---------- CATEGORY PAGE ----------
    function renderCategoryPage(app) {
      const categories = getCategories();
      let filtered = currentCategory ? RECIPES.filter(r => r.category === currentCategory) : RECIPES;

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(r => r.name.toLowerCase().includes(q) || r.ingredients.some(i => i.toLowerCase().includes(q)));
      }

      const displayed = filtered.slice(0, showCount);

      app.innerHTML = `
        <h2 class="section-title">Explore Categories</h2>
        <div class="category-filters">
          <button class="filter-tag ${!currentCategory ? 'active' : ''}" data-cat="all">All</button>
          ${categories.map(cat => `
            <button class="filter-tag ${currentCategory === cat ? 'active' : ''}" data-cat="${cat}">${cat}</button>
          `).join('')}
        </div>

        <div class="search-section">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" id="searchInput" placeholder="Search recipes or ingredients..." value="${searchQuery}">
            <button id="searchBtn">Search</button>
          </div>
          <button class="btn btn-outline" id="randomBtnCat"><i class="fas fa-random"></i> Random Recipe</button>
        </div>

        <div class="card-grid" id="recipeGrid">
          ${displayed.length ? displayed.map(recipe => `
            <div class="card" data-id="${recipe.id}">
              <img src="${recipe.image}" alt="${recipe.name}">
              <div class="card-content">
                <div class="card-title">${recipe.name}</div>
                <div class="card-desc">${recipe.description.substring(0, 60)}...</div>
                <div class="card-meta">
                  <span><i class="fas fa-clock"></i> ${recipe.cookTime}</span>
                  <span><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                </div>
              </div>
            </div>
          `).join('') : `
            <div class="empty-state">
              <i class="fas fa-search"></i>
              <h3>No recipes found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          `}
        </div>

        ${filtered.length > showCount ? `
          <div class="show-more">
            <button class="btn btn-outline" id="showMoreBtn">Show more recipes</button>
          </div>
        ` : ''}
      `;

      // Filter tags
      document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.addEventListener('click', (e) => {
          const cat = e.currentTarget.dataset.cat;
          currentCategory = cat === 'all' ? null : cat;
          showCount = 6;
          renderApp();
        });
      });

      // Search
      document.getElementById('searchBtn').addEventListener('click', () => {
        searchQuery = document.getElementById('searchInput').value.trim();
        showCount = 6;
        renderApp();
      });

      document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          searchQuery = e.target.value.trim();
          showCount = 6;
          renderApp();
        }
      });

      // Random
      document.getElementById('randomBtnCat')?.addEventListener('click', () => {
        const random = RECIPES[Math.floor(Math.random() * RECIPES.length)];
        currentPage = 'recipe';
        currentRecipeId = random.id;
        renderApp();
      });

      // Card clicks
      document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
          const id = Number(card.dataset.id);
          currentPage = 'recipe';
          currentRecipeId = id;
          renderApp();
        });
      });

      // Show more
      document.getElementById('showMoreBtn')?.addEventListener('click', () => {
        showCount += 6;
        renderApp();
      });
    }

    // ---------- RECIPE DETAIL ----------
    function renderRecipeDetail(app) {
      const recipe = getRecipeById(currentRecipeId);
      if (!recipe) {
        app.innerHTML = `<div class="empty-state"><h3>Recipe not found</h3></div>`;
        return;
      }

      const isFav = favourites.includes(recipe.id);

      app.innerHTML = `
        <div class="recipe-detail">
          <div class="recipe-media">
            <img src="${recipe.image}" alt="${recipe.name}">
            <div class="video-placeholder">
              <i class="fas fa-play-circle" style="font-size:2rem; color:#d45a2e;"></i>
              <p style="margin-top:0.5rem;">Watch video recipe</p>
              <a href="${recipe.youtube}" target="_blank" class="btn btn-outline" style="margin-top:0.8rem;"><i class="fab fa-youtube"></i> YouTube Video</a>
            </div>
          </div>
          <div class="recipe-info">
            <h1>${recipe.name}</h1>
            <p class="recipe-desc">${recipe.description}</p>

            <div class="meta-grid">
              <div class="meta-item"><i class="fas fa-clock"></i><div class="meta-label">Prep</div><div class="meta-value">${recipe.prepTime}</div></div>
              <div class="meta-item"><i class="fas fa-fire"></i><div class="meta-label">Cook</div><div class="meta-value">${recipe.cookTime}</div></div>
              <div class="meta-item"><i class="fas fa-hourglass-half"></i><div class="meta-label">Total</div><div class="meta-value">${recipe.totalTime}</div></div>
              <div class="meta-item"><i class="fas fa-signal"></i><div class="meta-label">Difficulty</div><div class="meta-value">${recipe.difficulty}</div></div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
              <span><i class="fas fa-users"></i> Servings: ${recipe.servings}</span>
              <button class="btn-fav ${isFav ? 'active' : ''}" id="favBtn"><i class="fas fa-heart"></i> ${isFav ? 'Favourited' : 'Add to favourites'}</button>
            </div>

            <h3 style="margin: 1.2rem 0 0.8rem;">Ingredients</h3>
            <ul class="ingredients-list">
              ${recipe.ingredients.map((ing, idx) => `
                <li>
                  <input type="checkbox" id="ing-${idx}">
                  <label for="ing-${idx}">${ing}</label>
                </li>
              `).join('')}
            </ul>

            <h3 style="margin: 1.2rem 0 0.8rem;">Instructions</h3>
            <ol class="steps-list">
              ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>

            <button class="btn btn-primary" style="margin-top:1.5rem;" id="backToCategoryBtn"><i class="fas fa-arrow-left"></i> Back to recipes</button>
          </div>
        </div>
      `;

      document.getElementById('favBtn').addEventListener('click', () => {
        toggleFavourite(recipe.id);
      });

      document.getElementById('backToCategoryBtn').addEventListener('click', () => {
        currentPage = 'category';
        renderApp();
      });
    }

    // ---------- FAVOURITES PAGE ----------
    function renderFavourites(app) {
      const favRecipes = RECIPES.filter(r => favourites.includes(r.id));

      app.innerHTML = `
        <h2 class="section-title">Your Favourites</h2>
        <div class="card-grid">
          ${favRecipes.length ? favRecipes.map(recipe => `
            <div class="card" data-id="${recipe.id}">
              <img src="${recipe.image}" alt="${recipe.name}">
              <div class="card-content">
                <div class="card-title">${recipe.name}</div>
                <div class="card-desc">${recipe.description.substring(0, 60)}...</div>
                <div class="card-meta">
                  <span><i class="fas fa-clock"></i> ${recipe.cookTime}</span>
                  <span><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                </div>
              </div>
            </div>
          `).join('') : `
            <div class="empty-state">
              <i class="fas fa-heart"></i>
              <h3>No favourites yet</h3>
              <p>Click the heart on any recipe to save it here.</p>
            </div>
          `}
        </div>
      `;

      document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
          const id = Number(card.dataset.id);
          currentPage = 'recipe';
          currentRecipeId = id;
          renderApp();
        });
      });
    }

    // ==================== NAVIGATION ====================
    document.getElementById('homeNav').addEventListener('click', (e) => {
      e.preventDefault();
      currentPage = 'home';
      currentCategory = null;
      searchQuery = '';
      renderApp();
    });

    document.getElementById('categoryNav').addEventListener('click', (e) => {
      e.preventDefault();
      currentPage = 'category';
      currentCategory = null;
      searchQuery = '';
      renderApp();
    });

    document.getElementById('favouritesNav').addEventListener('click', (e) => {
      e.preventDefault();
      currentPage = 'favourites';
      renderApp();
    });

    document.getElementById('randomNav').addEventListener('click', (e) => {
      e.preventDefault();
      const random = RECIPES[Math.floor(Math.random() * RECIPES.length)];
      currentPage = 'recipe';
      currentRecipeId = random.id;
      renderApp();
    });

    document.getElementById('logoLink').addEventListener('click', (e) => {
      e.preventDefault();
      currentPage = 'home';
      currentCategory = null;
      searchQuery = '';
      renderApp();
    });

    // ==================== BACK TO TOP ====================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== MOBILE MENU ====================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) navLinks.classList.remove('show');
      });
    });


    // ==================== DARK / LIGHT THEME ====================
    const THEME_STORAGE_KEY = 'tastyBitesTheme';
    const themeToggle = document.getElementById('themeToggle');

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

      if (themeToggle) {
        themeToggle.innerHTML = isDark
          ? '<i class="fas fa-sun" aria-hidden="true"></i><span>Light Mode</span>'
          : '<i class="fas fa-moon" aria-hidden="true"></i><span>Dark Mode</span>';
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeToggle.setAttribute('aria-pressed', String(isDark));
      }
    }

    function toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    }

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
    themeToggle?.addEventListener('click', toggleTheme);

    // ==================== INIT ====================
    updateFavCount();
    renderApp();
