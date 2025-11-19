import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 আপনার Firebase Config বসিয়ে দিন
const firebaseConfig = {
    apiKey: "YOUR_KEY",
    authDomain: "YOUR_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_BUCKET",
    messagingSenderId: "YOUR_SENDER",
    appId: "YOUR_APP_ID"
};

// Firebase Init
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const baseImgur = "https://i.imgur.com/";

// ✔ Add Product Button
document.getElementById("addBtn").addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();
    let img = document.getElementById("img").value.trim();

    if (!name || !price || !img) {
        alert("সব ঘর পূরণ করুন!");
        return;
    }

    // Auto Image URL
    if (!img.startsWith("http")) {
        img = baseImgur + img;
    }

    await addDoc(collection(db, "products"), {
        name,
        price,
        image: img
    });

    alert("Product Added!");
    loadProducts();
});

// ✔ Load Product List
async function loadProducts() {
    const listDiv = document.getElementById("productList");
    listDiv.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "products"));
    querySnapshot.forEach(doc => {
        const p = doc.data();
        listDiv.innerHTML += `
            <div>
                <b>${p.name}</b><br>
                Price: ${p.price}<br>
                <img src="${p.image}" width="120">
            </div>
        `;
    });
}

// Load products on page start
loadProducts();