import './style.css';
import { fetchProducts } from './api'; // service to get products
import { searchProducts, filterProductsByCategory } from './filters';
import { renderProducts } from './render';
import type { Product } from './types';

// State
let allProducts: Product[] = [];
let currentSearchQuery = '';
let currentCategory = 'all';
let loggedIn = false;
var countDownDate = new Date("Dec 25, 2025 00:00:00").getTime();

// Initialize the application
async function init(): Promise<void> {
  try {

    // We could show a spinner... large datasets (otherwise peeps think the app hangs)
    // const spinner = document.querySelector<HTMLElement>('#loading-spinner');

    // if (spinner) spinner.style.display = 'flex';
    // and then in finally hide the spinner!

    console.log('🎅 Santa\'s Shop is loading...');

    // Fetch products
    allProducts = await fetchProducts();

    // Setup event listeners
    setupEventListeners();

    // Initial render
    await updateDisplay();

    console.log('🎄 Shop ready!');
  } catch (error) {
    console.error('Failed to initialize app:', error);
  } finally {
    // Hide spinner if used
    // if (spinner) spinner.style.display = 'none';
  }
}

// Setup event listeners for search and filter
function setupEventListeners(): void {
  const searchInput = document.querySelector<HTMLInputElement>('#search-input');
  const categorySelect = document.querySelector<HTMLSelectElement>('#category-select');
  const searchBtn = document.querySelector<HTMLButtonElement>('#search-btn');

  // cleaner way to assert non-null
  searchBtn!.addEventListener('click', handleSearch);


  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', handleCategoryChange);
  }
}

// Handle search action
function handleSearch(): void {
  const searchInput = document.querySelector<HTMLInputElement>('#search-input');
  if (searchInput) {
    currentSearchQuery = searchInput.value;
    updateDisplay();
  }
}

// Handle category change
function handleCategoryChange(): void {
  const categorySelect = document.querySelector<HTMLSelectElement>('#category-select');
  if (categorySelect) {
    currentCategory = categorySelect.value;
    updateDisplay();
  }
}

// Update the display based on current filters
async function updateDisplay(): Promise<void> {
  try {
    console.log(`🎄 Updating display: Search='${currentSearchQuery}', Category='${currentCategory}'`);

    // Apply filters
    let filtered = searchProducts(allProducts, currentSearchQuery);
    filtered = filterProductsByCategory(filtered, currentCategory);

    // Render products (multiple containers possible)
    /*
    Why pass it as a parameter?
    This makes the function reusable. You could render products into different containers:

    renderProducts(featured, '.featured-grid');
    renderProducts(onSale, '.sale-section');
    renderProducts(filtered, '.grid');
    */
    renderProducts(filtered, '.grid');
  } catch (error) {
    console.error('Error updating display:', error);
  }
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// For Vite hot reload
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export function setLogin(status: boolean, userName: string, userRole: string) {
  loggedIn = status;
  // Persist login state so other pages can detect it
  if (status) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUserName', userName);
    localStorage.setItem('currentUserRole', userRole);
  } else {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUserName');
    localStorage.removeItem('currentUserRole');
  }

  login(userName, userRole);
}

function login(userName?: string, userRole?: string) {
  const loginBtn = document.querySelector<HTMLDivElement>('#isLoginBtn');
  if (!loginBtn) return;

  if (!loggedIn) {
    loginBtn.innerHTML = `<button onclick="window.location.href = 'login.html';" class="btn btn-primary btn-lg login">🔐 Login to Admin Dashboard</button>`;
  } else {
    loginBtn.innerHTML = `<span class="login-text">${userName} (${userRole}) - <button id="logoutQuickBtn" class="btn btn-primary btn-lg login">Logout</button></span>`;

    // attach logout behaviour to the quick logout button so we can clear storage without full page reload
    const quick = document.getElementById('logoutQuickBtn');
    if (quick) {
      quick.addEventListener('click', () => {
        setLogin(false, '', '');
        // optionally keep user on the same page
      });
    }
  }
}

// Initialize login button from localStorage (useful when landing on index.html after a login)
{
  const storedLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const storedName = localStorage.getItem('currentUserName') || '';
  const storedRole = localStorage.getItem('currentUserRole') || '';
  loggedIn = storedLoggedIn;
  login(storedName, storedRole);
}
