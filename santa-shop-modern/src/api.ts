import type { Product } from './types';

const API_URL = 'http://localhost:3000/products';

// Fetches all products from the API
// async function to handle the asynchronous fetch operation
// Returns a Promise that resolves to an array of Product objects
// This is a simple as it gets 😅
export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data: Product[] = await response.json();
    return data;
  } catch (error) {
    console.error('❌ Oh no! The elves dropped the database:', error);
    return [];
  }
}
