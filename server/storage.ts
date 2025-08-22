import { type User, type InsertUser, type Store, type InsertStore, type Rating, type InsertRating, type Category, type InsertCategory } from "@shared/schema";
import { randomUUID } from "crypto";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Stores
  getStore(id: string): Promise<Store | undefined>;
  getStores(): Promise<Store[]>;
  getStoresByCategory(category: string): Promise<Store[]>;
  getStoresByOwner(ownerId: string): Promise<Store[]>;
  getFeaturedStores(): Promise<Store[]>;
  createStore(store: InsertStore): Promise<Store>;
  updateStore(id: string, store: Partial<InsertStore>): Promise<Store | undefined>;
  deleteStore(id: string): Promise<boolean>;

  // Ratings
  getRating(userId: string, storeId: string): Promise<Rating | undefined>;
  getRatingsByStore(storeId: string): Promise<Rating[]>;
  getRatingsByUser(userId: string): Promise<Rating[]>;
  createRating(rating: InsertRating): Promise<Rating>;
  updateRating(id: string, rating: Partial<InsertRating>): Promise<Rating | undefined>;
  deleteRating(id: string): Promise<boolean>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Session store
  sessionStore: session.SessionStore;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private stores: Map<string, Store>;
  private ratings: Map<string, Rating>;
  private categories: Map<string, Category>;
  public sessionStore: session.SessionStore;

  constructor() {
    this.users = new Map();
    this.stores = new Map();
    this.ratings = new Map();
    this.categories = new Map();
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });

    // Initialize with default categories
    this.initializeCategories();
  }

  private async initializeCategories() {
    const defaultCategories = [
      { name: "Restaurants", icon: "fas fa-utensils" },
      { name: "Retail", icon: "fas fa-shopping-bag" },
      { name: "Cafes", icon: "fas fa-coffee" },
      { name: "Automotive", icon: "fas fa-car" },
      { name: "Health", icon: "fas fa-heartbeat" },
      { name: "Beauty", icon: "fas fa-spa" },
    ];

    for (const category of defaultCategories) {
      await this.createCategory(category);
    }
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Stores
  async getStore(id: string): Promise<Store | undefined> {
    return this.stores.get(id);
  }

  async getStores(): Promise<Store[]> {
    return Array.from(this.stores.values()).filter(store => store.isActive);
  }

  async getStoresByCategory(category: string): Promise<Store[]> {
    return Array.from(this.stores.values()).filter(
      store => store.category === category && store.isActive
    );
  }

  async getStoresByOwner(ownerId: string): Promise<Store[]> {
    return Array.from(this.stores.values()).filter(
      store => store.ownerId === ownerId
    );
  }

  async getFeaturedStores(): Promise<Store[]> {
    return Array.from(this.stores.values())
      .filter(store => store.isActive)
      .sort((a, b) => parseFloat(b.averageRating || "0") - parseFloat(a.averageRating || "0"))
      .slice(0, 6);
  }

  async createStore(insertStore: InsertStore): Promise<Store> {
    const id = randomUUID();
    const store: Store = {
      ...insertStore,
      id,
      averageRating: "0",
      totalRatings: 0,
      isActive: true,
      createdAt: new Date(),
    };
    this.stores.set(id, store);
    return store;
  }

  async updateStore(id: string, storeUpdate: Partial<InsertStore>): Promise<Store | undefined> {
    const store = this.stores.get(id);
    if (!store) return undefined;

    const updatedStore = { ...store, ...storeUpdate };
    this.stores.set(id, updatedStore);
    return updatedStore;
  }

  async deleteStore(id: string): Promise<boolean> {
    const store = this.stores.get(id);
    if (!store) return false;

    store.isActive = false;
    this.stores.set(id, store);
    return true;
  }

  // Ratings
  async getRating(userId: string, storeId: string): Promise<Rating | undefined> {
    return Array.from(this.ratings.values()).find(
      rating => rating.userId === userId && rating.storeId === storeId
    );
  }

  async getRatingsByStore(storeId: string): Promise<Rating[]> {
    return Array.from(this.ratings.values()).filter(
      rating => rating.storeId === storeId
    );
  }

  async getRatingsByUser(userId: string): Promise<Rating[]> {
    return Array.from(this.ratings.values()).filter(
      rating => rating.userId === userId
    );
  }

  async createRating(insertRating: InsertRating): Promise<Rating> {
    const id = randomUUID();
    const rating: Rating = {
      ...insertRating,
      id,
      createdAt: new Date(),
    };
    
    // Check if rating already exists for this user-store combination
    const existing = await this.getRating(insertRating.userId, insertRating.storeId);
    if (existing) {
      // Update existing rating
      existing.rating = insertRating.rating;
      existing.review = insertRating.review;
      this.ratings.set(existing.id, existing);
      await this.updateStoreRating(insertRating.storeId);
      return existing;
    }

    this.ratings.set(id, rating);
    await this.updateStoreRating(insertRating.storeId);
    return rating;
  }

  async updateRating(id: string, ratingUpdate: Partial<InsertRating>): Promise<Rating | undefined> {
    const rating = this.ratings.get(id);
    if (!rating) return undefined;

    const updatedRating = { ...rating, ...ratingUpdate };
    this.ratings.set(id, updatedRating);
    await this.updateStoreRating(rating.storeId);
    return updatedRating;
  }

  async deleteRating(id: string): Promise<boolean> {
    const rating = this.ratings.get(id);
    if (!rating) return false;

    this.ratings.delete(id);
    await this.updateStoreRating(rating.storeId);
    return true;
  }

  private async updateStoreRating(storeId: string): Promise<void> {
    const store = this.stores.get(storeId);
    if (!store) return;

    const storeRatings = await this.getRatingsByStore(storeId);
    const totalRatings = storeRatings.length;
    
    if (totalRatings === 0) {
      store.averageRating = "0";
      store.totalRatings = 0;
    } else {
      const sum = storeRatings.reduce((acc, rating) => acc + rating.rating, 0);
      store.averageRating = (sum / totalRatings).toFixed(2);
      store.totalRatings = totalRatings;
    }

    this.stores.set(storeId, store);
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = {
      ...insertCategory,
      id,
      storeCount: 0,
    };
    this.categories.set(id, category);
    return category;
  }
}

export const storage = new MemStorage();
