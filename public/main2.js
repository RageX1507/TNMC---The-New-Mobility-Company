let currentUser = null;
const storedUser = localStorage.getItem("tnmcUser");
if (storedUser) {
    try {
        currentUser = JSON.parse(storedUser);
    } catch (err) {
        console.error("Error parsing user:", err);
    }
}



const products = [
    {
        "id": 1,
        "name": "Hydraulic Oil",
        "description": "High-pressure hydraulic system lubricant.",
        "image": "Hydraulic Oil.jpg"
    },
    {
        "id": 2,
        "name": "Gear Oils",
        "description": "Durable gear and bearing protection.",
        "image": "Gear oil.jpg"
    },
    {
        "id": 3,
        "name": "Transmission Oil",
        "description": "Transmission performance enhancer.",
        "image": "Transmission oil.jpg"
    },
    {
        "id": 4,
        "name": "Engine Oil",
        "description": "Engine wear & heat protection.",
        "image": "Engine oil.jpg"
    },
    {
        "id": 5,
        "name": "Slide Way Lubrication",
        "description": "Precision machinery rail lubricant.",
        "image": "Slide way lubrication.jpg"
    },
    {
        "id": 6,
        "name": "General Purpose Grease",
        "description": "All-purpose friction-reducing grease.",
        "image": "General purpose grease.jpg"
    },
    {
        "id": 7,
        "name": "Multipurpose Grease",
        "description": "Multi-application wear-resistant grease.",
        "image": "Multipurpose grease.jpg"
    },
    {
        "id": 8,
        "name": "High Temp Grease",
        "description": "Extreme-heat resistant grease.",
        "image": "High temp grease.jpg"
    },
    {
        "id": 9,
        "name": "High Temp Chain Oil",
        "description": "High-temperature chain lubricant oil.",
        "image": "High temp chain oil.jpg"
    },
    {
        "id": 10,
        "name": "0/00/000/1/2/3 NLGI Grease",
        "description": "Versatile consistency grease grades.",
        "image": "NLGI grease.jpg"
    },
    {
        "id": 11,
        "name": "Mist Lubricants",
        "description": "Airborne lubrication for machinery.",
        "image": "Mist lubricants.jpg"
    },
    {
        "id": 12,
        "name": "Neat Cutting Oil",
        "description": "Undiluted metal-cutting coolant.",
        "image": "Neat cutting oil.jpg"
    },
    {
        "id": 13,
        "name": "Water Soluble Cutting Oil",
        "description": "Dilutable metalworking coolant.",
        "image": "Water soluble cutting oil.jpg"
    },
    {
        "id": 14,
        "name": "Rust Preventive Oil",
        "description": "Corrosion-inhibiting protective coating.",
        "image": "Rust preventive oil.jpg"
    },
    {
        "id": 15,
        "name": "Cleaners",
        "description": "Industrial degreasing/cleaning solutions.",
        "image": "Cleaners.jpg"
    },
    {
        "id": 16,
        "name": "Electrical items",
        "description": "Reliable Power Solutions",
        "image": "Electrical items.jpg"
    },
    {
        "id": 17,
        "name": "Electronics items",
        "description": "Smart Circuit Essentials",
        "image": "Electronics items.jpg"
    },
    {
        "id": 18,
        "name": "Mechanical - drawing based items",
        "description": "Precision-Crafted Mechanical Parts",
        "image": "Mechanical - drawing based items.jpg"
    },
    {
        "id": 19,
        "name": "Instruments",
        "description": "Accurate Testing Tools",
        "image": "Instruments.jpg"
    },
    {
        "id": 20,
        "name": "Fluke meter",
        "description": "Trusted Diagnostic Precision",
        "image": "Fluke meter.jpg"
    },
    {
        "id": 21,
        "name": "Measurement instrument",
        "description": "Precision Measurement Tools",
        "image": "Measurement instrument.jpg"
    },
    {
        "id": 22,
        "name": "Hydraulic jack",
        "description": "Heavy-Duty Lifting Power",
        "image": "Hydraulic jack.jpg"
    },
    {
        "id": 23,
        "name": "Fasteners",
        "description": "High-Strength Fixing Solutions",
        "image": "Fasteners.jpg"
    },
    {
        "id": 24,
        "name": "Bearings",
        "description": "Smooth Motion Components",
        "image": "Bearings.jpg"
    },
    {
        "id": 25,
        "name": "Cables",
        "description": "Durable Wiring Solutions",
        "image": "Cables.jpg"
    },
    {
        "id": 26,
        "name": "Switch and sockets",
        "description": "Safe Electrical Connections",
        "image": "Switch and sockets.jpg"
    },
    {
        "id": 27,
        "name": "Raw material in SS, MS, Brass, Copper",
        "description": "Premium Industrial Raw Materials",
        "image": "Raw material in SS, MS, Brass, Copper.jpg"
    },
    {
        "id": 28,
        "name": "PP box",
        "description": "Durable Plastic Packaging",
        "image": "PP box.jpg"
    },
    {
        "id": 29,
        "name": "Corrugated box",
        "description": "Heavy-Duty Shipping Boxes",
        "image": "Corrugated box.jpg"
    },
    {
        "id": 30,
        "name": "Fabricated trolley",
        "description": "Custom Industrial Mobility",
        "image": "Fabricated trolley.jpg"
    },
    {
        "id": 31,
        "name": "Cutters",
        "description": "Sharp Precision Tools",
        "image": "Cutters.jpg"
    },
    {
        "id": 32,
        "name": "Exhaust, ceiling, wall, and pedestal fan",
        "description": "Efficient Industrial Ventilation",
        "image": "Exhaust, ceiling, wall, and pedestal fan.jpg"
    },
    {
        "id": 33,
        "name": "Louvers",
        "description": "Airflow Control Panels",
        "image": "Louvers.jpg"
    },
    {
        "id": 34,
        "name": "Fire Ex Fans",
        "description": "Emergency Smoke Extraction",
        "image": "Fire Ex Fans.jpg"
    },
    {
        "id": 35,
        "name": "Axial fans",
        "description": "High-Performance Cooling Fans",
        "image": "Axial fans.jpg"
    },
    {
        "id": 36,
        "name": "Fire fighting equipment and spares",
        "description": "Complete Fire Safety Gear",
        "image": "Fire fighting equipment and spares.jpg"
    },
    {
        "id": 37,
        "name": "Weighing machine",
        "description": "Precision Weight Solutions",
        "image": "Weighing machine.jpg"
    },
    {
        "id": 38,
        "name": "Bharat Bijlee",
        "description": "Trusted Industrial Motors",
        "image": "Bharat Bijlee.jpg"
    },
    {
        "id": 39,
        "name": "Crompton",
        "description": "Performance-Driven Power Systems",
        "image": "Crompton.jpg"
    },
    {
        "id": 40,
        "name": "Havells and LHP make motors",
        "description": "Reliable Branded Motors",
        "image": "Havells and LHP make motors.jpg"
    }
];

function renderProducts(products) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
        <div class="product-card bg-gray-900 text-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 border border-[#ccad43]">
            <img src="images/${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded mb-3 transform transition-transform duration-300 hover:scale-105">
            <h3 class="text-lg font-bold text-[#ccad43] mb-2">${product.name}</h3>
            <p class="text-sm text-gray-400 mb-2">${product.description}</p>
            <button class="add-to-cart bg-[#ccad43] text-black px-4 py-2 rounded font-semibold shadow hover:bg-yellow-400 transition duration-300"
                    data-id="${product.id}">
              Add to Enquiry List
            </button>
        </div>
        `;
    });

    setupAddToCart(); // Re-attach event listeners after rendering
}



document.addEventListener("DOMContentLoaded", () => {
    console.log("📦 Products loaded:", products.length);
    renderProducts(products);
    setupSearch(products);
});
function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(item => item.id === product.id);
    if (!exists) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        showNotification('Added to enquiry list'); // 👈 this line is crucial
    }

    updateCartDisplay(); // 👈 this MUST be called here
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCount = document.getElementById("cartCount");
    if (cartCount) cartCount.textContent = cart.length;
}

function setupAddToCart() {
    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", () => {
            const id = parseInt(button.dataset.id);
            const product = products.find(p => p.id === id);
            if (product) addToCart(product);
        });
    });
}
document.addEventListener("DOMContentLoaded", () => {
    console.log("📦 Products loaded:", products.length);
    renderProducts(products);
    setupAddToCart(); // ✅ THIS IS MISSING
    setupSearch(products);
    updateCartDisplay();
});



function showNotification(message) {
    const notification = document.getElementById("customNotification");
    const textSpan = document.getElementById("customNotificationText");
    if (!notification || !textSpan) return;

    textSpan.textContent = message;
    notification.classList.remove("hidden");
    notification.style.display = "flex";

    gsap.fromTo(notification,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
    );

    // Auto-hide after 2s unless manually closed
    clearTimeout(notification._timeout);
    notification._timeout = setTimeout(() => hideNotification(), 2000);
}
function hideNotification() {
    const notification = document.getElementById("customNotification");
    if (!notification) return;

    gsap.to(notification, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
            notification.classList.add("hidden");
            notification.style.display = "none";
            notification.style.opacity = "";
            notification.style.transform = "";
        }
    });
}
function setupSearch(products) {
    const input = document.getElementById("searchInput");
    const notFound = document.getElementById("notFoundMessage");

    input.addEventListener("input", () => {
        const term = input.value.toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );

        renderProducts(filtered);

        // Show or hide the "Not Found" message + button
        if (filtered.length === 0) {
            notFound.classList.remove("hidden");
        } else {
            notFound.classList.add("hidden");
        }
    });
}
gsap.to("#loginCard", {
    scale: 1,
    opacity: 1,
    duration: 0.8,
    ease: "back.out(1.7)"
});


function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();

    // ✅ Update Firebase
    if (currentUser) {
        firebase.database().ref("carts/" + currentUser.uid).set(cart);
    }
}
function showNotification(message) {
    const notification = document.getElementById("customNotification");
    const textSpan = document.getElementById("customNotificationText");
    if (!notification || !textSpan) return;

    textSpan.textContent = message;
    notification.classList.remove("hidden");
    notification.style.display = "flex";

    gsap.fromTo(notification,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
    );

    clearTimeout(notification._timeout);
    notification._timeout = setTimeout(() => hideNotification(), 2000);
}

function hideNotification() {
    const notification = document.getElementById("customNotification");
    if (!notification) return;

    gsap.to(notification, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
            notification.classList.add("hidden");
            notification.style.display = "none";
        }
    });
}
function showNotification(message) {
    const notification = document.getElementById("customNotification");
    const textSpan = document.getElementById("customNotificationText");
    if (!notification || !textSpan) return;

    textSpan.textContent = message;
    notification.classList.remove("hidden");
    notification.style.display = "flex";

    gsap.fromTo(notification,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
    );

    clearTimeout(notification._timeout);
    notification._timeout = setTimeout(() => hideNotification(), 2000);
}

function hideNotification() {
    const notification = document.getElementById("customNotification");
    if (!notification) return;

    gsap.to(notification, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
            notification.classList.add("hidden");
            notification.style.display = "none";
        }
    });
}
