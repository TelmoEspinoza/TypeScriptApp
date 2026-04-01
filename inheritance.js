"use strict";
/**
 * TypeScript Inheritance
 * Goal: Understand inheritance concepts:
 *  1) Base class (Parent) and Derived class (Child)
 *  2) "extends" keyword
 *  3) Calling parent constructor using "super(...)"
 *  4) Inheriting parent properties/methods
 *  5) Method overriding (child changes parent behavior)
 */
console.log("=== Inheritance Demo ===");
// Step 1: Base (Parent) Class
// Represents common data and behavior for ALL users
class User {
    userId;
    name;
    email;
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    // Common behavior shared by all users
    getUserSummary() {
        return `${this.name} (${this.email})`;
    }
}
// Step 2: Derived (Child) Class
// AdminUser IS-A User, but with extra responsibilities
class AdminUser extends User {
    adminLevel;
    constructor(userId, name, email, adminLevel) {
        // Call parent constructor to initialize common fields
        super(userId, name, email);
        // Initialize admin-specific data
        this.adminLevel = adminLevel;
    }
    // Admin-specific behavior
    getAdminAccessInfo() {
        return `Admin Level: ${this.adminLevel}`;
    }
}
// Step 3: Create an Admin user object
const admin = new AdminUser(1, "Telmo Espi", "personal@company.com", 5);
// Step 4: Use inherited + child behavior
console.log(admin.getUserSummary()); // inherited from AppUser
console.log(admin.getAdminAccessInfo()); // specific to AdminUser
