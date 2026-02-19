// Dashboard-specific functions
const ADMIN_USERNAME = 'admin123';
const ADMIN_PASSWORD = 'nishan123';

// Check admin authentication on page load
document.addEventListener('DOMContentLoaded', function() {
  checkAdminAccess();
  updateStatistics();
  loadAllMenu();
  updateCustomItemsList();
  
  // Close menu when clicking on document
  document.addEventListener('click', function(event) {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    if (navMenu && hamburger && !navMenu.contains(event.target) && !hamburger.contains(event.target)) {
      navMenu.classList.remove('active');
    }
  });
});

function checkAdminAccess() {
  const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn');
  const dashboardContainer = document.getElementById('dashboardContainer');
  const adminCheckContainer = document.getElementById('adminCheckContainer');

  if (!isAdminLoggedIn) {
    // Show login form
    dashboardContainer.classList.add('hidden');
    adminCheckContainer.innerHTML = `
      <div class="admin-login-container">
        <div class="login-box">
          <h2>🔐 Admin Login Required</h2>
          <p>Please login to access the admin dashboard</p>
          <form onsubmit="handleAdminLogin(event)">
            <div class="form-group">
              <label for="dashUsername">Username:</label>
              <input type="text" id="dashUsername" placeholder="Enter username" required autofocus>
            </div>
            <div class="form-group">
              <label for="dashPassword">Password:</label>
              <input type="password" id="dashPassword" placeholder="Enter password" required>
            </div>
            <button type="submit" class="btn-submit">Login to Dashboard</button>
          </form>
          <p class="login-hint">Demo: username: <strong>admin123</strong> | password: <strong>nishan123</strong></p>
          <a href="index.html" class="back-link">← Back to Home</a>
        </div>
      </div>
    `;
  } else {
    // Show dashboard
    dashboardContainer.classList.remove('hidden');
    adminCheckContainer.innerHTML = '';
  }
}

function handleAdminLogin(event) {
  event.preventDefault();
  const username = document.getElementById('dashUsername').value.trim();
  const password = document.getElementById('dashPassword').value.trim();

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    sessionStorage.setItem('adminLoggedIn', 'true');
    checkAdminAccess();
    alert('Login successful! Welcome to Admin Dashboard.');
  } else {
    alert('Invalid credentials. Please try again.');
    document.getElementById('dashUsername').value = '';
    document.getElementById('dashPassword').value = '';
  }
}

function adminLogout() {
  if (confirm('Are you sure you want to logout?')) {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'index.html';
  }
}

function toggleMenu() {
  const navMenu = document.querySelector('.nav-menu');
  navMenu.classList.toggle('active');
}

// Add menu item function
function addMenuItem(event) {
  event.preventDefault();

  const itemName = document.getElementById('itemName').value.trim();
  const itemPrice = parseInt(document.getElementById('itemPrice').value);
  const itemImg = document.getElementById('itemImg').value.trim();
  const itemCategory = document.getElementById('itemCategory').value;
  const itemDescription = document.getElementById('itemDescription').value.trim();

  if (!itemName || !itemPrice || !itemImg || !itemCategory) {
    alert('Please fill all required fields');
    return;
  }

  const newItem = {
    id: nextCustomId++,
    name: itemName,
    price: itemPrice,
    img: itemImg,
    category: itemCategory,
    description: itemDescription
  };

  customItems.push(newItem);

  // Save to localStorage
  localStorage.setItem('customMenuItems', JSON.stringify(customItems));
  localStorage.setItem('nextCustomId', nextCustomId.toString());

  // Clear form
  event.target.reset();

  // Update displays
  updateStatistics();
  loadAllMenu();
  updateCustomItemsList();

  alert('✓ Product added to menu successfully!');
}

// Update statistics
function updateStatistics() {
  const allItems = [...menu, ...customItems];
  const totalItems = allItems.length;
  const customItemsCount = customItems.length;
  const defaultItemsCount = menu.length;
  const avgPrice = totalItems > 0 ? Math.round(allItems.reduce((sum, item) => sum + item.price, 0) / totalItems) : 0;

  document.getElementById('totalItems').textContent = totalItems;
  document.getElementById('customItems').textContent = customItemsCount;
  document.getElementById('defaultItems').textContent = defaultItemsCount;
  document.getElementById('avgPrice').textContent = 'Rs. ' + avgPrice;
}

// Load all menu items
function loadAllMenu() {
  const allMenuList = document.getElementById('allMenuList');
  const allItems = [...menu, ...customItems];

  if (allItems.length === 0) {
    allMenuList.innerHTML = `
      <div class="empty-state">
        <h3>📭 No Items Found</h3>
        <p>Start by adding products to your menu</p>
      </div>
    `;
    return;
  }

  allMenuList.innerHTML = '';

  allItems.forEach(item => {
    const menuCard = document.createElement('div');
    menuCard.className = 'menu-card';
    menuCard.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="menu-card-img" onerror="this.src='https://via.placeholder.com/250?text=No+Image'">
      <div class="menu-card-body">
        <div>
          <p class="menu-card-name">${item.name}</p>
          <p class="menu-card-category">${item.category || 'Uncategorized'}</p>
          <p class="menu-card-price">Rs. ${item.price}</p>
        </div>
        <div class="menu-card-actions">
          ${customItems.find(c => c.id === item.id) ? `<button class="btn-delete" onclick="removeMenuItem(${item.id})">🗑️ Delete</button>` : '<button class="btn-view" disabled>📌 Default Item</button>'}
        </div>
      </div>
    `;
    allMenuList.appendChild(menuCard);
  });
}

// Filter menu items
function filterMenuItems() {
  const searchTerm = document.getElementById('searchItems').value.toLowerCase();
  const categoryFilter = document.getElementById('categoryFilter').value;
  const allItems = [...menu, ...customItems];

  const filtered = allItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                         (item.description && item.description.toLowerCase().includes(searchTerm));
    const matchesCategory = !categoryFilter || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const allMenuList = document.getElementById('allMenuList');
  allMenuList.innerHTML = '';

  if (filtered.length === 0) {
    allMenuList.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3>🔍 No Items Match</h3>
        <p>Try different search terms or filters</p>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    const menuCard = document.createElement('div');
    menuCard.className = 'menu-card';
    menuCard.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="menu-card-img" onerror="this.src='https://via.placeholder.com/250?text=No+Image'">
      <div class="menu-card-body">
        <div>
          <p class="menu-card-name">${item.name}</p>
          <p class="menu-card-category">${item.category || 'Uncategorized'}</p>
          <p class="menu-card-price">Rs. ${item.price}</p>
        </div>
        <div class="menu-card-actions">
          ${customItems.find(c => c.id === item.id) ? `<button class="btn-delete" onclick="removeMenuItem(${item.id})">🗑️ Delete</button>` : '<button class="btn-view" disabled>📌 Default Item</button>'}
        </div>
      </div>
    `;
    allMenuList.appendChild(menuCard);
  });
}

// Update custom items list
function updateCustomItemsList() {
  const customItemsDiv = document.getElementById('customItems');

  if (customItems.length === 0) {
    customItemsDiv.innerHTML = `
      <div class="empty-state">
        <h3>📭 No Custom Items</h3>
        <p>Add products using the form above</p>
      </div>
    `;
    return;
  }

  customItemsDiv.innerHTML = '';

  customItems.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'custom-item';
    itemDiv.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="custom-item-img" onerror="this.src='https://via.placeholder.com/80?text=No+Image'">
      <div class="custom-item-info">
        <span class="custom-item-name">${item.name}</span>
        <span class="custom-item-price">Rs. ${item.price}</span>
        <span class="custom-item-category">Category: ${item.category || 'N/A'}</span>
      </div>
      <div class="custom-item-actions">
        <button class="btn-remove-item" onclick="removeMenuItem(${item.id})">🗑️ Remove</button>
      </div>
    `;
    customItemsDiv.appendChild(itemDiv);
  });
}

// Remove menu item
function removeMenuItem(id) {
  if (confirm('Are you sure you want to remove this item? This action cannot be undone.')) {
    customItems = customItems.filter(item => item.id !== id);
    localStorage.setItem('customMenuItems', JSON.stringify(customItems));
    updateStatistics();
    loadAllMenu();
    updateCustomItemsList();
    alert('✓ Item removed successfully!');
  }
}
