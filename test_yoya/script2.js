const products = [
  {
    id: 1,
    name: "Cover",
    price: 250,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-16 at 03.46.38_2ef51c6f.jpg"
  },
  {
    id: 2,
    name: "Blouse",
    price: 400,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-16 at 03.46.25_38e41b1d.jpg"
  },
  {
    id: 3,
    name: "Mini Bag",
    price: 300,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-16 at 03.35.06_b9ec7751.jpg"
  },
  {
    id: 4,
    name: "Blouse",
    price: 255,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-14 at 04.36.43_0074e747.jpg"
  },
  {
    id: 5,
    name: "Shoes",
    price: 700,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-14 at 04.36.42_42dbc2ec.jpg"
  },
  {
    id: 6,
    name: "Bag",
    price: 500,
    image: "../test_yoya/Store_images/WhatsApp Image 2025-06-14 at 04.36.41_4a44e5b8.jpg"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('products')) {
    renderProducts();
  } else if (document.getElementById('cart-items')) {
    renderCart();
    const confirmButton = document.getElementById('confirm-btn');
    if (confirmButton) {
      confirmButton.addEventListener('click', confirmCart);
    }
  }

  // Hamburger functionality
  const hamburger = document.querySelector('.hamburger');
  const navItems = document.querySelector('.nav-items');
  if (hamburger && navItems) {
    hamburger.addEventListener('click', () => {
      navItems.classList.toggle('active');
    });

    // Close nav when clicking a link
    navItems.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navItems.classList.remove('active');
      });
    });
  }
});

function renderProducts() {
  const productsContainer = document.getElementById('products');
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <div class="price">$${product.price.toFixed(2)}</div>
      <button onclick="addToCart(${product.id})">Add to Cart</button>`;

    productsContainer.appendChild(card);
  });
}

function addToCart(id) {
  const selected = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    selected.quantity = 1;
    cart.push(selected);
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  
  // Create and display notification
  const notification = document.createElement('div');
  notification.className = 'cart-notification success';
  notification.textContent = `${selected.name} added to cart!`;
  
  document.body.appendChild(notification);
  
  // Fade in
  setTimeout(() => {
    notification.style.opacity = '1';
  }, 100);
  
  // Fade out and remove after 2 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 2000);
  
  if (document.getElementById('cart-items')) {
    renderCart();
  }
}

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const totalDisplay = document.getElementById('total');
  const confirmButton = document.getElementById('confirm-btn');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cartItemsContainer.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    totalDisplay.innerText = 'Total: $0.00';
    confirmButton.style.display = 'none';
    return;
  }

  cart.forEach(item => {
    const itemTotal = item.price * (item.quantity || 1);
    total += itemTotal;

    const itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item');

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h3>${item.name} x${item.quantity || 1}</h3>
        <p>Price: $${itemTotal.toFixed(2)}</p>
      </div>`;

    cartItemsContainer.appendChild(itemDiv);
  });

  totalDisplay.innerText = `Total: $${total.toFixed(2)}`;
  confirmButton.style.display = 'block';
}

function confirmCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification error';
    notification.textContent = 'The cart is empty.';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 2000);
    return;
  }

  // Direct confirmation without prompt
  const notification = document.createElement('div');
  notification.className = 'cart-notification success';
  notification.textContent = '✅ Order confirmed!';
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '1';
  }, 100);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 2000);
  
  localStorage.removeItem('cart');
  const cartItemsContainer = document.getElementById('cart-items');
  cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
  const totalDisplay = document.getElementById('total');
  totalDisplay.innerText = 'Total: $0.00';
  const confirmButton = document.getElementById('confirm-btn');
  confirmButton.style.display = 'none';
}