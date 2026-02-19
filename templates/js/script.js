// Sample menu data
const menu = [
  // FOOD ITEMS
  { id: 1, name: "Biryani", price: 250, img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" },
  { id: 2, name: "Karahi", price: 300, img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg" },
  { id: 3, name: "Nihari", price: 280, img: "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg" },
  { id: 4, name: "Tikka", price: 200, img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" },
  { id: 5, name: "Pulao", price: 220, img: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg" },
  { id: 6, name: "Haleem", price: 260, img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" },
  { id: 7, name: "Samosa", price: 50, img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" },
  { id: 8, name: "Seekh Kabab", price: 180, img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" },

  // SOFT DRINKS
  { id: 9, name: "Coca Cola", price: 60, img: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg" },
  { id: 10, name: "Sprite", price: 60, img: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg" },
  { id: 11, name: "Fanta Orange", price: 60, img: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg" },
  { id: 12, name: "7UP", price: 60, img: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg" },
  { id: 13, name: "Lemonade", price: 80, img: "https://images.pexels.com/photos/1615192/pexels-photo-1615192.jpeg" },
  { id: 14, name: "Mango Shake", price: 100, img: "https://images.pexels.com/photos/1166200/pexels-photo-1166200.jpeg" },

  // TEA & COFFEE
  { id: 15, name: "Black Tea", price: 40, img: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg" },
  { id: 16, name: "Green Tea", price: 50, img: "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg" },
  { id: 17, name: "Chai", price: 35, img: "https://images.pexels.com/photos/302900/pexels-photo-302900.jpeg" },
  { id: 18, name: "Coffee", price: 60, img: "https://images.pexels.com/photos/414555/pexels-photo-414555.jpeg" },
  { id: 19, name: "Cappuccino", price: 100, img: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg" },
  { id: 20, name: "Espresso", price: 80, img: "https://images.pexels.com/photos/414555/pexels-photo-414555.jpeg" },

  // HARD DRINKS
  { id: 21, name: "Beer", price: 200, img: "https://images.pexels.com/photos/325576/pexels-photo-325576.jpeg" },
  { id: 22, name: "Whiskey", price: 400, img: "https://images.pexels.com/photos/588392/pexels-photo-588392.jpeg" },
  { id: 23, name: "Vodka", price: 350, img: "https://images.pexels.com/photos/461430/pexels-photo-461430.jpeg" },
  { id: 24, name: "Rum", price: 300, img: "https://images.pexels.com/photos/240256/pexels-photo-240256.jpeg" },
  { id: 25, name: "Wine", price: 500, img: "https://images.pexels.com/photos/140481/pexels-photo-140481.jpeg" }
];


let order = [];
let customItems = JSON.parse(localStorage.getItem('customMenuItems')) || [];
let nextCustomId = parseInt(localStorage.getItem('nextCustomId')) || 100;

// Load menu on page load
document.addEventListener('DOMContentLoaded', function() {
  loadMenu();
  updateCustomItemsList();
  // Close menu when clicking on document
  document.addEventListener('click', function(event) {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
      navMenu.classList.remove('active');
    }
  });
});

// Navigation Functions
function navigateTo(section) {
  const sections = ['homeSection', 'servicesSection', 'aboutSection', 'contactSection'];
  sections.forEach(sec => {
    const element = document.getElementById(sec);
    if (element) {
      element.classList.add('hidden');
    }
  });
  
  const activeSection = document.getElementById(section + 'Section');
  if (activeSection) {
    activeSection.classList.remove('hidden');
  }
  
  // Close hamburger menu on navigation
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.classList.remove('active');
  }
}

function toggleMenu() {
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

// Contact Form Handler
function sendMessage(event) {
  event.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  event.target.reset();
}

function loadMenu() {
  const menuList = document.getElementById('menuList');
  menuList.innerHTML = '';
  
  // Combine default menu and custom items
  const allItems = [...menu, ...customItems];
  
  allItems.forEach(item => {
    const menuRow = document.createElement('div');
    menuRow.className = 'menu-row';
    menuRow.innerHTML = `
      <div class="menu-left">
        <img src="${item.img}" alt="${item.name}" class="menu-img">
        <div>
          <div class="menu-name">${item.name}</div>
          <div class="menu-price">Rs. ${item.price}</div>
        </div>
      </div>
      <button onclick="addToOrder(${item.id})">+</button>
    `;
    menuList.appendChild(menuRow);
  });
}

function addToOrder(id) {
  // Search in both default and custom items
  let item = menu.find(m => m.id === id) || customItems.find(c => c.id === id);
  const existing = order.find(o => o.id === id);
  
  if (existing) {
    existing.qty++;
  } else {
    order.push({ ...item, qty: 1 });
  }
  
  updateOrder();
}

function updateOrder() {
  const orderList = document.getElementById('orderList');
  orderList.innerHTML = '';
  let total = 0;
  
  order.forEach(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    
    const orderItem = document.createElement('div');
    orderItem.className = 'order-item';
    orderItem.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="order-img">
      <span class="order-name">${item.name}</span>
      <div>
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <span>Rs. ${itemTotal}</span>
    `;
    orderList.appendChild(orderItem);
  });
  
  document.getElementById('total').textContent = `Total: Rs. ${total}`;
}

function changeQty(id, change) {
  const item = order.find(o => o.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) order = order.filter(o => o.id !== id);
    updateOrder();
  }
}

function placeOrder() {
  const tableNo = document.getElementById('tableNo').value;
  if (!tableNo) {
    alert('Please enter table number');
    return;
  }
  if (order.length === 0) {
    alert('Please add items to order');
    return;
  }
  
  let total = 0;
  let orderSummary = `Table No: ${tableNo}\n\n`;
  
  order.forEach(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    orderSummary += `${item.name} x${item.qty} = Rs. ${itemTotal}\n`;
  });
  
  orderSummary += `\nTotal: Rs. ${total}`;
  
  // Display images in alert is not possible, so we can show in a div instead
  const orderDiv = document.getElementById('finalOrder');
  orderDiv.innerHTML = `<h3>Order Placed for Table ${tableNo}</h3>`;
  order.forEach(item => {
    orderDiv.innerHTML += `
      <div class="final-item">
        <img src="${item.img}" alt="${item.name}" class="order-img">
        <span>${item.name} x${item.qty} = Rs. ${item.price * item.qty}</span>
      </div>
    `;
  });
  orderDiv.innerHTML += `<h4>Total: Rs. ${total}</h4>`;
  
  clearOrder();
}

function clearOrder() {
  order = [];
  updateOrder();
}

// Dashboard Functions
// Note: Dashboard functions and admin panel functions have been moved to dashboard.js
// This keeps the main script.js focused on the restaurant ordering functionality
