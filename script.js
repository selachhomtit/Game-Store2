// GameHub - Main JavaScript File

class GameHub {
    constructor() {
        this.games = [];
        this.categories = [];
        this.featuredGames = [];
        this.currentPage = 'home';
        this.cart = [];
        this.isLoading = false;
        
        this.init();
    }

    async init() {
        this.loadCart();
        await this.loadData();
        this.setupEventListeners();
        this.showPage('home');
        this.updateCartDisplay();
    }

    // Data Loading with async/await
    async loadData() {
        try {
            // Simulate API calls with async/await
            this.games = await this.fetchGames();
            this.categories = await this.fetchCategories();
            this.featuredGames = await this.fetchFeaturedGames();
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    // Simulate API call for games
    async fetchGames() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: 1,
                        name: "Cyberpunk 2077",
                        category: "rpg",
                        price: 59.99,
                        originalPrice: 59.99,
                        rating: 4.2,
                        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
                        description: "An open-world, action-adventure story set in Night City.",
                        releaseDate: "2020-12-10",
                        discount: 0,
                        featured: true,
                        tags: ["Open World", "Sci-Fi", "Action"],
                        steamUrl: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/"
                    },
                    {
                        id: 2,
                        name: "The Witcher 3",
                        category: "rpg",
                        price: 39.99,
                        originalPrice: 49.99,
                        rating: 4.8,
                        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
                        description: "A story-driven open world RPG set in a visually stunning fantasy universe.",
                        releaseDate: "2015-05-19",
                        discount: 20,
                        featured: true,
                        tags: ["Fantasy", "Open World", "Story Rich"],
                        steamUrl: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/"
                    },
                    {
                        id: 3,
                        name: "Call of Duty: Modern Warfare",
                        category: "fps",
                        price: 49.99,
                        originalPrice: 59.99,
                        rating: 4.5,
                        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
                        description: "The stakes have never been higher in this epic FPS experience.",
                        releaseDate: "2019-10-25",
                        discount: 15,
                        featured: false,
                        tags: ["FPS", "Multiplayer", "Action"],
                        steamUrl: "https://store.steampowered.com/app/1938090/Call_of_Duty_Modern_Warfare_II/"
                    },
                    {
                        id: 4,
                        name: "Red Dead Redemption 2",
                        category: "adventure",
                        price: 44.99,
                        originalPrice: 59.99,
                        rating: 4.7,
                        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
                        description: "An epic tale of life in America at the dawn of the modern age.",
                        releaseDate: "2018-10-26",
                        discount: 25,
                        featured: true,
                        tags: ["Open World", "Western", "Story Rich"],
                        steamUrl: "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/"
                    },
                    {
                        id: 5,
                        name: "Grand Theft Auto V",
                        category: "action",
                        price: 29.99,
                        originalPrice: 39.99,
                        rating: 4.6,
                        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
                        description: "Experience the intertwining stories of three unique criminals.",
                        releaseDate: "2013-09-17",
                        discount: 25,
                        featured: false,
                        tags: ["Open World", "Crime", "Action"],
                        steamUrl: "https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/"
                    },
                    {
                        id: 6,
                        name: "Minecraft",
                        category: "adventure",
                        price: 26.95,
                        originalPrice: 26.95,
                        rating: 4.9,
                        image: "https://images.unsplash.com/photo-1606116055606-77b5d5426f55?w=400&h=300&fit=crop",
                        description: "Build, explore, and survive in infinite worlds.",
                        releaseDate: "2011-11-18",
                        discount: 0,
                        featured: true,
                        tags: ["Sandbox", "Creative", "Survival"],
                        steamUrl: "https://store.steampowered.com/app/1418430/Minecraft/"
                    },
                    {
                        id: 7,
                        name: "Forza Horizon 5",
                        category: "racing",
                        price: 59.99,
                        originalPrice: 59.99,
                        rating: 4.4,
                        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop",
                        description: "Explore the vibrant landscapes of Mexico in this racing adventure.",
                        releaseDate: "2021-11-09",
                        discount: 0,
                        featured: false,
                        tags: ["Racing", "Open World", "Cars"]
                    },
                    {
                        id: 8,
                        name: "Civilization VI",
                        category: "strategy",
                        price: 19.99,
                        originalPrice: 59.99,
                        rating: 4.3,
                        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
                        description: "Build an empire to stand the test of time.",
                        releaseDate: "2016-10-21",
                        discount: 67,
                        featured: false,
                        tags: ["Strategy", "Turn-Based", "Historical"]
                    },
                    {
                        id: 9,
                        name: "Apex Legends",
                        category: "fps",
                        price: 0,
                        originalPrice: 0,
                        rating: 4.1,
                        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop",
                        description: "Choose from a diverse cast of Legends in this battle royale.",
                        releaseDate: "2019-02-04",
                        discount: 0,
                        featured: false,
                        tags: ["Battle Royale", "Free to Play", "Team-Based"]
                    },
                    {
                        id: 10,
                        name: "Among Us",
                        category: "strategy",
                        price: 4.99,
                        originalPrice: 4.99,
                        rating: 4.0,
                        image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=300&fit=crop",
                        description: "Play with 4-15 players online or via local WiFi as you attempt to prep your spaceship for departure.",
                        releaseDate: "2018-06-15",
                        discount: 0,
                        featured: false,
                        tags: ["Multiplayer", "Social Deduction", "Indie"]
                    },
                    {
                        id: 11,
                        name: "FIFA 24",
                        category: "sports",
                        price: 69.99,
                        originalPrice: 69.99,
                        rating: 4.2,
                        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
                        description: "Experience the most authentic football game with updated teams and players.",
                        releaseDate: "2023-09-29",
                        discount: 0,
                        featured: false,
                        tags: ["Sports", "Football", "Simulation"]
                    },
                    {
                        id: 12,
                        name: "Assassin's Creed Valhalla",
                        category: "action",
                        price: 34.99,
                        originalPrice: 59.99,
                        rating: 4.3,
                        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
                        description: "Raid your enemies, grow your settlement, and build your political power.",
                        releaseDate: "2020-11-10",
                        discount: 42,
                        featured: false,
                        tags: ["Action", "Historical", "Open World"]
                    }
                ]);
            }, 500);
        });
    }

    // Simulate API call for categories
    async fetchCategories() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: 'action', name: 'Action', icon: 'fas fa-fist-raised', color: 'gradient-bg-1', count: 15 },
                    { id: 'adventure', name: 'Adventure', icon: 'fas fa-map', color: 'gradient-bg-2', count: 12 },
                    { id: 'rpg', name: 'RPG', icon: 'fas fa-dragon', color: 'gradient-bg-3', count: 8 },
                    { id: 'strategy', name: 'Strategy', icon: 'fas fa-chess', color: 'gradient-bg-4', count: 10 },
                    { id: 'fps', name: 'FPS', icon: 'fas fa-crosshairs', color: 'gradient-bg-5', count: 7 },
                    { id: 'racing', name: 'Racing', icon: 'fas fa-car', color: 'gradient-bg-6', count: 5 },
                    { id: 'sports', name: 'Sports', icon: 'fas fa-football-ball', color: 'gradient-bg-1', count: 6 },
                    { id: 'simulation', name: 'Simulation', icon: 'fas fa-cogs', color: 'gradient-bg-2', count: 4 }
                ]);
            }, 300);
        });
    }

    // Simulate API call for featured games
    async fetchFeaturedGames() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const featured = this.games.filter(game => game.featured);
                resolve(featured);
            }, 400);
        });
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                if (page) {
                    this.showPage(page);
                }
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Sort and filter functionality
        const sortSelect = document.getElementById('sortSelect');
        const filterSelect = document.getElementById('filterSelect');
        
        if (sortSelect) {
            sortSelect.addEventListener('change', () => this.renderGamesPage());
        }
        
        if (filterSelect) {
            filterSelect.addEventListener('change', () => this.renderGamesPage());
        }

        // Modal functionality
        const closeModal = document.getElementById('closeModal');
        const gameModal = document.getElementById('gameModal');
        
        if (closeModal && gameModal) {
            closeModal.addEventListener('click', () => {
                gameModal.classList.add('hidden');
            });
            
            gameModal.addEventListener('click', (e) => {
                if (e.target === gameModal) {
                    gameModal.classList.add('hidden');
                }
            });
        }

        // Mobile menu toggle
        const mobileMenuButton = document.querySelector('.md\\:hidden button');
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', () => {
                const mobileMenu = document.getElementById('mobile-menu');
                mobileMenu.classList.toggle('hidden');
            });
        }
    }

    // Page Navigation
    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.add('hidden');
        });

        // Show selected page
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            this.currentPage = pageName;
        }

        // Update navigation active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });

        // Render page content
        switch (pageName) {
            case 'home':
                this.renderHomePage();
                break;
            case 'games':
                this.renderGamesPage();
                break;
            case 'categories':
                this.renderCategoriesPage();
                break;
            case 'deals':
                this.renderDealsPage();
                break;
            case 'cart':
                this.renderCartPage();
                break;
            case 'about':
                // About page is static, no need to render
                break;
        }
    }

    // Render Home Page
    async renderHomePage() {
        await this.renderFeaturedGames();
        await this.renderCategoriesGrid();
    }

    // Render Featured Games
    async renderFeaturedGames() {
        const container = document.getElementById('featured-games');
        if (!container) return;

        const featuredGames = this.games.filter(game => game.featured).slice(0, 4);
        
        container.innerHTML = featuredGames.map(game => this.createGameCard(game)).join('');
        
        // Add click listeners to game cards
        container.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', () => {
                const gameId = parseInt(card.getAttribute('data-game-id'));
                this.showGameModal(gameId);
            });
        });
    }

    // Render Categories Grid
    async renderCategoriesGrid() {
        const container = document.getElementById('categories-grid');
        if (!container) return;

        container.innerHTML = this.categories.map(category => `
            <div class="category-card ${category.color} p-6 rounded-lg text-center cursor-pointer"
                 data-category="${category.id}">
                <i class="${category.icon} text-3xl mb-3 text-white"></i>
                <h3 class="text-lg font-semibold text-white">${category.name}</h3>
                <p class="text-sm text-gray-200 mt-2">${category.count} games</p>
            </div>
        `).join('');

        // Add click listeners to category cards
        container.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = card.getAttribute('data-category');
                this.filterByCategory(categoryId);
            });
        });
    }

    // Render Games Page
    async renderGamesPage() {
        const container = document.getElementById('games-grid');
        if (!container) return;

        this.showLoading(true);

        // Get filtered and sorted games
        let filteredGames = [...this.games];
        
        // Apply category filter
        const filterSelect = document.getElementById('filterSelect');
        if (filterSelect && filterSelect.value !== 'all') {
            filteredGames = filteredGames.filter(game => game.category === filterSelect.value);
        }

        // Apply sorting
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            this.sortGames(filteredGames, sortSelect.value);
        }

        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 500));

        container.innerHTML = filteredGames.map(game => this.createGameCard(game)).join('');
        
        // Add click listeners to game cards
        container.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', () => {
                const gameId = parseInt(card.getAttribute('data-game-id'));
                this.showGameModal(gameId);
            });
        });

        this.showLoading(false);
    }

    // Render Categories Page
    async renderCategoriesPage() {
        const container = document.getElementById('categories-list');
        if (!container) return;

        container.innerHTML = this.categories.map(category => `
            <div class="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors cursor-pointer"
                 data-category="${category.id}">
                <div class="flex items-center mb-4">
                    <div class="${category.color} p-3 rounded-lg mr-4">
                        <i class="${category.icon} text-2xl text-white"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-semibold">${category.name}</h3>
                        <p class="text-gray-400">${category.count} games available</p>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${this.games.filter(game => game.category === category.id).slice(0, 3).map(game => 
                        `<span class="bg-gray-700 px-2 py-1 rounded text-sm">${game.name}</span>`
                    ).join('')}
                    ${this.games.filter(game => game.category === category.id).length > 3 ? 
                        `<span class="text-gray-400 text-sm">+${this.games.filter(game => game.category === category.id).length - 3} more</span>` : ''}
                </div>
            </div>
        `).join('');

        // Add click listeners
        container.querySelectorAll('[data-category]').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = card.getAttribute('data-category');
                this.filterByCategory(categoryId);
            });
        });
    }

    // Render Deals Page
    async renderDealsPage() {
        const container = document.getElementById('deals-grid');
        if (!container) return;

        const dealsGames = this.games.filter(game => game.discount > 0);
        
        container.innerHTML = dealsGames.map(game => this.createGameCard(game, true)).join('');
        
        // Add click listeners to game cards
        container.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', () => {
                const gameId = parseInt(card.getAttribute('data-game-id'));
                this.showGameModal(gameId);
            });
        });
    }

    // Create Game Card HTML
    createGameCard(game, showDiscount = false) {
        const discountBadge = game.discount > 0 ? 
            `<div class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                -${game.discount}%
            </div>` : '';

        const priceDisplay = game.price === 0 ? 'Free' : 
            game.discount > 0 ? 
                `<span class="line-through text-gray-400 mr-2">$${game.originalPrice}</span>$${game.price}` :
                `$${game.price}`;

        return `
            <div class="game-card bg-gray-800 rounded-lg overflow-hidden shadow-lg relative" 
                 data-game-id="${game.id}">
                ${discountBadge}
                <div class="relative">
                    <img src="${game.image}" alt="${game.name}" 
                         class="w-full h-48 object-cover">
                    <div class="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <button class="opacity-0 hover:opacity-100 bg-blue-600 text-white px-4 py-2 rounded-lg transform scale-90 hover:scale-100 transition-all duration-300">
                            View Details
                        </button>
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold mb-2 truncate">${game.name}</h3>
                    <p class="text-gray-400 text-sm mb-3 line-clamp-2">${game.description}</p>
                    <div class="flex items-center mb-3">
                        <div class="rating-stars mr-2">
                            ${this.generateStars(game.rating)}
                        </div>
                        <span class="text-sm text-gray-400">(${game.rating})</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <div class="text-lg font-bold ${game.price === 0 ? 'text-green-400' : 'text-blue-400'}">
                            ${priceDisplay}
                        </div>
                        <div class="flex gap-2">
                            <button class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm flex-1" 
                                    onclick="event.stopPropagation(); gameHub.addToCart(${game.id})">
                                Add to Cart
                            </button>
                            <button class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex-1" 
                                    onclick="event.stopPropagation(); gameHub.buyNow(${game.id})">
                                Buy Now
                            </button>
                        </div>
                    </div>
                    <div class="flex flex-wrap gap-1 mt-3">
                        ${game.tags.slice(0, 2).map(tag => 
                            `<span class="bg-gray-700 text-xs px-2 py-1 rounded">${tag}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // Generate star rating
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    // Show Game Modal
    showGameModal(gameId) {
        const game = this.games.find(g => g.id === gameId);
        if (!game) return;

        const modal = document.getElementById('gameModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');

        modalTitle.textContent = game.name;
        modalContent.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <img src="${game.image}" alt="${game.name}" class="w-full rounded-lg">
                </div>
                <div>
                    <div class="mb-4">
                        <div class="flex items-center mb-2">
                            <div class="rating-stars mr-2">
                                ${this.generateStars(game.rating)}
                            </div>
                            <span class="text-gray-400">(${game.rating}/5)</span>
                        </div>
                        <p class="text-gray-300 mb-4">${game.description}</p>
                        <div class="mb-4">
                            <h4 class="font-semibold mb-2">Details:</h4>
                            <p class="text-sm text-gray-400 mb-1">Category: ${this.categories.find(c => c.id === game.category)?.name || game.category}</p>
                            <p class="text-sm text-gray-400 mb-1">Release Date: ${new Date(game.releaseDate).toLocaleDateString()}</p>
                        </div>
                        <div class="flex flex-wrap gap-2 mb-4">
                            ${game.tags.map(tag => 
                                `<span class="bg-gray-700 px-3 py-1 rounded">${tag}</span>`
                            ).join('')}
                        </div>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <div class="text-2xl font-bold ${game.price === 0 ? 'text-green-400' : 'text-blue-400'}">
                            ${game.price === 0 ? 'Free' : 
                              game.discount > 0 ? 
                                `<span class="line-through text-gray-400 text-lg mr-2">$${game.originalPrice}</span>$${game.price}` :
                                `$${game.price}`}
                        </div>
                        ${game.discount > 0 ? `<div class="bg-red-500 text-white px-3 py-1 rounded">-${game.discount}%</div>` : ''}
                    </div>
                    <button class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                            onclick="gameHub.addToCart(${game.id}); document.getElementById('gameModal').classList.add('hidden');">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    // Search functionality
    handleSearch(query) {
        if (this.currentPage !== 'games') {
            this.showPage('games');
        }

        const filteredGames = this.games.filter(game => 
            game.name.toLowerCase().includes(query.toLowerCase()) ||
            game.description.toLowerCase().includes(query.toLowerCase()) ||
            game.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );

        const container = document.getElementById('games-grid');
        if (container) {
            container.innerHTML = filteredGames.map(game => this.createGameCard(game)).join('');
            
            // Add click listeners to game cards
            container.querySelectorAll('.game-card').forEach(card => {
                card.addEventListener('click', () => {
                    const gameId = parseInt(card.getAttribute('data-game-id'));
                    this.showGameModal(gameId);
                });
            });
        }
    }

    // Filter by category
    filterByCategory(categoryId) {
        this.showPage('games');
        const filterSelect = document.getElementById('filterSelect');
        if (filterSelect) {
            filterSelect.value = categoryId;
            this.renderGamesPage();
        }
    }

    // Sort games
    sortGames(games, sortBy) {
        switch (sortBy) {
            case 'name':
                games.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price':
                games.sort((a, b) => a.price - b.price);
                break;
            case 'rating':
                games.sort((a, b) => b.rating - a.rating);
                break;
            case 'release':
                games.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
                break;
        }
    }

    // Cart functionality
    addToCart(gameId) {
        const game = this.games.find(g => g.id === gameId);
        if (!game) return;

        const existingItem = this.cart.find(item => item.id === gameId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...game, quantity: 1 });
        }

        this.saveCart();
        this.updateCartDisplay();
        this.showCartNotification(game.name);
    }

    removeFromCart(gameId) {
        this.cart = this.cart.filter(item => item.id !== gameId);
        this.saveCart();
        this.updateCartDisplay();
        this.renderCartPage();
    }

    updateQuantity(gameId, newQuantity) {
        const item = this.cart.find(item => item.id === gameId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(gameId);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.renderCartPage();
            }
        }
    }

    saveCart() {
        localStorage.setItem('gameHubCart', JSON.stringify(this.cart));
    }

    loadCart() {
        const saved = localStorage.getItem('gameHubCart');
        if (saved) {
            this.cart = JSON.parse(saved);
        }
    }

    updateCartDisplay() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Update desktop cart count
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = totalItems;
        }
        
        // Update mobile cart count
        const cartCountMobile = document.getElementById('cart-count-mobile');
        if (cartCountMobile) {
            cartCountMobile.textContent = totalItems;
        }
    }

    renderCartPage() {
        const cartItems = document.getElementById('cart-items');
        const cartEmpty = document.getElementById('cart-empty');
        const cartTotal = document.getElementById('cart-total');
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '';
            cartEmpty.classList.remove('hidden');
            cartTotal.classList.add('hidden');
            return;
        }
        
        cartEmpty.classList.add('hidden');
        cartTotal.classList.remove('hidden');
        
        cartItems.innerHTML = this.cart.map(item => `
            <div class="bg-gray-800 rounded-lg p-6 flex flex-col md:flex-row items-center gap-6">
                <img src="${item.image}" alt="${item.name}" class="w-32 h-20 object-cover rounded">
                <div class="flex-1 text-center md:text-left">
                    <h3 class="text-xl font-bold mb-2">${item.name}</h3>
                    <p class="text-gray-400 mb-2">${this.categories.find(c => c.id === item.category)?.name || item.category}</p>
                    <p class="text-2xl font-bold text-blue-400">$${item.price}</p>
                </div>
                <div class="flex items-center gap-3">
                    <button onclick="gameHub.updateQuantity(${item.id}, ${item.quantity - 1})" class="bg-gray-700 hover:bg-gray-600 text-white w-8 h-8 rounded-full">-</button>
                    <span class="text-xl font-bold w-8 text-center">${item.quantity}</span>
                    <button onclick="gameHub.updateQuantity(${item.id}, ${item.quantity + 1})" class="bg-gray-700 hover:bg-gray-600 text-white w-8 h-8 rounded-full">+</button>
                </div>
                <div class="flex flex-col gap-2">
                    <button onclick="gameHub.buyNow(${item.id})" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                        Buy on Steam
                    </button>
                    <button onclick="gameHub.removeFromCart(${item.id})" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors">
                        Remove
                    </button>
                </div>
            </div>
        `).join('');
        
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        document.getElementById('total-price').textContent = `$${total.toFixed(2)}`;
    }

    buyNow(gameId) {
        const game = this.games.find(g => g.id === gameId);
        if (game) {
            // Use steamUrl if available, otherwise construct it from game ID
            const steamUrl = game.steamUrl || `https://store.steampowered.com/app/${gameId}/`;
            window.open(steamUrl, '_blank');
        }
    }

    buyAllGames() {
        if (this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        const confirmMessage = `You have ${this.cart.length} games in your cart. This will open ${this.cart.length} Steam pages. Continue?`;
        if (confirm(confirmMessage)) {
            this.cart.forEach(item => {
                const steamUrl = item.steamUrl || `https://store.steampowered.com/app/${item.id}/`;
                window.open(steamUrl, '_blank');
            });
        }
    }

    showCartNotification(gameName) {
        // Simple notification - you could enhance this with a proper notification system
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-green-600 text-white px-4 py-2 rounded-lg z-50 transition-all duration-300';
        notification.innerHTML = `<i class="fas fa-check mr-2"></i>${gameName} added to cart!`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Loading state
    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.toggle('hidden', !show);
        }
    }
}

// Initialize the application
let gameHub;

// Ensure gameHub is available globally
window.gameHub = null;

document.addEventListener('DOMContentLoaded', () => {
    gameHub = new GameHub();
    // Make gameHub available globally for onclick handlers
    window.gameHub = gameHub;
    
    // Debug log to confirm initialization
    console.log('GameHub initialized:', window.gameHub);
});
// Add Steam URLs to remaining games that don't have them
document.addEventListener('DOMContentLoaded', () => {
    // This will run after gameHub is initialized
    setTimeout(() => {
        if (window.gameHub && window.gameHub.games) {
            window.gameHub.games.forEach(game => {
                if (!game.steamUrl) {
                    // Add default Steam URLs for games that don't have them
                    switch(game.id) {
                        case 7: // Forza Horizon 5
                            game.steamUrl = "https://store.steampowered.com/app/1551360/Forza_Horizon_5/";
                            break;
                        case 8: // Civilization VI
                            game.steamUrl = "https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/";
                            break;
                        case 9: // Apex Legends
                            game.steamUrl = "https://store.steampowered.com/app/1172470/Apex_Legends/";
                            break;
                        case 10: // Among Us
                            game.steamUrl = "https://store.steampowered.com/app/945360/Among_Us/";
                            break;
                        case 11: // FIFA 24
                            game.steamUrl = "https://store.steampowered.com/app/2195250/EA_SPORTS_FC_24/";
                            break;
                        case 12: // Assassin's Creed Valhalla
                            game.steamUrl = "https://store.steampowered.com/app/2208920/Assassins_Creed_Valhalla/";
                            break;
                    }
                }
            });
        }
    }, 1000);
});
