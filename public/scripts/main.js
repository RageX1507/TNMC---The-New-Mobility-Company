document.addEventListener("DOMContentLoaded", () => {
    // Initialize GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Count-up Animation
    const countEl = document.getElementById("countup");
    const target = parseInt(countEl.dataset.count, 10);
    let count = { value: 0 };
    let navInstance = null;
    let isHidden = false;

    // Navbar Management
    const mainHeading = document.querySelector('h1.text-4xl');
    mainHeading.id = 'main-heading';

    gsap.to(count, {
        value: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => countEl.textContent = Math.floor(count.value),
        onComplete: () => {
            countEl.textContent = target;
            createNavbar();
            setupScrollTrigger();
            setupCardAnimations();
        }
    });

    function createNavbar() {
        if (navInstance) return;

        navInstance = document.createElement("header");
        navInstance.id = "navbar";
        navInstance.className = `
            fixed left-1/2 -translate-x-1/2 top-10
            bg-black/50 text-white backdrop-blur-sm
            rounded-2xl shadow-lg z-50
            flex flex-col items-center px-6 py-4
            w-[90%] max-w-3xl
            opacity-0
        `;

        // Inside createNavbar() function, update the nav HTML:
        navInstance.innerHTML = `
    <div class="text-center">
        <h1 class="text-xl font-bold text-[#D4AF37] tracking-wider uppercase">
            THE NEW MOBILITY COMPANY
        </h1>
    </div>
    <nav class="mt-3 w-full flex justify-center space-x-4 md:space-x-6 text-sm">
        <a href="#home" class="hover:text-[#D4AF37] transition">HOME</a>
        <a href="marketplace.html" target="_blank" class="hover:text-[#D4AF37] transition">SERVICES</a>
        <a href="#clients" class="hover:text-[#D4AF37] transition">CLIENTS</a>
        <a href="contact.html" class="hover:text-[#ccad43]">CONTACT</a>

    </nav>
`;
        // Add this inside createNavbar() after appending navInstance:
        const navLinks = navInstance.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        document.body.appendChild(navInstance);

        gsap.to(navInstance, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    }

    function setupScrollTrigger() {
        // Navbar Scroll Behavior
        ScrollTrigger.create({
            trigger: "#main-heading",
            start: `top ${navInstance.offsetHeight + 20}px`,
            end: "bottom top",
            onEnter: ({ direction }) => {
                if (!isHidden) {
                    gsap.to(navInstance, {
                        opacity: 0,
                        y: -50,
                        duration: 0.3,
                        ease: "power2.in",
                        onComplete: () => isHidden = true
                    });
                }
            },
            onLeaveBack: ({ direction }) => {
                if (isHidden) {
                    gsap.to(navInstance, {
                        opacity: 1,
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out",
                        onStart: () => isHidden = false
                    });
                }
            }
        });

        // Top Scroll Detection
        ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: "max",
            onUpdate: ({ direction, scroll }) => {
                if (direction === -1 && scroll() < 100 && isHidden) {
                    gsap.to(navInstance, {
                        opacity: 1,
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out",
                        onStart: () => isHidden = false
                    });
                }
            }
        });
    }

    function setupCardAnimations() {
        // Card Animations
        gsap.utils.toArray(".bg-[#1A1A1A]").forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%"
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: i * 0.2,
                ease: "power2.out"
            });
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.querySelector('.custom-cursor');
    const cursorInner = document.querySelector('.cursor-inner');
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let isHovering = false;

    // Initial cursor state
    gsap.set(cursor, { opacity: 0 });

    // Wait for page load to show cursor
    window.addEventListener('load', () => {
        gsap.to(cursor, { opacity: 1, duration: 0.5 });
    });

    // Mouse move listener
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor movement
    gsap.ticker.add(() => {
        const dt = 1 - Math.pow(0.95, gsap.ticker.deltaRatio());
        cursorX += (mouseX - cursorX) * dt;
        cursorY += (mouseY - cursorY) * dt;

        gsap.set(cursor, {
            x: cursorX,
            y: cursorY
        });
    });

    // Hover effects
    document.querySelectorAll('a, button, .cta').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-active');
            gsap.to(cursor, {
                scale: 1.2,
                duration: 0.3
            });
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-active');
            gsap.to(cursor, {
                scale: 1,
                duration: 0.3
            });
        });
    });

    // Click animation
    document.addEventListener('mousedown', () => {
        cursorInner.classList.add('cursor-click');
    });

    document.addEventListener('mouseup', () => {
        cursorInner.classList.remove('cursor-click');
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        gsap.to(cursor, { opacity: 0, duration: 0.3 });
    });

    document.addEventListener('mouseenter', () => {
        gsap.to(cursor, { opacity: 1, duration: 0.3 });
    });
});
// Initialize EmailJS (Replace with your credentials)
(function () {
    emailjs.init('newmobilitee54@gmail.com');
})();

// Modal functions
function openModal() {
    document.getElementById('contactModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('contactModal').classList.add('hidden');
}

// Update your existing CTA button
document.querySelector('.cta.bg-\\[\\#D4AF37\\]').addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
});

// Form submission handler
document.getElementById('procurementForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    fetch("https://script.google.com/macros/s/AKfycbxaCQUMWSLhWNpJBezY9x5xG6YkbWp0atXqNWhWmA0zhFpTq0-d7mEzxg7KdfgAqPBl/exec", {
        method: "POST",
        body: formData
    })
        .then(res => res.text())
        .then(res => {
            if (res === "Success") {
                showPopup("Thank youfor reaching out!<br>Your request has been submitted.<br>We will get back to you shortly...");

                form.reset();
                closeModal();
            } else {
                alert("Error submitting request. Please try again.");
            }
        })
        .catch(err => {
            console.error("Form submission error:", err);
            alert("Something went wrong.");
        });
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

gsap.from("footer", {
    duration: 1.2,
    y: 100,
    opacity: 0,
    ease: "power3.out"
});
gsap.from("footer div", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
});
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "YOUR_DB_URL",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID"
};
firebase.initializeApp(firebaseConfig);
function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log("Signed in as", user.email);
            showMarketplace(user.uid);
        })
        .catch((error) => {
            alert("Sign-in failed: " + error.message);
        });
}

function showMarketplace(uid) {
    document.getElementById("login-section").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");

    loadUserData(uid);
}

function loadUserData(uid) {
    // Load cart
    firebase.database().ref("carts/" + uid).once("value").then(snapshot => {
        const cart = snapshot.val() || [];
        localStorage.setItem("cart", JSON.stringify(cart));
    });

    // Load enquiries
    firebase.database().ref("enquiries/" + uid).once("value").then(snapshot => {
        const enquiries = snapshot.val() || [];
        localStorage.setItem("enquiries", JSON.stringify(enquiries));
    });
}

firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        showMarketplace(user.uid);
    }
});
function showPopup(message) {
    // Show centered popup (as before)
    const popup = document.createElement('div');
    popup.innerHTML = `
        <div style="
            position: fixed;
            top: 70%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: #1a1a1a;
            color: #fff;
            padding: 1.5rem 2rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.5);
            font-size: 1rem;
            z-index: 1000;
            text-align: center;
        ">
            <strong>${message}</strong>
        </div>
    `;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 5000);

    // Also show inline message below CTA button
    const inlineMsg = document.getElementById("formSuccessMessage");
    if (inlineMsg) {
        inlineMsg.classList.remove("hidden");
        gsap.fromTo(inlineMsg, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 });

        // Optionally auto-hide after delay:
        setTimeout(() => {
            gsap.to(inlineMsg, { opacity: 0, y: -10, duration: 0.4, onComplete: () => inlineMsg.classList.add("hidden") });
        }, 7000);
    }
}

