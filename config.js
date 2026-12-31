import { initializeApp } from "https://gstatic.com";
import { getDatabase, ref, get, child } from "https://gstatic.com";

window.NM_ADMIN_CONFIG = {
  owner: "Max-Perry-Worm",
  publicRepo: "nucularmeatball",
  adminRepo: "nuclearmeatball-admin",
  branch: "main",
  token: null
};

const firebaseConfig = {
    apiKey: "AIzaSyBBpvbPgHt12fC5c5o7VjrqmQuyIXBf7dg",
    authDomain: "meatball-2d006.firebaseapp.com",
    projectId: "meatball-2d006",
    storageBucket: "meatball-2d006.firebasestorage.app",
    messagingSenderId: "807804795007",
    appId: "1:807804795007:web:e0e45012f6ca7b42aa674a",
    measurementId: "G-BPZ02D3PWP"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.NM_CONFIG_READY = (async () => {
  try {
    const snapshot = await get(child(ref(db), "secrets/token")); // Path: secrets/token
    if (snapshot.exists()) {
      window.NM_ADMIN_CONFIG.token = snapshot.val();
    } else {
      console.error("No token found in Realtime Database.");
    }
  } catch (error) {
    console.error("Failed to fetch token from Firebase:", error);
  }
  return window.NM_ADMIN_CONFIG;
})();
