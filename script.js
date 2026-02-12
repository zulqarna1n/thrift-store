// Basic info
document.getElementById("page-title").innerText = content.storeName;
document.getElementById("logo").src = content.logo;
document.getElementById("store-name").innerText = content.storeName;
document.getElementById("tagline").innerText = content.tagline;
document.getElementById("whatsapp-btn").href = `https://wa.me/${content.contact.whatsapp}`;
document.getElementById("about-text").innerText = content.about;

// Products
const productsList = document.getElementById("products-list");
content.products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product-card";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">${product.price}</p>
  `;
  productsList.appendChild(div);
});

// Contact
document.getElementById("address").innerText = content.contact.address;
document.getElementById("phone").innerText = content.contact.phone;
document.getElementById("email").innerText = content.contact.email;
document.getElementById("map-link").href = content.contact.googleMapLink;

// Social
document.getElementById("facebook").href = content.social.facebook;
document.getElementById("instagram").href = content.social.instagram;
