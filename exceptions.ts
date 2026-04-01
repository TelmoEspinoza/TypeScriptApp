/**
 * Exception Handling
 * Scenario:
 * You receive product data from an API as JSON text.
 * Sometimes the API response can be invalid JSON or missing required fields.
 *
 * This example focuses on:
 *  1) try
 *  2) catch
 *  3) finally
 *  4) throwing custom errors using throw
 */

console.log("=== Exception Handling Demo ===");

// A simple type for clarity (represents expected API data)
type Product = {
  id: number;
  name: string;
  price: number;
};

/**
 * Parses JSON safely and validates required fields.
 * If JSON is invalid or fields are missing, it throws an Error.
 */
function parseProductJson(jsonText: string): Product {
  try {
    // JSON.parse can throw an exception if jsonText is invalid
    const obj = JSON.parse(jsonText);

    // Validate required fields (runtime validation)
    if (typeof obj.id !== "number") 
        throw new Error("Invalid or missing 'id'");

    if (typeof obj.name !== "string") 
        throw new Error("Invalid or missing 'name'");

    if (typeof obj.price !== "number") 
        throw new Error("Invalid or missing 'price'");

    // If validation passes, return strongly-typed object
    return { id: obj.id, name: obj.name, price: obj.price };

  } 
  catch (error) {
    // catch handles both JSON.parse errors and our custom validation errors
    console.log("Parsing failed:", (error as Error).message);

    // Re-throw so the caller knows parsing did not succeed
    throw error;
  } 
  finally {
    // finally runs no matter what (success or failure)
    console.log("Finally: parseProductJson() completed.");
  }
}

// Test with a valid API JSON response
try {
  const validJson = `{"id": 1, "name": "Mouse", "price": 499}`;
  const product = parseProductJson(validJson);
  console.log("Product Parsed:", product);
} 
catch {
  // caller-level handling (optional)
  console.log("Caller: Could not process validJson (unexpected).");
}

// Test with invalid JSON (will throw)
try {
  const invalidJson = `{"id": 1, "name": "Mouse", "price": }`; // broken JSON
  const product = parseProductJson(invalidJson);
  console.log(product); // won't reach here
} 
catch {
  console.log("Caller: Showing user-friendly message -> 'Something went wrong. Try again.'");
}

console.log("=== End ===");