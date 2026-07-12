/**
 * Database Module Types
 */

export interface DatabaseService {
  /** Establish the database connection */
  connectDatabase(): Promise<void>;

  /** Gracefully close the database connection */
  disconnectDatabase(): Promise<void>;
}
