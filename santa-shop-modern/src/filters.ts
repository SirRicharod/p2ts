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

/*
This block of code performs the actual search logic by filtering the list of products.

How it works
products.filter(...): This method creates a new array containing only the items that pass the test inside the function. It loops through every product in the list.

product.name.toLowerCase().includes(lowerQuery):

It takes the product's name.
Converts it to lowercase (so "Santa" matches "santa").
Checks if the search query (lowerQuery) exists anywhere inside that name.
Stores the result (true/false) in nameMatch.
product.description...:

Does the exact same check for the product's description.
Stores the result in descMatch.
return nameMatch || descMatch:

The || (OR) operator means the product is kept if either the name matches OR the description
matches.
* If both are false, the product is removed from the results.
  */

// Filter products by category
// Mind the case insensitivity, e.g., "Toys" matches "toys"
export function filterProductsByCategory(products: Product[], category: string): Product[] {
  if (!category || category === 'all') {
    return products;
  }
  
  console.log(`📂 Elf Sorter filtering by category: ${category}`);
  
  return products.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
}
