// Javascript for My Grocery Planner Landing Page Showcase

// Default Mock Items for the Web Budget Calculator
let budgetItems = [
  { id: 1, name: "Fresh Strawberries", category: "Produce", qty: 2, price: 3.49 },
  { id: 2, name: "Whole Grain Sourdough", category: "Bakery", qty: 1, price: 4.50 },
  { id: 3, name: "Organic Almond Milk", category: "Dairy", qty: 2, price: 2.99 },
  { id: 4, name: "Ribeye Steak (Twin Pack)", category: "Meat", qty: 1, price: 16.99 }
];

// Current Calculator Form Quantity State
let currentFormQty = 1;

// Document Ready Setup
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial Web Budget Calculator render
  updateCalculatorDOM();

  // 2. Setup mobile menu listeners
  initMobileMenu();

  // 3. Setup mock settings screen interaction inside phone mockup
  initMockupSettings();
});

/* ==========================================================================
   1. App Showcase Mockup Navigation & Logic
   ========================================================================== */

function switchMockupScreen(screenName) {
  // Screens map
  const screens = {
    'home': document.getElementById('screen-home'),
    'detail': document.getElementById('screen-detail'),
    'stats': document.getElementById('screen-stats'),
    'settings': document.getElementById('screen-settings')
  };

  // Tabs map
  const tabs = {
    'home': document.getElementById('tab-home'),
    'detail': null, // Not a direct tab button
    'stats': document.getElementById('tab-stats'),
    'settings': document.getElementById('tab-settings')
  };

  // Remove active class from all screens
  Object.values(screens).forEach(screen => {
    if (screen) screen.classList.remove('active');
  });

  // Remove active class from all tabs
  Object.values(tabs).forEach(tab => {
    if (tab) tab.classList.remove('active');
  });

  // Activate the requested screen
  const targetScreen = screens[screenName];
  if (targetScreen) {
    targetScreen.classList.add('active');
  }

  // Activate corresponding tab (if any)
  const targetTab = tabs[screenName];
  if (targetTab) {
    targetTab.classList.add('active');
  } else if (screenName === 'detail') {
    // Detail screen highlights the 'Lists' tab since it is a sub-page of Lists
    const homeTab = document.getElementById('tab-home');
    if (homeTab) homeTab.classList.add('active');
  }

  // Sync index.html tabs highlight
  const previewTabs = document.querySelectorAll('.preview-tab');
  previewTabs.forEach(btn => {
    btn.classList.remove('active');
  });

  // Find index-tab mapping and set active
  let indexTabIdx = 0;
  if (screenName === 'detail') indexTabIdx = 1;
  else if (screenName === 'stats') indexTabIdx = 2;
  else if (screenName === 'settings') indexTabIdx = 3;
  
  if (previewTabs[indexTabIdx]) {
    previewTabs[indexTabIdx].classList.add('active');
  }
}

// Custom handler for toggle switches inside the phone mockup settings page
function initMockupSettings() {
  const toggleSwitches = document.querySelectorAll('.app-screen .toggle-switch');
  toggleSwitches.forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
    });
  });
}

/* ==========================================================================
   3. Mobile Navigation Menu
   ========================================================================== */

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('close-mobile-menu');
  const mobileNav = document.getElementById('mobile-nav');
  const links = document.querySelectorAll('.mobile-link');

  menuBtn.addEventListener('click', () => {
    mobileNav.classList.add('open');
  });

  const closeMenu = () => {
    mobileNav.classList.remove('open');
  };

  closeBtn.addEventListener('click', closeMenu);
  
  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================================
   4. Real-time Budget Calculator App Code
   ========================================================================== */

function adjustCalcQty(amount) {
  const qtyDisplay = document.getElementById('calc-qty');
  currentFormQty += amount;
  if (currentFormQty < 1) currentFormQty = 1;
  qtyDisplay.textContent = currentFormQty;
}

function addCalculatorItem() {
  const nameInput = document.getElementById('calc-name');
  const categorySelect = document.getElementById('calc-category');
  const priceInput = document.getElementById('calc-price');

  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const price = parseFloat(priceInput.value);

  if (!name || isNaN(price) || price < 0) {
    alert("Please enter valid item details.");
    return;
  }

  // Create new item object
  const newItem = {
    id: Date.now(),
    name: name,
    category: category,
    qty: currentFormQty,
    price: price
  };

  // Add to global budget array
  budgetItems.push(newItem);

  // Reset inputs
  nameInput.value = "";
  priceInput.value = "";
  currentFormQty = 1;
  document.getElementById('calc-qty').textContent = "1";

  // Re-render table and totals
  updateCalculatorDOM();
}

function removeCalculatorItem(id) {
  budgetItems = budgetItems.filter(item => item.id !== id);
  updateCalculatorDOM();
}

// Clear all calculator items
document.getElementById('clear-budget-btn').addEventListener('click', () => {
  budgetItems = [];
  updateCalculatorDOM();
});

// Update the DOM view of the Calculator
function updateCalculatorDOM() {
  const tableBody = document.getElementById('calculator-items-body');
  const totalDisplay = document.getElementById('calc-total-display');

  // Reset table contents
  tableBody.innerHTML = "";

  if (budgetItems.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--text-secondary); padding: 24px;">
          Empty list. Add items above to forecast your checkout total.
        </td>
      </tr>
    `;
    totalDisplay.textContent = "$0.00";
    return;
  }

  let grandTotal = 0;

  // Loop through and append rows
  budgetItems.forEach(item => {
    const itemTotal = item.price * item.qty;
    grandTotal += itemTotal;

    const row = document.createElement('tr');
    
    // Category emojis lookup
    const emojis = {
      Produce: "🥦",
      Dairy: "🥛",
      Meat: "🥩",
      Bakery: "🍞",
      Pantry: "🥫",
      Snacks: "🍿",
      Beverages: "🥤",
      Others: "📦"
    };

    row.innerHTML = `
      <td style="font-weight: 600;">${item.name}</td>
      <td><span class="table-cat-badge">${emojis[item.category] || "📦"} ${item.category}</span></td>
      <td>${item.qty}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td style="font-weight: 700;">$${itemTotal.toFixed(2)}</td>
      <td>
        <button class="btn-delete-row" onclick="removeCalculatorItem(${item.id})" aria-label="Delete item">
          <ion-icon name="trash-outline"></ion-icon>
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });

  // Update total display
  totalDisplay.textContent = `$${grandTotal.toFixed(2)}`;
}

// Bind functions to the window object so inline HTML event handlers can call them
window.switchMockupScreen = switchMockupScreen;
window.adjustCalcQty = adjustCalcQty;
window.addCalculatorItem = addCalculatorItem;
window.removeCalculatorItem = removeCalculatorItem;
