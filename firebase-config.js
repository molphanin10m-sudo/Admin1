import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyB2ItYRiBvSQf2vhaSO196_tH5nguR_P8I",
  authDomain: "snashi-mods.firebasestorageapp.com",
  databaseURL: "https://snashi-mods-default-rtdb.firebaseio.com",
  projectId: "snashi-mods",
  storageBucket: "snashi-mods.firebasestorage.app",
  messagingSenderId: "818854195271",
  appId: "1:818854195271:android:76a8ec5a692ddaa1c28162",
  measurementId: "G-L9ZMF6BCJ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };