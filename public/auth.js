const API = 'http://localhost:3000/auth';

async function signup() {
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;

    const res = await fetch(`${API}/signup`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    document.getElementById('status').innerText = data.message || 'Signup complete';
}

async function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const res = await fetch(`${API}/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    document.getElementById('status').innerText = data.message || 'Login complete';
}

async function checkSession() {
    const res = await fetch(`${API}/me`, {
        credentials: 'include'
    });
    const data = await res.json();

    if (data.loggedIn) {
        document.getElementById('status').innerText = `Logged in as ${data.user.username}`;
    } else {
        document.getElementById('status').innerText = 'Not logged in';
    }
}

async function logout() {
    const res = await fetch(`${API}/logout`, {
        method: 'POST',
        credentials: 'include'
    });

    const data = await res.json();
    document.getElementById('status').innerText = data.message || 'Logged out';
}

    function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
      .then((result) => {
        const user = result.user;
    console.log("Signed in as", user.email);
    document.getElementById("login-section").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");

    // Optionally: Load saved cart/enquiry for user here
    loadUserData(user.uid);
      })
      .catch((error) => {
        console.error("Login failed", error);
      });
  }

  // Check auth state on page load
  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        document.getElementById("login-section").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");

    // Load cart/enquiry data
    loadUserData(user.uid);
    }
  });

    function loadUserData(uid) {
    // Example: Load cart from Firebase
    const cartRef = firebase.database().ref("carts/" + uid);
    cartRef.once("value", (snapshot) => {
      const cartData = snapshot.val() || [];
    localStorage.setItem("cart", JSON.stringify(cartData));
    });

    const enquiryRef = firebase.database().ref("enquiries/" + uid);
    enquiryRef.once("value", (snapshot) => {
      const enquiries = snapshot.val() || [];
    localStorage.setItem("enquiries", JSON.stringify(enquiries));
    });
  }
