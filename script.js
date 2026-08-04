// =====================================================
// FIREBASE IMPORTS
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// =====================================================
// FIREBASE CONFIG
// =====================================================

const firebaseConfig = {
    apiKey: "AIzaSyAjsx4TphI7trGsLtyXPZTYbCHPNKwbLG0",
    authDomain: "dream-drive-website.firebaseapp.com",
    projectId: "dream-drive-website",
    storageBucket: "dream-drive-website.firebasestorage.app",
    messagingSenderId: "581659519581",
    appId: "1:581659519581:web:32cea130349b5703e3bbb4"
};


// =====================================================
// INITIALIZE FIREBASE
// =====================================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// =====================================================
// HTML ELEMENTS
// =====================================================

const authPage = document.getElementById("auth-page");
const mainWebsite = document.getElementById("main-website");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginMessage = document.getElementById("loginMessage");
const signupMessage = document.getElementById("signupMessage");

const loginSection = document.getElementById("login-section");
const signupSection = document.getElementById("signup-section");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");


// =====================================================
// LOGIN / SIGNUP SWITCH
// =====================================================

if (showSignup) {

    showSignup.addEventListener("click", () => {

        loginSection.style.display = "none";
        signupSection.style.display = "block";

        loginMessage.textContent = "";

    });

}


if (showLogin) {

    showLogin.addEventListener("click", () => {

        signupSection.style.display = "none";
        loginSection.style.display = "block";

        signupMessage.textContent = "";

    });

}


// =====================================================
// SIGN UP
// =====================================================

if (signupForm) {

    signupForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name =
            document.getElementById("signupName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        signupMessage.textContent = "Creating account...";

        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            signupMessage.textContent =
                "Account created successfully!";

            signupForm.reset();

        }

        catch (error) {

            console.error("SIGN UP ERROR:", error);

            signupMessage.textContent =
                getFirebaseError(error.code);

        }

    });

}


// =====================================================
// LOGIN
// =====================================================

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        loginMessage.textContent = "Logging in...";

        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            loginMessage.textContent = "";

        }

        catch (error) {

            console.error("LOGIN ERROR:", error);

            loginMessage.textContent =
                getFirebaseError(error.code);

        }

    });

}


// =====================================================
// FIREBASE ERROR
// =====================================================

function getFirebaseError(errorCode) {

    switch (errorCode) {

        case "auth/invalid-credential":
            return "Incorrect email or password.";

        case "auth/user-not-found":
            return "No account found with this email.";

        case "auth/wrong-password":
            return "Incorrect password.";

        case "auth/invalid-email":
            return "Please enter a valid email address.";

        case "auth/email-already-in-use":
            return "This email is already registered. Please login.";

        case "auth/weak-password":
            return "Password must contain at least 6 characters.";

        case "auth/too-many-requests":
            return "Too many attempts. Please try again later.";

        case "auth/network-request-failed":
            return "Network error. Check your internet connection.";

        default:
            return "Something went wrong. Please try again.";

    }

}


// =====================================================
// AUTH STATE
// =====================================================

onAuthStateChanged(auth, (user) => {

    if (user) {

        authPage.style.display = "none";
        mainWebsite.style.display = "block";

        userName.textContent =
            user.displayName || user.email;

    }

    else {

        authPage.style.display = "flex";
        mainWebsite.style.display = "none";

    }

});


// =====================================================
// LOGOUT
// =====================================================

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        try {

            await signOut(auth);

        }

        catch (error) {

            console.error("LOGOUT ERROR:", error);

        }

    });

}


// =====================================================
// CAR DATA
// 6 CARS × 4 COLOURS = 24 LOCAL IMAGES
// =====================================================

const carData = {

    "BMW X5": {

        colors: {

            "Black": "images/bmw black.jpeg",
            "White": "images/bmw white.avif",
            "Blue": "images/bmw blue.jpeg",
            "Grey": "images/bmw grey 1.jpg"

        },

        types: [

            {
                name: "xDrive40i",
                price: "₹95,00,000"
            },

            {
                name: "xDrive30d",
                price: "₹1,00,00,000"
            },

            {
                name: "M Sport",
                price: "₹1,10,00,000"
            }

        ]

    },


    "Mercedes-Benz C-Class": {

        colors: {

            "Black": "images/benz black.jpeg",
            "White": "images/benz white.jpeg",
            "Silver": "images/benz silver.jpeg",
            "Blue": "images/benz blue.jpeg"

        },

        types: [

            {
                name: "C 200",
                price: "₹70,00,000"
            },

            {
                name: "C 220d",
                price: "₹75,00,000"
            },

            {
                name: "AMG C-Class",
                price: "₹85,00,000"
            }

        ]

    },


    "Porsche 911": {

        colors: {

            "Black": "images/pors black.jpeg",
            "White": "images/pors white.jpeg",
            "Red": "images/pors red.jpeg",
            "Yellow": "images/pors yellow.jpeg"

        },

        types: [

            {
                name: "Carrera",
                price: "₹1,80,00,000"
            },

            {
                name: "Carrera S",
                price: "₹2,00,00,000"
            },

            {
                name: "Turbo S",
                price: "₹2,50,00,000"
            }

        ]

    },


    "Audi Q7": {

        colors: {

            "Black": "images/audi black.jpeg",
            "White": "images/audi white.jpeg",
            "Grey": "images/audi grey.jpeg",
            "Blue": "images/audi blue.jpeg"

        },

        types: [

            {
                name: "Premium Plus",
                price: "₹90,00,000"
            },

            {
                name: "Technology",
                price: "₹1,00,00,000"
            },

            {
                name: "S Line",
                price: "₹1,10,00,000"
            }

        ]

    },


    "Range Rover Sport": {

        colors: {

            "Black": "images/range black.avif",
            "White": "images/range white.jpg",
            "Grey": "images/range grey.jpeg",
            "Green": "images/range green.jpeg"

        },

        types: [

            {
                name: "Dynamic SE",
                price: "₹1,70,00,000"
            },

            {
                name: "Dynamic HSE",
                price: "₹1,90,00,000"
            },

            {
                name: "Autobiography",
                price: "₹2,20,00,000"
            }

        ]

    },


    "Tesla Model S": {

        colors: {

            "Black": "images/tesla black.avif",
            "White": "images/tesla white.jpeg",
            "Red": "images/tesla red.jpeg",
            "Blue": "images/tesla blue.jpeg"

        },

        types: [

            {
                name: "Long Range",
                price: "₹1,20,00,000"
            },

            {
                name: "Plaid",
                price: "₹1,40,00,000"
            },

            {
                name: "Plaid+",
                price: "₹1,50,00,000"
            }

        ]

    }

};


// =====================================================
// SELECTED VALUES
// =====================================================

let selectedCar = "";
let selectedColor = "";
let selectedType = "";
let selectedPrice = "";


// =====================================================
// OPEN CAR
// =====================================================

window.openCar = function (carName) {

    const car = carData[carName];

    if (!car) {

        console.error("Car not found:", carName);

        return;

    }

    selectedCar = carName;

    const colors = Object.keys(car.colors);

    selectedColor = colors[0];

    selectedType = car.types[0].name;
    selectedPrice = car.types[0].price;


    // Heading

    const selectedCarName =
        document.getElementById("selectedCarName");

    const variantCarTitle =
        document.getElementById("variantCarTitle");


    if (selectedCarName) {
        selectedCarName.textContent = carName;
    }


    if (variantCarTitle) {
        variantCarTitle.textContent = carName;
    }


    // Show first colour image

    const variantImage =
        document.getElementById("variantImage");


    if (variantImage) {

        variantImage.src =
            car.colors[selectedColor];

        variantImage.alt =
            `${carName} ${selectedColor}`;

    }


    // Create colour buttons

    createColorButtons(car.colors);


    // Create type buttons

    createTypeButtons(car.types);


    // Update everything

    updateSummary();


    // Scroll

    const variants =
        document.getElementById("variants");

    if (variants) {

        variants.scrollIntoView({
            behavior: "smooth"
        });

    }

};


// =====================================================
// CREATE COLOUR BUTTONS
// =====================================================

function createColorButtons(colors) {

    const colorOptions =
        document.getElementById("colorOptions");

    if (!colorOptions) return;


    colorOptions.innerHTML = "";


    Object.entries(colors).forEach(
        ([color, imagePath], index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "color-btn";

            button.textContent = color;


            if (index === 0) {

                button.classList.add("active");

            }


            button.addEventListener("click", () => {

                selectedColor = color;


                // ==========================
                // CHANGE IMAGE
                // ==========================

                const variantImage =
                    document.getElementById("variantImage");


                if (variantImage) {

                    variantImage.src = imagePath;

                    variantImage.alt =
                        `${selectedCar} ${color}`;

                }


                // Active button

                document
                    .querySelectorAll(".color-btn")
                    .forEach(btn => {

                        btn.classList.remove("active");

                    });


                button.classList.add("active");


                updateSummary();

            });


            colorOptions.appendChild(button);

        }
    );

}


// =====================================================
// CREATE TYPE BUTTONS
// =====================================================

function createTypeButtons(types) {

    const typeOptions =
        document.getElementById("typeOptions");

    if (!typeOptions) return;


    typeOptions.innerHTML = "";


    types.forEach((type, index) => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "type-btn";


        button.innerHTML = `
            <strong>${type.name}</strong>
            <span>${type.price}</span>
        `;


        if (index === 0) {

            button.classList.add("active");

        }


        button.addEventListener("click", () => {

            selectedType = type.name;

            selectedPrice = type.price;


            document
                .querySelectorAll(".type-btn")
                .forEach(btn => {

                    btn.classList.remove("active");

                });


            button.classList.add("active");


            updateSummary();

        });


        typeOptions.appendChild(button);

    });

}


// =====================================================
// UPDATE SUMMARY
// =====================================================

function updateSummary() {

    const summaryCar =
        document.getElementById("summaryCar");

    const summaryColor =
        document.getElementById("summaryColor");

    const summaryType =
        document.getElementById("summaryType");

    const summaryPrice =
        document.getElementById("summaryPrice");


    if (summaryCar) {

        summaryCar.textContent =
            selectedCar || "-";

    }


    if (summaryColor) {

        summaryColor.textContent =
            selectedColor || "-";

    }


    if (summaryType) {

        summaryType.textContent =
            selectedType || "-";

    }


    if (summaryPrice) {

        summaryPrice.textContent =
            selectedPrice || "-";

    }


    // Order form

    const orderCar =
        document.getElementById("orderCar");

    const orderColor =
        document.getElementById("orderColor");

    const orderType =
        document.getElementById("orderType");


    if (orderCar) {

        orderCar.value =
            selectedCar;

    }


    if (orderColor) {

        orderColor.value =
            selectedColor;

    }


    if (orderType) {

        orderType.value =
            selectedType;

    }

}


// =====================================================
// ORDER THIS CAR
// =====================================================

const variantOrderBtn =
    document.getElementById("variantOrderBtn");


if (variantOrderBtn) {

    variantOrderBtn.addEventListener("click", () => {

        if (!selectedCar) {

            alert("Please select a car first.");

            return;

        }


        updateSummary();


        const order =
            document.getElementById("order");


        if (order) {

            order.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// =====================================================
// SEARCH
// =====================================================

const carSearch =
    document.getElementById("carSearch");


if (carSearch) {

    carSearch.addEventListener("input", () => {

        const searchText =
            carSearch.value.toLowerCase().trim();


        const carCards =
            document.querySelectorAll(".car-card");


        carCards.forEach(card => {

            const carName =
                card.dataset.car.toLowerCase();


            card.style.display =
                carName.includes(searchText)
                    ? ""
                    : "none";

        });

    });

}


// =====================================================
// ORDER FORM
// =====================================================

const orderForm =
    document.getElementById("orderForm");


if (orderForm) {

    orderForm.addEventListener("submit", (e) => {

        // IMPORTANT:
        // FormSubmit must receive the form normally.
        // Do NOT use e.preventDefault() here.

        if (!selectedCar) {

            e.preventDefault();

            const orderMessage =
                document.getElementById("orderMessage");

            if (orderMessage) {

                orderMessage.textContent =
                    "Please select a car before placing your order.";

            }

            return;

        }


        const currentUser = auth.currentUser;


        if (!currentUser) {

            e.preventDefault();

            alert("Please login before placing an order.");

            return;

        }


        // FormSubmit will handle the submission.

        console.log("Order submitted for:", selectedCar);

    });

}


// =====================================================
// PAGE LOADED
// =====================================================

console.log(
    "DreamDrive loaded successfully."
);