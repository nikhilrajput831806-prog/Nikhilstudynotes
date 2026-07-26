import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCGIRxoytGtWMHFvzc1QRH4sIcPn_rKOXI",
  authDomain: "nikhil-study-notes.firebaseapp.com",
  projectId: "nikhil-study-notes",
  storageBucket: "nikhil-study-notes.firebasestorage.app",
  messagingSenderId: "1087080276864",
  appId: "1:1087080276864:web:1f963d9d804eb25d351765"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase Connected");