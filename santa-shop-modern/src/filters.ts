import type { Product } from './types';

// Search products by name or description
export function searchProducts(products: Product[], query: string): Product[] {
  if (!query || query.trim() === '') {
    return products;
  }
  
  const lowerQuery = query.toLowerCase();
  console.log(`🔍 Elf Scout searching for: ${query}`);
  
  return products.filter(product => {
    const nameMatch = product.name.toLowerCase().includes(lowerQuery);
    const descMatch = product.description.toLowerCase().includes(lowerQuery);
    return nameMatch || descMatch;
  });
}

// Filter products by category
export function filterProductsByCategory(products: Product[], category: string): Product[] {
  if (!category || category === 'all') {
    return products;
  }
  
  console.log(`📂 Elf Sorter filtering by category: ${category}`);
  
  return products.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
}
