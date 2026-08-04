// =====================================================
// DREAMDRIVE - FIREBASE CONFIGURATION
// =====================================================

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider
} from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    getFirestore
} from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// =====================================================
// FIREBASE CONFIG
// =====================================================

const firebaseConfig = {

    apiKey: "AIzaSyAjsx4TphI7trGsLtyXPZTYbCHPNKwbLG0",

    authDomain:
        "dream-drive-website.firebaseapp.com",

    projectId:
        "dream-drive-website",

    storageBucket:
        "dream-drive-website.firebasestorage.app",

    messagingSenderId:
        "581659519581",

    appId:
        "1:581659519581:web:32cea130349b5703e3bbb4"

};


// =====================================================
// INITIALIZE FIREBASE
// =====================================================

const app = initializeApp(firebaseConfig);


// =====================================================
// FIREBASE AUTHENTICATION
// =====================================================

const auth = getAuth(app);


// =====================================================
// GOOGLE LOGIN
// =====================================================

const googleProvider = new GoogleAuthProvider();


// =====================================================
// FIRESTORE DATABASE
// =====================================================

const db = getFirestore(app);


// =====================================================
// EXPORT
// =====================================================

export {
    app,
    auth,
    googleProvider,
    db
};