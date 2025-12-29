let cartInfo = [];
const PRICE = 10;
let allMenus = []; 

let currentUser = sessionStorage.getItem("user");

if (!currentUser) {
    alert("Please login first");
    window.location.href = "login.html";
}
function loadFakeData() {

    document.getElementById("user").innerText = currentUser;

    hideAll();

    let menuDiv = document.getElementById("menu-item");
    menuDiv.style.display = "grid";
    menuDiv.innerHTML = "";

    fetch("https://dummyjson.com/recipes")
        .then(res => res.json())
        .then(result => {
            allMenus = result.recipes;   
            renderMenu(allMenus);
        })
        .catch(error => console.log(error));
}
function renderMenu(menus) {

    let menuDiv = document.getElementById("menu-item");
    menuDiv.innerHTML = "";

    menus.forEach(menu => {

        let card = document.createElement("div");
        card.className =
            "bg-white rounded-xl shadow p-4 flex flex-col";

        card.innerHTML = `
            <img src="${menu.image}" 
                 class="h-40 w-full object-fit rounded-lg mb-3"/>

            <h3 class="font-bold text-lg mb-2">${menu.name}</h3>

            <p class="text-gray-500 mb-3">₹${PRICE}</p>

            <button 
                class="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 cursor-pointer"
                onclick='addToCart(${JSON.stringify(menu)})'>
                Add to Cart
            </button>
        `;

        menuDiv.appendChild(card);
    });
}
function addToCart(product) {

    let item = cartInfo.find(cartItem => cartItem.id === product.id);

    if (item) {
        alert("Item already in cart");
        return;
    }

    cartInfo.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: PRICE,
        qty: 1
    });

    alert("Item added to cart");
}
function searchItemData() {

    let searchValue = document.getElementById("mid").value.toLowerCase();

    let filteredMenus = allMenus.filter(menu =>
        menu.name.toLowerCase().includes(searchValue)
    );

    renderMenu(filteredMenus);
}
function showCartData() {

    document.getElementById("menu-item").style.display = "none";

    let cartDiv = document.getElementById("cart-item");
    cartDiv.style.display = "block";
    cartDiv.innerHTML = "";

    if (cartInfo.length === 0) {
        cartDiv.innerHTML = "<p class='text-gray-500'>Your cart is empty</p>";
        return;
    }

    let total = 0;

    cartInfo.forEach((item, index) => {

        let itemTotal = item.qty * item.price;
        total += itemTotal;

        cartDiv.innerHTML += `
            <div class="bg-white p-4 rounded-lg shadow mb-4 flex items-center gap-4">
                
                <img src="${item.image}" 
                     class="w-20 h-20 object-cover rounded"/>

                <div class="flex-1">
                    <h4 class="font-bold">${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>

                <div class="flex items-center gap-3">
                    <button 
                        class="px-2 bg-gray-300 rounded cursor-pointer"
                        onclick="updateQty(${index}, -1)">-</button>

                    <span>${item.qty}</span>

                    <button 
                        class="px-2 bg-gray-300 rounded cursor-pointer"
                        onclick="updateQty(${index}, 1)">+</button>
                </div>

                <div class="font-bold">₹${itemTotal}</div>
            </div>
        `;
    });

    cartDiv.innerHTML += `
        <h3 class="text-xl font-bold mt-4">Total Amount: ₹${total}</h3>
    `;
}
function updateQty(index, change) {

    cartInfo[index].qty += change;

    if (cartInfo[index].qty <= 0) {
        cartInfo.splice(index, 1);
    }

    showCartData();
}
function hideAll() {
    document.getElementById("cart-item").style.display = "none";
}
function logout() {
    sessionStorage.removeItem("user");
    window.location.href = "login.html";
}
