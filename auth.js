import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDn9w3q7Y3_zOULfjcHtN3E711zkw4JJ2Q",
  authDomain: "sura-hash-ai.firebaseapp.com",
  projectId: "sura-hash-ai",
  storageBucket: "sura-hash-ai.firebasestorage.app",
  messagingSenderId: "913479563841",
  appId: "1:913479563841:web:c093bfe3abaa98769f24c0",
  measurementId: "G-E5JSXYNYE2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.suraHashAuth = auth;

onAuthStateChanged(auth, user => {
  window.dispatchEvent(
    new CustomEvent("firebase-auth-ready", {
      detail: { user }
    })
  );
});

window.suraHashLogout = async function () {
  try {
    await signOut(auth);
    sessionStorage.removeItem("nxLogged");
    window.location.href = "index.html";
  } catch (error) {
    alert("Logout failed: " + error.message);
  }
};