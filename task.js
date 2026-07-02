const container = document.querySelector("#productsContainer");

fetch("https://fakestoreapi.com/products?limit=12")
  .then((response) => response.json())
  .then((data) => {
    container.innerHTML = "";
    
    data.forEach(product => {
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");
        
        const optimizedPrice = Math.round(product.price * 55).toLocaleString();
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title.substring(0, 38)}...</h3>
            <div class="price-tag">
                <span class="new-price">${optimizedPrice} EGP</span>
            </div>
            <a href="#" class="btn add" onclick="event.preventDefault(); alert('Product successfully selected.');">View Details</a>
        `;
        container.appendChild(productCard);
    });
  })
  .catch(err => {
    container.innerHTML = "<p class='loading-text'>Unable to sync with the product repository.</p>";
    console.error(err);
  });