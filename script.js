let productsContainer = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    displayProducts(data);
  });

function displayProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach(p => {
    let div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${p.image}" width="100">
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;

    productsContainer.appendChild(div);
  });
}
let cart = [];

function addToCart(id) {
  cart.push(id);
  alert("Added to cart");
}
document.getElementById("search").addEventListener("input", function(e) {
  let value = e.target.value.toLowerCase();

  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      let filtered = data.filter(p => 
        p.title.toLowerCase().includes(value)
      );
      displayProducts(filtered);
    });
});