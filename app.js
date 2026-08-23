// ==========================================
// Global State Variables
// ==========================================
let cart = [];
let activeCategory = "all";

// ==========================================
// 1. Dynamic Food Data
// ==========================================
const foodItems = [
    {
        id: 1,
        category: "Burgers",
        name: "Smoky Bacon Burger",
        price: 12.99,
        description: "Angus beef patty with smoked cheddar, crispy bacon, and special sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        category: "Pizza",
        name: "Artisan Pepperoni Pizza",
        price: 15.49,
        description: "Wood-fired thin crust topped with mozzarella, spicy pepperoni, and fresh basil.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        category: "Sushi",
        name: "Salmon Sushi Roll Set",
        price: 18.00,
        description: "Fresh Atlantic salmon, cucumber, avocado, wrapped in premium nori rice.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        category: "Pasta",
        name: "Creamy Alfredo Pasta",
        price: 13.50,
        description: "Fettuccine pasta tossed in rich parmesan cream sauce with grilled chicken.",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        category: "Tacos",
        name: "Crispy Chicken Tacos",
        price: 11.25,
        description: "Three soft tortillas filled with crispy fried chicken, salsa, and guacamole.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        category: "Healthy",
        name: "Berry Acai Bowl",
        price: 9.99,
        description: "Organic acai blend topped with fresh berries, banana slices, chia seeds, and honey.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        category: "Burgers",
        name: "Double Cheese BBQ Burger",
        price: 14.50,
        description: "Double beef patties, melted american cheese, onion rings, and smoky BBQ sauce.",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        category: "Pizza",
        name: "Four Cheese Margherita",
        price: 13.99,
        description: "Classic Italian pizza loaded with Mozzarella, Parmesan, Gorgonzola, and Ricotta.",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        category: "Pasta",
        name: "Spaghetti Bolognese",
        price: 12.80,
        description: "Traditional Italian pasta with rich slow-cooked minced beef tomato ragù.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        category: "Desserts",
        name: "Chocolate Lava Cake",
        price: 7.50,
        description: "Warm chocolate cake with a molten fudge core, served with vanilla bean ice cream.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        category: "Sushi",
        name: "Spicy Tuna Crunch Roll",
        price: 16.50,
        description: "Fresh spicy tuna, crunchy cucumber, topped with spicy mayo and unagi sauce.",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        category: "Healthy",
        name: "Avocado Caesar Salad",
        price: 10.99,
        description: "Crisp romaine lettuce, avocado slices, garlic croutons, parmesan & caesar dressing.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
    }
];

// ==========================================
// 2. Render Food Cards
// ==========================================
function renderCards(items) {
    const container = document.getElementById("foodContainer");
    if (!container) return;

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-emoji-frown display-3 text-secondary"></i>
                <h4 class="mt-3 text-secondary">
                    No food items found matching your criteria.
                </h4>
            </div>
        `;
        return;
    }

    items.forEach(item => {
        const cardHTML = `
            <div class="col-12 col-md-6 col-lg-4 food-card-item">
                <div class="food-card h-100 d-flex flex-column">
                    <img 
                        src="${item.image}" 
                        alt="${item.name}" 
                        class="card-img-top"
                    >
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-outline-orange text-orange border border-warning px-2 py-1 rounded-pill small">
                                ${item.category}
                            </span>
                            <span class="price-tag">
                                $${item.price.toFixed(2)}
                            </span>
                        </div>
                        <h4 class="fw-bold fs-5">
                            ${item.name}
                        </h4>
                        <p class="text-secondary small flex-grow-1 mb-3">
                            ${item.description}
                        </p>
                        <button 
                            class="btn btn-orange w-100 d-flex align-items-center justify-content-center gap-2"
                            onclick="handleAddToCart(event, ${item.id})"
                        >
                            <i class="bi bi-cart-plus-fill"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", cardHTML);
    });

    if (typeof bindCursorListeners === "function") {
        bindCursorListeners();
    }

    if (typeof animateFoodCards === "function") {
        animateFoodCards();
    }
}

// ==========================================
// 3. Search & Category Filter
// ==========================================
function filterFoodItems() {
    const searchInput = document.getElementById("menuSearch");
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filteredItems = foodItems.filter(item => {
        const matchesCategory =
            activeCategory === "all" ||
            item.category.toLowerCase() === activeCategory.toLowerCase();

        const matchesSearch =
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    renderCards(filteredItems);
}

// ==========================================
// 4. Add To Cart
// ==========================================
function handleAddToCart(event, itemId) {
    const item = foodItems.find(food => food.id === itemId);
    if (!item) return;

    // Save target button reference for animation
    const targetBtn = event.currentTarget;

    Swal.fire({
        title: "Add to Order?",
        text: `Would you like to add ${item.name} ($${item.price.toFixed(2)}) to your cart?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#FF5722",
        cancelButtonColor: "#2A2A2A",
        confirmButtonText: "Yes, add it!",
        cancelButtonText: "Cancel",
        background: "#1E1E1E",
        color: "#F5F5F5"
    }).then(result => {
        if (result.isConfirmed) {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image
            });

            updateCartCount();

            // Trigger animation safely
            if (targetBtn && typeof animateFlyToCart === "function") {
                animateFlyToCart(targetBtn);
            }

            Swal.fire({
                title: "Added!",
                text: `${item.name} has been added to your cart.`,
                icon: "success",
                confirmButtonColor: "#FF5722",
                background: "#1E1E1E",
                color: "#F5F5F5"
            });
        }
    });
}

// ==========================================
// 5. Update Cart Count
// ==========================================
function updateCartCount() {
    const cartCountElement = document.getElementById("cartCount");
    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
}

// ==========================================
// 6. View Cart
// ==========================================
function viewCart() {
    if (cart.length === 0) {
        Swal.fire({
            title: "Your Cart is Empty",
            text: "Add some delicious food to your cart first!",
            icon: "info",
            confirmButtonColor: "#FF5722",
            background: "#1E1E1E",
            color: "#F5F5F5"
        });
        return;
    }

    let total = 0;

    const cartHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="d-flex align-items-center justify-content-between border-bottom border-secondary py-3">
                <div class="text-start">
                    <h6 class="mb-1 fw-bold text-white">${item.name}</h6>
                    <small class="text-orange fw-bold">$${item.price.toFixed(2)}</small>
                </div>
                <button 
                    class="btn btn-sm btn-outline-danger"
                    onclick="removeFromCart(${index})"
                >
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
    }).join("");

    Swal.fire({
        title: "Your Cart",
        html: `
            <div class="text-start">
                <div style="max-height: 280px; overflow-y: auto;">
                    ${cartHTML}
                </div>
                <div class="d-flex justify-content-between mt-4 pt-3 border-top border-secondary">
                    <strong>Total</strong>
                    <strong class="text-orange fs-5">$${total.toFixed(2)}</strong>
                </div>
            </div>
        `,
        width: "550px",
        showCloseButton: true,
        showConfirmButton: true,
        confirmButtonColor: "#FF5722",
        confirmButtonText: "Checkout",
        background: "#1E1E1E",
        color: "#F5F5F5"
    }).then(result => {
        if (result.isConfirmed) {
            checkoutCart();
        }
    });
}

// ==========================================
// 7. Remove Item From Cart
// ==========================================
function removeFromCart(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);
    updateCartCount();

    // Re-open updated cart modal automatically
    viewCart();
}

// ==========================================
// 8. Checkout
// ==========================================
function checkoutCart() {
    if (cart.length === 0) {
        viewCart();
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    Swal.fire({
        title: "Order Confirmed! 🎉",
        html: `
            <p class="mb-2">Thank you for ordering from <strong>BiteDash</strong>.</p>
            <p class="mb-0">Your total is <strong class="text-orange">$${total.toFixed(2)}</strong></p>
        `,
        icon: "success",
        confirmButtonColor: "#FF5722",
        confirmButtonText: "Done",
        background: "#1E1E1E",
        color: "#F5F5F5"
    }).then(() => {
        cart = [];
        updateCartCount();
    });
}

// ==========================================
// 9. Newsletter Subscription
// ==========================================
function subscribeNewsletter() {
    const newsletterInput = document.querySelector(".newsletter-input");
    if (!newsletterInput) return;

    const email = newsletterInput.value.trim();

    if (!email) {
        Swal.fire({
            title: "Email Required",
            text: "Please enter your email address.",
            icon: "warning",
            confirmButtonColor: "#FF5722",
            background: "#1E1E1E",
            color: "#F5F5F5"
        });
        return;
    }

    if (!newsletterInput.checkValidity()) {
        Swal.fire({
            title: "Invalid Email",
            text: "Please enter a valid email address.",
            icon: "error",
            confirmButtonColor: "#FF5722",
            background: "#1E1E1E",
            color: "#F5F5F5"
        });
        return;
    }

    Swal.fire({
        title: "Subscribed! 🎉",
        text: "You will receive our latest offers and discounts.",
        icon: "success",
        confirmButtonColor: "#FF5722",
        background: "#1E1E1E",
        color: "#F5F5F5"
    }).then(() => {
        newsletterInput.value = "";
    });
}

// ==========================================
// 10. Contact Form
// ==========================================
function handleContactForm(event) {
    event.preventDefault();

    Swal.fire({
        title: "Message Sent!",
        text: "We will get back to you shortly.",
        icon: "success",
        confirmButtonColor: "#FF5722",
        background: "#1E1E1E",
        color: "#F5F5F5"
    });

    const form = document.getElementById("contactForm");
    if (form) {
        form.reset();
    }
}

// ==========================================
// 11. Application Initialization
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Initial food cards
    renderCards(foodItems);

    // Live Search
    const searchInput = document.getElementById("menuSearch");
    if (searchInput) {
        searchInput.addEventListener("input", filterFoodItems);
    }

    // Category Buttons
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            activeCategory = this.getAttribute("data-filter") || "all";
            filterFoodItems();
        });
    });

    // Custom Cursor
    if (typeof initCustomCursor === "function") {
        initCustomCursor();
    }

    // Scroll Animations
    if (typeof initScrollAnimations === "function") {
        initScrollAnimations();
    }
    if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
}
});