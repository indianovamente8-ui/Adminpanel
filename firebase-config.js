// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {

};

apiKey: "AIzaSyBDdydGbuU9r_ve4nFFFXT1XraV_ZNH1-M",

authDomain: "app-store-64f9d.firebaseapp.com",

databaseURL: "https://app-store-64f9d-default-rtdb.firebaseio.com",

projectId: "app-store-64f9d",

storageBucket: "app-store-64f9d.firebasestorage.app",

messagingSenderId: "796498097693",

appId: "1:796498097693:web:481ecb98f3165de83cb8f4",

measurementId: "G-BMWR82FTC2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };