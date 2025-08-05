// firebase.js (CommonJS version for Node.js)

const { initializeApp } = require("firebase/app");
const {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} = require("firebase/auth");

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBEC--ozy10tpr5sx1lVOnW-mf-_swMzik",
  authDomain: "mymoneyproject-23104.firebaseapp.com",
  projectId: "mymoneyproject-23104",
  storageBucket: "mymoneyproject-23104.firebasestorage.app",
  messagingSenderId: "843225573443",
  appId: "1:843225573443:web:b1f8650cf91cf118524cf6",
  measurementId: "G-CHRSPZ49YC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

module.exports = {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
};
