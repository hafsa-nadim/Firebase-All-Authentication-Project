// 1) Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  GoogleAuthProvider,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// 2) Your Firebase config
  const firebaseConfig = {
    apiKey: "AIzaSyAY-GjovXo-F2E338P-JErosYa7xF7LAFk",
    authDomain: "continue-with-anonymus.firebaseapp.com",
    projectId: "continue-with-anonymus",
    storageBucket: "continue-with-anonymus.firebasestorage.app",
    messagingSenderId: "318725536536",
    appId: "1:318725536536:web:c9a64a575de22dc9eabc6d",
    measurementId: "G-PKMG205VVY"
  };

// 3) Init Firebase
const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// 4) Get inputs + buttons
const usernameInput = document.getElementById("username");
const emailInput    = document.getElementById("email");
const passwordInput = document.getElementById("password");

const signupBtn = document.getElementById("signupBtn");
const loginBtn  = document.getElementById("loginBtn");
const googleBtn = document.getElementById("googleBtn");
const guestBtn  = document.getElementById("guestBtn");

// 5) SIGN UP (email + password)
signupBtn.onclick = () => {
  const username = usernameInput.value.trim();
  const email    = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    alert("Enter email and password.");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then((cred) => {
      if (username) {
        updateProfile(cred.user, { displayName: username });
      }
      alert("Signup successful!");
      console.log("User:", cred.user);
    })
    .catch((err) => {
      console.log(err);
      alert(err.message);
    });
};

// 6) LOGIN (email + password)
loginBtn.onclick = () => {
  const email    = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    alert("Enter email and password.");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then((cred) => {
      alert("Login successful!");
      console.log("User:", cred.user);
    })
    .catch((err) => {
      console.log(err);
      alert(err.message);
    });
};

// 7) CONTINUE WITH GOOGLE
googleBtn.onclick = () => {
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      const user = result.user;
      alert("Welcome " + (user.displayName || "Google user") + "!");
      console.log("Google user:", user);
    })
    .catch((err) => {
      console.log(err);
      alert(err.message);
    });
};

// 8) GUEST MODE (ANONYMOUS)
guestBtn.onclick = () => {
  signInAnonymously(auth)
    .then((cred) => {
      alert("You are now in Guest Mode.");
      console.log("Guest user:", cred.user);
    })
    .catch((err) => {
      console.log(err);
      alert(err.message);
    });
};
