// Firebase Configuration
// Replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBUiIFwRvxrvkYF7rGnXKTIJvoRkQraRkU",
  authDomain: "wholessales-and-pattibill.firebaseapp.com",
  databaseURL: "https://wholessales-and-pattibill-default-rtdb.firebaseio.com",
  projectId: "wholessales-and-pattibill",
  storageBucket: "wholessales-and-pattibill.firebasestorage.app",
  messagingSenderId: "680348672298",
  appId: "1:680348672298:web:e1aa675584540d25857e53"
};

// Initialize Firebase only if config is valid (for demo purposes we will handle offline gracefully)
let firebaseApp, auth, db;
try {
    if(firebaseConfig.apiKey !== "YOUR_API_KEY") {
        firebaseApp = firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();
        
        // Enable offline persistence
        db.enablePersistence()
          .catch((err) => {
              if (err.code == 'failed-precondition') {
                  console.warn("Multiple tabs open, persistence can only be enabled in one tab at a a time.");
              } else if (err.code == 'unimplemented') {
                  console.warn("The current browser does not support all of the features required to enable persistence");
              }
          });
          
        console.log("Firebase initialized successfully");
    } else {
        console.log("Firebase config missing. Running in DEMO/OFFLINE mode.");
        window.DEMO_MODE = true;
    }
} catch (error) {
    console.error("Firebase initialization error:", error);
    window.DEMO_MODE = true;
}

// Global state
const AppState = {
    user: null,
    settings: {
        printerType: 'thermal',
        thermalSize: '80mm',
        marketType: 'vegetable',
        darkMode: false,
        language: 'en'
    }
};
