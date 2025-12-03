import type { Product } from './types';

// Generate random naughty or nice rating
/*
How it works, step by step:
Math.random() - Generates a random decimal number between 0 (inclusive) and 1 (exclusive), e.g., 0.73452...
Math.random() * ratings.length - Scales that random number to the range of valid array indices. If ratings has 5 elements, this produces a number between 0 and 4.999...
Math.floor(...) - Rounds down to the nearest integer, giving a valid index (0, 1, 2, 3, or 4 in our example)
ratings[...] - Accesses the element at that random index
*/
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
        ❄️ Brrr... No products found here! Just snow; and its cold outside ❄️
      </div>
    `;
    return;
  }
  
  const cardsHtml = products.map(renderProductCard).join('');
  container.innerHTML = cardsHtml;
}

/*
Code Explanation
In the line products.map(renderProductCard), you are passing the function itself as an argument to .map().

How it works
products.map(...) loops through every item in the products array.
It expects a "callback function" to tell it what to do with each item.
Instead of writing an inline arrow function like .map(p => renderProductCard(p)), we pass the function name directly: renderProductCard.
This is a shorthand. Because renderProductCard accepts exactly one argument (a Product) and .map passes exactly one main argument (the current item) to its callback, they fit together perfectly.

Visualizing the Execution
If products has 3 items, the code executes like this internally:

Takes Product 1 -> calls renderProductCard(Product 1) -> returns HTML string.
Takes Product 2 -> calls renderProductCard(Product 2) -> returns HTML string.
*/