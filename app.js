const firebaseConfig = {
  apiKey: "AIzaSyD2TyCWATo6n-r4t_aELfQ4el5OHx_T7P8",
  authDomain: "my-auth-app-277dc.firebaseapp.com",
  projectId: "my-auth-app-277dc",
  storageBucket: "my-auth-app-277dc.firebasestorage.app",
  messagingSenderId: "713591892002",
  appId: "1:713591892002:web:fe277991517fc68999c27b",
  measurementId: "G-3ELT4J5VM5"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function signup() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("signupForm").classList.add("active");

  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  auth.createUserWithEmailAndPassword(email, password)
    .then((cred) => {
      document.getElementById("status").innerText = "Signup successful: " + cred.user.email;
    })
    .catch((err) => {
      document.getElementById("status").innerText = "Error: " + err.message;
    });
}

function signin() {
  document.getElementById("signupForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  auth.signInWithEmailAndPassword(email, password)
    .then((cred) => {
      document.getElementById("status").innerText = "Login successful: " + cred.user.email;
    })
    .catch((err) => {
      document.getElementById("status").innerText = "Error: " + err.message;
    });
}

function logout() {
  auth.signOut().then(() => {
    document.getElementById("status").innerText = "Logged out";
  });
}

auth.onAuthStateChanged((user) => {
  if (user) {
    console.log("Logged in as:", user.email);
  } else {
    console.log("No user logged in");
  }
});