// Mock Database
const products = [
    {
        id: 1,
        title: "RGB LED Strip Lights",
        price: 5.50,
        category: "home",
        image: "assets/rgb_strip.jpg",
        orders: 15420,
        rating: 4.8,
        description: "Vibrant color-changing LED strips. Perfect for room decor and TikTok trends."
    },
    {
        id: 2,
        title: "Sunset Projection Lamp",
        price: 6.50,
        category: "home",
        image: "assets/sunset_lamp.jpg",
        orders: 8520,
        rating: 4.7,
        description: "Brings the golden hour to any room. Highly sharable on social media."
    },
    {
        id: 3,
        title: "Galaxy Projector",
        price: 14.00,
        category: "tech",
        image: "assets/galaxy_projector.jpg",
        orders: 12100,
        rating: 4.9,
        description: "Transforms ceilings into a starry night sky. A perennial best-seller."
    },
    {
        id: 4,
        title: "LED Face Mask",
        price: 26.50,
        category: "beauty",
        image: "assets/led_mask.jpg",
        orders: 3400,
        rating: 4.5,
        description: "At-home light therapy treatment. High ticket item with great margins."
    },
    {
        id: 5,
        title: "Portable Blender",
        price: 11.50,
        category: "home",
        image: "assets/portable_blender.jpg",
        orders: 9800,
        rating: 4.6,
        description: "Blend smoothies on the go. USB rechargeable and travel friendly."
    },
    {
        id: 6,
        title: "Mini Thermal Printer",
        price: 16.00,
        category: "tech",
        image: "assets/thermal_printer.jpg",
        orders: 5600,
        rating: 4.4,
        description: "Inkless bluetooth printing for notes and labels. Viral study accessory."
    },
    {
        id: 7,
        title: "Car Phone Holder",
        price: 4.00,
        category: "car",
        image: "assets/car_holder.jpg",
        orders: 22000,
        rating: 4.3,
        description: "Secure MagSafe or gravity mount. Essential driver accessory."
    },
    {
        id: 8,
        title: "Wireless Earbuds",
        price: 7.50,
        category: "tech",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80",
        orders: 18500,
        rating: 4.2,
        description: "Budget-friendly TWS audio. Great alternative to big brands."
    },
    {
        id: 9,
        title: "Smart Neck Massager",
        price: 14.00,
        category: "beauty",
        image: "assets/neck_massager.jpg",
        orders: 4300,
        rating: 4.1,
        description: "EMS technology to relieve neck tension. Targeted for office workers."
    },
    {
        id: 10,
        title: "Resistance Bands Set",
        price: 3.50,
        category: "beauty",
        image: "assets/resistance_bands.jpg",
        orders: 11200,
        rating: 4.7,
        description: "Full body workout anywhere. Lightweight home fitness staple."
    },
    {
        id: 11,
        title: "Posture Corrector",
        price: 3.00,
        category: "beauty",
        image: "assets/posture_corrector.jpg",
        orders: 7800,
        rating: 4.0,
        description: "Discreet support for better back health. Solves a common pain point."
    },
    {
        id: 12,
        title: "Silicone Baby Plates",
        price: 4.50,
        category: "kids",
        image: "assets/baby_plates.png",
        orders: 3100,
        rating: 4.8,
        description: "Suction base prevents spills. BPA-free and easy to clean."
    },
    {
        id: 13,
        title: "Foldable Baby Bathtub",
        price: 13.00,
        category: "kids",
        image: "assets/baby_bathtub.png",
        orders: 1900,
        rating: 4.6,
        description: "Space-saving design for modern parents. High utility item."
    },
    {
        id: 14,
        title: "Magnetic Safety Locks",
        price: 2.00,
        category: "kids",
        image: "assets/safety_locks.png",
        orders: 4500,
        rating: 4.7,
        description: "Child-proof cabinets without screws. Essential for new parents."
    },
    {
        id: 15,
        title: "Reusable Water Balloons",
        price: 3.00,
        category: "kids",
        image: "assets/water_balloons.png",
        orders: 6700,
        rating: 4.9,
        description: "Eco-friendly summer fun with magnetic seal. Big seasonal winner."
    },
    {
        id: 16,
        title: "Electric Lint Remover",
        price: 4.50,
        category: "home",
        image: "assets/lint_remover.jpg",
        orders: 8900,
        rating: 4.5,
        description: "Revive old clothes instantly. Satisfying to watch and use."
    },
    {
        id: 17,
        title: "Portable Fabric Steamer",
        price: 10.00,
        category: "home",
        image: "assets/fabric_steamer.jpg",
        orders: 3200,
        rating: 4.4,
        description: "Wrinkle-free clothes anywhere. Compact for travel."
    },
    {
        id: 18,
        title: "Car LED Interior Lights",
        price: 5.50,
        category: "car",
        image: "assets/car_led_lights.jpg",
        orders: 10500,
        rating: 4.6,
        description: "App-controlled ambience for your vehicle. Strong impulse buy."
    },
    {
        id: 19,
        title: "Car Dent Repair Tool",
        price: 8.00,
        category: "car",
        image: "assets/dent_repair.png",
        orders: 2800,
        rating: 4.1,
        description: "DIY dent removal kit. Saves mechanics fees."
    },
    {
        id: 20,
        title: "Smart Tracking Tag",
        price: 5.00,
        category: "tech",
        image: "assets/smart_tag.png",
        orders: 14000,
        rating: 4.3,
        description: "Never lose keys or luggage again. Bluetooth location tracking."
    },
    {
        id: 21,
        title: "Pet Deshedding Brush",
        price: 3.50,
        category: "pet",
        image: "assets/deshedding_brush.png",
        orders: 13200,
        rating: 4.8,
        description: "One-click cleaning mechanism. Essential for pet owners."
    },
    {
        id: 22,
        title: "Pet Water Fountain",
        price: 12.50,
        category: "pet",
        image: "assets/pet_fountain.png",
        orders: 5400,
        rating: 4.7,
        description: "Keeps water fresh and encourages hydration. Quiet pump."
    },
    {
        id: 23,
        title: "Paw Cleaner Cup",
        price: 4.50,
        category: "pet",
        image: "assets/paw_cleaner.png",
        orders: 7600,
        rating: 4.4,
        description: "Silicone bristles wash muddy paws gently. Keeps floors clean."
    },
    {
        id: 24,
        title: "Makeup Brush Cleaner",
        price: 7.50,
        category: "beauty",
        image: "assets/brush_cleaner.png",
        orders: 6100,
        rating: 4.5,
        description: "Spin cleans and drys brushes in seconds. Viral beauty tool."
    },
    {
        id: 25,
        title: "UV Nail Dryer",
        price: 8.00,
        category: "beauty",
        image: "assets/uv_nail_dryer.png",
        orders: 4900,
        rating: 4.6,
        description: "Professional gel polish curing at home. Saves salon visits."
    },
    {
        id: 26,
        title: "Hair Wax Stick",
        price: 1.50,
        category: "beauty",
        image: "assets/hair_wax_stick.png",
        orders: 16000,
        rating: 4.3,
        description: "Tames flyaways for that slicked-back look. TikTok favorite."
    },
    {
        id: 27,
        title: "Heatless Curling Rod",
        price: 2.00,
        category: "beauty",
        image: "assets/curling_rod.png",
        orders: 25000,
        rating: 4.2,
        description: "Silk rod for curls without damage. Overnight styling solution."
    },
    {
        id: 28,
        title: "Foldable Laptop Stand",
        price: 4.00,
        category: "tech",
        image: "assets/laptop_stand.png",
        orders: 8800,
        rating: 4.7,
        description: "Ergonomic aluminum stand by height adjustment. Portable."
    },
    {
        id: 29,
        title: "Cable Organizer Box",
        price: 4.50,
        category: "tech",
        image: "assets/cable_box.png",
        orders: 3900,
        rating: 4.4,
        description: "Hides messy power strips and wires. Clean desk setup staple."
    },
    {
        id: 30,
        title: "USB Hand Warmer",
        price: 5.00,
        category: "home",
        image: "assets/hand_warmer.jpg",
        orders: 6500,
        rating: 4.8,
        description: "Rechargeable pocket heater. Perfect for winter commutes."
    },
    {
        id: 31,
        title: "Pop-Up Food Cover",
        price: 2.00,
        category: "home",
        image: "assets/food_cover.png",
        orders: 4100,
        rating: 4.5,
        description: "Mesh net protects food from insects. Outdoor dining essential."
    },
    {
        id: 32,
        title: "Glass Oil Spray Bottle",
        price: 3.00,
        category: "home",
        image: "assets/oil_sprayer.jpg",
        orders: 9200,
        rating: 4.6,
        description: "Controls oil usage for healthier cooking. Air fryer companion."
    },
    {
        id: 33,
        title: "Collapsible Water Bottle",
        price: 4.00,
        category: "home",
        image: "assets/collapsible_bottle.png",
        orders: 7100,
        rating: 4.3,
        description: "Silicone bottle that shrinks when empty. Hiking and travel friendly."
    },
    {
        id: 34,
        title: "Shoe Cleaning Kit",
        price: 4.00,
        category: "home",
        image: "assets/shoe_cleaning_kit.jpg",
        orders: 5300,
        rating: 4.5,
        description: "Restores sneakers to white. Popular with sneakerheads."
    },
    {
        id: 35,
        title: "Car Scratch Removal",
        price: 3.00,
        category: "car",
        image: "assets/scratch_remover.jpg",
        orders: 8400,
        rating: 4.0,
        description: "Paste compound to buff out surface scratches. Car care hack."
    }
];

// Formatting
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

// Function to render products
function renderProducts(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items.map(product => `
        <div class="card">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-body">
                <span class="tag">${product.category.toUpperCase()}</span>
                <h3 style="font-size: 1.25rem;">${product.title}</h3>
                <p>${product.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                    <div>
                        <span style="display: block; font-size: 0.8rem; color: var(--color-text-muted);">Supplier Cost</span>
                        <span style="font-weight: 700; color: white;">${currency.format(product.price)}</span>
                    </div>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-primary" style="padding: 0.5rem 1rem;">Analyze</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Global scope for saved access
window.products = products;

document.addEventListener('DOMContentLoaded', () => {

    // Logic for Products Page
    if (document.getElementById('productsGrid')) {
        const grid = 'productsGrid';
        renderProducts(products, grid);

        // Filtering
        const searchInput = document.getElementById('searchInput');
        const catFilter = document.getElementById('categoryFilter');

        function filter() {
            const query = searchInput.value.toLowerCase();
            const cat = catFilter.value;

            const filtered = products.filter(p => {
                const matchesSearch = p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
                const matchesCat = cat === 'all' || p.category === cat;
                return matchesSearch && matchesCat;
            });

            renderProducts(filtered, grid);
        }

        searchInput.addEventListener('input', filter);
        catFilter.addEventListener('change', filter);
    }

    // Logic for Detail Page
    if (window.location.pathname.includes('product-detail.html')) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id'));
        const product = products.find(p => p.id === id);

        if (product) {
            document.getElementById('detailImage').src = product.image;
            document.getElementById('detailTitle').textContent = product.title;
            document.getElementById('detailDesc').textContent = product.description;
            document.getElementById('detailCost').textContent = currency.format(product.price);
            document.getElementById('detailOrders').textContent = product.orders.toLocaleString();
            document.getElementById('detailRating').textContent = product.rating + '/5';

            // Calculator
            const sellInput = document.getElementById('sellingPrice');
            const profitDisplay = document.getElementById('profitDisplay');
            const marginDisplay = document.getElementById('marginDisplay');

            sellInput.addEventListener('input', () => {
                const sellPrice = parseFloat(sellInput.value);
                if (!isNaN(sellPrice)) {
                    const profit = sellPrice - product.price;
                    const margin = (profit / sellPrice) * 100;

                    profitDisplay.textContent = currency.format(profit);
                    marginDisplay.textContent = margin.toFixed(0) + '%';

                    if (profit > 0) profitDisplay.style.color = '#10b981';
                    else profitDisplay.style.color = '#ef4444';
                }
            });

            // Save Functionality
            const saveBtn = document.getElementById('saveBtn');
            saveBtn.addEventListener('click', () => {
                let saved = JSON.parse(localStorage.getItem('drophunter_saved')) || [];
                if (!saved.includes(product.id)) {
                    saved.push(product.id);
                    localStorage.setItem('drophunter_saved', JSON.stringify(saved));
                    alert('Product saved to database!');
                } else {
                    alert('Already saved!');
                }
            });
        }
    }

    // Logic for Saved Page
    if (document.getElementById('savedGrid')) {
        const savedIds = JSON.parse(localStorage.getItem('drophunter_saved')) || [];
        const savedProducts = products.filter(p => savedIds.includes(p.id));

        if (savedProducts.length > 0) {
            renderProducts(savedProducts, 'savedGrid');
        } else {
            document.getElementById('savedGrid').innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No saved products found. Go hunt some!</p>';
        }
    }

    // --- Authentication Logic ---

    // Signup
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Simple validation
            if (name && email && password) {
                const users = JSON.parse(localStorage.getItem('drophunter_users')) || [];

                // Check if user exists
                if (users.find(u => u.email === email)) {
                    alert('User already exists with this email!');
                    return;
                }

                users.push({ name, email, password });
                localStorage.setItem('drophunter_users', JSON.stringify(users));

                // Auto login after signup
                localStorage.setItem('drophunter_currentUser', JSON.stringify({ name, email }));
                alert('Account created successfully!');
                window.location.href = 'index.html';
            }
        });
    }

    // Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const users = JSON.parse(localStorage.getItem('drophunter_users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('drophunter_currentUser', JSON.stringify({ name: user.name, email: user.email }));
                alert('Login successful!');
                window.location.href = 'index.html';
            } else {
                alert('Invalid email or password!');
            }
        });
    }

    // Navbar State
    function updateNavbar() {
        const currentUser = JSON.parse(localStorage.getItem('drophunter_currentUser'));
        const navLinks = document.querySelector('.nav-links');

        if (currentUser && navLinks) {
            // Remove Login/Signup links
            const loginBtn = navLinks.querySelector('a[href="login.html"]');
            const signupBtn = navLinks.querySelector('a[href="signup.html"]');

            if (loginBtn) loginBtn.remove();
            if (signupBtn) signupBtn.remove();

            // Check if Logout already exists to prevent duplicates
            if (!document.getElementById('logoutBtn')) {
                // Add Logout Button
                const logoutLink = document.createElement('a');
                logoutLink.href = '#';
                logoutLink.id = 'logoutBtn';
                logoutLink.textContent = `Log Out (${currentUser.name})`;
                logoutLink.style.marginLeft = '1rem';
                logoutLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    localStorage.removeItem('drophunter_currentUser');
                    alert('Logged out successfully!');
                    window.location.reload();
                });
                navLinks.appendChild(logoutLink);
            }
        }
    }

    updateNavbar();
});
