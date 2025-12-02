import type { Product } from './types';

// Generate random naughty or nice rating
function getNaughtyOrNice(): string {
  const ratings = ['😇 Nice', '😈 Naughty', '🌟 Super Nice'];
  return ratings[Math.floor(Math.random() * ratings.length)];
}

// Render a single product card
function renderProductCard(product: Product): string {
  const rating = getNaughtyOrNice();
  
  return `
    <div class="card">
      <div class="card-header">
        <span class="category-tag">${product.category}</span>
        <span class="stock-tag">📦 ${product.stock} left</span>
      </div>
      <h2>${product.name}</h2>
      <p class="description">${product.description}</p>
      <div class="price-row">
        <span class="price">$${product.price}</span>
        <span class="rating">${rating}</span>
      </div>
      <button class="buy-btn">Add to Sleigh 🛷</button>
    </div>
  `;
}

// Render all products to the grid
export function renderProducts(products: Product[], containerSelector: string): void {
  const container = document.querySelector(containerSelector);
  
  if (!container) {
    console.error(`Container ${containerSelector} not found`);
    return;
  }
  
  if (products.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        ❄️ Brrr... No products found here! Just snow. ❄️
      </div>
    `;
    return;
  }
  
  const cardsHtml = products.map(renderProductCard).join('');
  container.innerHTML = cardsHtml;
}
