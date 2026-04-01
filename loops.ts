/**
 * TypeScript Looping Statements 
 * Goal: Understand looping statements:
 *   1) for      (index-based looping)
 *   2) for...of (best for arrays - very common in Angular)
 *   3) for...in (for object keys)
 *   4) while    (repeat until condition becomes false)
 *
 * Real-time Angular-style scenario:
 * Imagine you fetched a list of products from an API.
 * You want to:
 *   - loop through products and print them
 *   - calculate total value
 *   - loop through object properties (product details)
 *   - simulate retry attempts using while loop
 */

console.log("=== Looping Statements Demo ===");

// A simple Product type to keep the data readable
type Product = {
  id: number;
  name: string;
  price: number;
};

// Simulated API response (array of products)
const products: Product[] = [
  { id: 1, name: "Mouse", price: 499 },
  { id: 2, name: "Keyboard", price: 999 },
  { id: 3, name: "Monitor", price: 6999 }
];

// 1) for loop (index-based)
// Useful when you need the index number
for (let i = 0; i < products.length; i++) {
  const item = products[i];    
  if (!item) 
    continue;         
  console.log(`Index: ${i} -> ${item.name} (${item.price})`);
}

// 2) for...of loop (best for arrays)
// Most commonly used in TypeScript/Angular for arrays
console.log("\n2) for...of loop (array values):");
let totalValue = 0;

for (const p of products) {
  console.log(`Product: ${p.name}, Price: ${p.price}`);
  totalValue += p.price; // calculate total value
}

console.log("Total Value:", totalValue);

// 3) for...in loop (object keys)
// Use for...in when you want to loop through keys of an object
console.log("\n3) for...in loop (object keys):");

const selectedProduct: Product = { id: 10, name: "Laptop", price: 55000 };

// for...in gives keys as strings: "id", "name", "price"
for (const key in selectedProduct) {
  // key is a property name, so we access value using bracket notation
  const value = selectedProduct[key as keyof Product];
  console.log(`${key} : ${value}`);
}

// Note: Avoid using for...in for arrays (it iterates keys/indexes, not values)

// 4) while loop (repeat until condition becomes false)
// Real-time usage: retry mechanism (very common in API calls)
console.log("\n4) while loop (retry simulation):");

let attempt = 1;
const maxAttempts = 3;
let isApiSuccess = false;

while (attempt <= maxAttempts && isApiSuccess === false) {
  console.log(`Attempt ${attempt}: Calling API...`);

  // Simulating API success only on 3rd attempt
  if (attempt === 3) {
    isApiSuccess = true;
    console.log("API Call Success!");
  } else {
    console.log("API Call Failed. Retrying...");
  }

  attempt++;
}

console.log("=== End ===");