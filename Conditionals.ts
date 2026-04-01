/**
 * TypeScript Conditional Statements
 * Goal: Understand  conditional statements:
 *   1) if
 *   2) if...else
 *   3) else if
 *   4) switch
 *
 * Real-time Angular-style scenario:
 * You call a Login API and get a response.
 * Based on the response, your app decides what to do:
 *   - show success message + redirect
 *   - show invalid credentials
 *   - show locked account message
 */

console.log("=== Conditional Statements Demo ===");

// Simulating a response from an API (common in Angular apps)
type AuthLoginStatus  = "SUCCESS" | "INVALID_CREDENTIALS" | "ACCOUNT_LOCKED";

type LoginResponse = {
  status: AuthLoginStatus ;
  message: string;
  remainingAttempts?: number; // only present when credentials are invalid
};

// Change this object value to test different conditions
const response: LoginResponse = {
  status: "INVALID_CREDENTIALS",
  message: "Username or password is wrong",
  remainingAttempts: 2
};

// 1) if statement
// If user is successfully logged in, do success flow
if (response.status === "SUCCESS") {
  console.log("Login successful!");
  console.log("Redirect to Dashboard...");
}

// 2) if...else + 3) else if
// Handle multiple outcomes
if (response.status === "SUCCESS") {
  console.log("Welcome! Redirecting...");
} else if (response.status === "INVALID_CREDENTIALS") {
  console.log("Invalid credentials!");

  // remainingAttempts is optional, so we must check before using it
  if (response.remainingAttempts !== undefined) {
    console.log(`Attempts left: ${response.remainingAttempts}`);
  }
} else {
  // If it's not SUCCESS and not INVALID_CREDENTIALS, it must be ACCOUNT_LOCKED
  console.log("Account locked!");
  console.log("Please contact support.");
}

// 4) switch statement
// switch is cleaner when comparing ONE value against MANY fixed options
switch (response.status) {
  case "SUCCESS":
    console.log("Switch: Show dashboard page");
    break;

  case "INVALID_CREDENTIALS":
    console.log("Switch: Show invalid login error message");
    break;

  case "ACCOUNT_LOCKED":
    console.log("Switch: Show locked account message");
    break;
}

console.log("=== End ===");