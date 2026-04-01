/**
 * TypeScript Composition 
 * Composition means: "Build a class by USING other objects (has-a relationship)"
 * instead of inheriting from another class (is-a relationship).
 *
 * Real-time scenario (very common in Angular apps):
 * A service needs:
 *   - Logger (to log messages)
 *   - ApiClient (to call APIs)
 *
 * Instead of making the service "extend" Logger/ApiClient (inheritance),
 * we COMPOSE the service by injecting/using them as dependencies.
 *
 * This example focuses ONLY on composition concepts:
 *  1) Separate small classes with single responsibility
 *  2) A bigger class "has" those classes (composition)
 *  3) The bigger class delegates work to them
 */

console.log("=== Composition Demo ===");

/**
 * Small class #1: Logger
 * Responsibility: Logging messages
 */
class Logger {
  public info(message: string): void {
    console.log(`[INFO] ${message}`);
  }

  public error(message: string): void {
    console.log(`[ERROR] ${message}`);
  }
}

/**
 * Small class #2: ApiClient
 * Responsibility: Simulate an API call
 * (In Angular, HttpClient plays this role)
 */
class ApiClient {
  public get(url: string): string {
    // Simulating an API response (for learning purpose)
    return `Dummy response from GET ${url}`;
  }
}

/**
 * Bigger class: UserService
 * Composition:
 *  - UserService HAS a Logger
 *  - UserService HAS an ApiClient
 *
 * It uses these objects to do its job.
 * This is "composition" (has-a), not inheritance (is-a).
 */
class UserService {

// Composition: other services are used as properties
  private logger: Logger;
  private apiClient: ApiClient;

  constructor() {
    // Create instances of dependent classes
    this.logger = new Logger();
    this.apiClient = new ApiClient();
  }

  public getUserById(userId: number): void {
    this.logger.info(`Fetching user with Id = ${userId}`);

    const response = this.apiClient.get(`/api/users/${userId}`);

    this.logger.info(`API Response: ${response}`);
  }
}

// Compose UserService using those objects
const userService = new UserService();

// Use the composed service
userService.getUserById(101);

console.log("=== End ===");