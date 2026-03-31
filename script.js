const mobiles = [
{
id:1,
name:"iPhone 15 Pro Max",
price:1199,
img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569"
},
{
id:2,
name:"Samsung Galaxy S24 Ultra",
price:1099,
img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
},
{
id:3,
name:"Xiaomi 14 Pro",
price:899,
img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},
{
id:4,
name:"iPhone 14 Pro",
price:999,
img:"https://images.unsplash.com/photo-1678911820864-e466e8c3e7a2"
},
{
id:5,
name:"Samsung Z Fold 5",
price:1399,
img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97"
},
{
id:6,
name:"Google Pixel 8 Pro",
price:999,
img:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5"
},
{
id:7,
name:"iPhone 13 Pro",
price:899,
img:"https://images.unsplash.com/photo-1605236453806-6ff36851218e"
},
{
id:8,
name:"Samsung A55",
price:599,
img:"https://images.unsplash.com/photo-1580910051074-3eb694886505"
}
];

const products = document.getElementById("products");

if(products){
mobiles.forEach(phone=>{
products.innerHTML += `
<div class="card">
<span class="badge">NEW</span>
<img src="${phone.img}">
<h3>${phone.name}</h3>
<p>$${phone.price}</p>
<button onclick="addToCart(${phone.id})">Add to Cart</button>
<button onclick="addToWishlist(${phone.id})">Wishlist</button>
</div>
`;
});
}

function addToCart(id){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const product = mobiles.find(item=>item.id===id);
cart.push(product);
localStorage.setItem("cart", JSON.stringify(cart));
alert("Added to cart");
}

function addToWishlist(id){
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const product = mobiles.find(item=>item.id===id);
wishlist.push(product);
localStorage.setItem("wishlist", JSON.stringify(wishlist));
alert("Added to wishlist");
}