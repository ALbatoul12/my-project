// إنشاء المتغيرات
const productList = document.getElementById("product-list");
const favoritesList = document.getElementById("favorites-list");
const favoritesBtn = document.getElementById("favorites-btn");
const backBtn = document.getElementById("back-btn");
const favoritesPage = document.getElementById("favorites-page");

function hideHeader() {
    const header = document.querySelector('header');
    header.classList.add('hidden');
}

function showHeader() {
    const header = document.querySelector('header');
    header.classList.remove('hidden');
}

let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// تحميل المنتجات من FakeStoreAPI
const fetchProducts = async () => {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        products = await response.json();
        renderProducts();
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};

// عرض المنتجات في الصفحة الرئيسية
const renderProducts = () => {
    productList.innerHTML = "";
    products.forEach(product => {
        const productItem = document.createElement("div");
        productItem.classList.add("product-item");

        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <button onclick="addToFavorites(${product.id})">add to favorites</button>
        `;

        productList.appendChild(productItem);
    });
};

// إضافة منتج إلى المفضلة
const addToFavorites = (productId) => {
    const product = products.find(item => item.id === productId);
    if (!favorites.some(item => item.id === productId)) {
        favorites.push(product);
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }
};

// عرض صفحة المفضلة
const showFavorites = () => {
    favoritesPage.style.display = "block";
    productList.style.display = "none";
    renderFavorites();
};

// عرض المنتجات المفضلة
const renderFavorites = () => {
    favoritesList.innerHTML = "";
    favorites.forEach(product => {
        const productItem = document.createElement("div");
        productItem.classList.add("product-item");

        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <button onclick="removeFromFavorites(${product.id})">remove to favorites</button>
        `;

        favoritesList.appendChild(productItem);
    });
};

// إزالة منتج من المفضلة
const removeFromFavorites = (productId) => {
    favorites = favorites.filter(item => item.id !== productId);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorites();
};

// العودة إلى الصفحة الرئيسية
const backToHome = () => {
    favoritesPage.style.display = "none";
    productList.style.display = "flex";
};

// إضافة الأحداث للمفاتيح
favoritesBtn.addEventListener("click", showFavorites);
backBtn.addEventListener("click", backToHome);

// تحميل المنتجات عند تحميل الصفحة
fetchProducts();
