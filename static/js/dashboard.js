// Dashboard functions for managing menu items
// This script handles admin dashboard functionality

// Placeholder functions for dashboard
function adminLogout() {
  // Logout functionality
  window.location.href = '/';
}

// Dashboard item management functions
function addMenuItem() {
  // Add menu item functionality
  const name = prompt('Enter item name:');
  const price = prompt('Enter item price:');
  
  if (name && price) {
    const newItem = {
      id: nextCustomId++,
      name: name,
      price: parseInt(price),
      img: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg'
    };
    
    customItems.push(newItem);
    localStorage.setItem('customMenuItems', JSON.stringify(customItems));
    localStorage.setItem('nextCustomId', nextCustomId.toString());
    
    loadMenu();
    alert('Item added successfully!');
  }
}

function removeMenuItem(id) {
  customItems = customItems.filter(item => item.id !== id);
  localStorage.setItem('customMenuItems', JSON.stringify(customItems));
  loadMenu();
}

// Statistics functions
function getOrderStats() {
  return {
    totalOrders: 0,
    totalRevenue: 0,
    totalItems: menu.length + customItems.length
  };
}
