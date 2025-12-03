import './style.css';
import { fetchProducts } from './api'; // service to get products
import { searchProducts, filterProductsByCategory } from './filters';
import { renderProducts } from './render';
import type { Product } from './types';

// State
let allProducts: Product[] = [];
let currentSearchQuery = '';
let currentCategory = 'all';
let year: number = new Date().getFullYear(); 
var countDownDate = new Date(`Dec 25, ${year} 00:00:00`).getTime();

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

function countdown() {
  const countdownElement = document.getElementById('countdown');
  if (!countdownElement) return;
  // Update the count down every 1 second
  var x = setInterval(function () {

    // Get today's date and time
    var now = new Date().getTime();

    // Find the distance between now and the count down date
    var distance = countDownDate - now;

    // Time calculations for days, hours, minutes and seconds
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the element with id="demo"
    countdownElement.innerHTML = 
    `Time until X-MAS<br>
    ${days}d ${hours}h ${minutes}m ${seconds}s`;

    // If the count down is finished, write some text
    if (distance < 0 && distance > -86400000) {
      clearInterval(x);
      countdownElement.innerHTML = "🎉🎄🎉 Merry Christmas! 🎉🎄🎉";
    }
    else if (distance < -86400000) {
      // Set countdown for next year
      year += 1;
      countDownDate = new Date(`Dec 25, ${year} 00:00:00`).getTime();
    }
  }, 1000);
}

countdown();
