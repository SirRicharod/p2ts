import './style.css';
import { fetchProducts } from './api';
import { searchProducts, filterProductsByCategory } from './filters';
import { renderProducts } from './render';
import type { Product } from './types';

// State
let allProducts: Product[] = [];
let currentSearchQuery = '';
let currentCategory = 'all';

// Initialize the application
async function init(): Promise<void> {
  try {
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
  }
}

// Setup event listeners for search and filter
function setupEventListeners(): void {
  const searchInput = document.querySelector<HTMLInputElement>('#search-input');
  const categorySelect = document.querySelector<HTMLSelectElement>('#category-select');
  const searchBtn = document.querySelector<HTMLButtonElement>('#search-btn');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', handleSearch);
  }
  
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
    
    // Render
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
