import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, requireAuth, requireRole } from "./auth";
import { storage } from "./storage";
import { insertStoreSchema, insertRatingSchema } from "@shared/schema";

export function registerRoutes(app: Express): Server {
  // Setup authentication routes
  setupAuth(app);

  // Store routes
  app.get("/api/stores", async (req, res) => {
    try {
      const { category } = req.query;
      let stores;
      
      if (category && typeof category === "string") {
        stores = await storage.getStoresByCategory(category);
      } else {
        stores = await storage.getStores();
      }
      
      res.json(stores);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stores" });
    }
  });

  app.get("/api/stores/featured", async (req, res) => {
    try {
      const stores = await storage.getFeaturedStores();
      res.json(stores);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured stores" });
    }
  });

  app.get("/api/stores/:id", async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ message: "Store not found" });
      }
      res.json(store);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch store" });
    }
  });

  app.post("/api/stores", requireAuth, requireRole(["admin", "owner"]), async (req, res) => {
    try {
      const validatedData = insertStoreSchema.parse(req.body);
      
      // For owners, set ownerId to their own ID
      if (req.user.role === "owner") {
        validatedData.ownerId = req.user.id;
      }
      
      const store = await storage.createStore(validatedData);
      res.status(201).json(store);
    } catch (error) {
      res.status(400).json({ message: "Invalid store data" });
    }
  });

  app.put("/api/stores/:id", requireAuth, async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ message: "Store not found" });
      }

      // Check permissions
      if (req.user.role !== "admin" && req.user.id !== store.ownerId) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }

      const validatedData = insertStoreSchema.partial().parse(req.body);
      const updatedStore = await storage.updateStore(req.params.id, validatedData);
      
      if (!updatedStore) {
        return res.status(404).json({ message: "Store not found" });
      }
      
      res.json(updatedStore);
    } catch (error) {
      res.status(400).json({ message: "Invalid store data" });
    }
  });

  app.delete("/api/stores/:id", requireAuth, async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ message: "Store not found" });
      }

      // Check permissions
      if (req.user.role !== "admin" && req.user.id !== store.ownerId) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }

      const deleted = await storage.deleteStore(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Store not found" });
      }
      
      res.sendStatus(204);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete store" });
    }
  });

  // Rating routes
  app.get("/api/stores/:storeId/ratings", async (req, res) => {
    try {
      const ratings = await storage.getRatingsByStore(req.params.storeId);
      
      // Get user info for each rating
      const ratingsWithUsers = await Promise.all(ratings.map(async (rating) => {
        const user = await storage.getUser(rating.userId);
        return {
          ...rating,
          user: user ? {
            id: user.id,
            username: user.username,
            initials: user.username.substring(0, 2).toUpperCase()
          } : null
        };
      }));
      
      res.json(ratingsWithUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch ratings" });
    }
  });

  app.post("/api/stores/:storeId/ratings", requireAuth, async (req, res) => {
    try {
      const validatedData = insertRatingSchema.parse({
        ...req.body,
        userId: req.user.id,
        storeId: req.params.storeId,
      });
      
      const rating = await storage.createRating(validatedData);
      res.status(201).json(rating);
    } catch (error) {
      res.status(400).json({ message: "Invalid rating data" });
    }
  });

  // Category routes
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // User dashboard routes
  app.get("/api/users/:userId/stores", requireAuth, async (req, res) => {
    try {
      // Check permissions
      if (req.user.role !== "admin" && req.user.id !== req.params.userId) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }
      
      const stores = await storage.getStoresByOwner(req.params.userId);
      res.json(stores);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user stores" });
    }
  });

  app.get("/api/users/:userId/ratings", requireAuth, async (req, res) => {
    try {
      // Check permissions
      if (req.user.role !== "admin" && req.user.id !== req.params.userId) {
        return res.status(403).json({ message: "Insufficient permissions" });
      }
      
      const ratings = await storage.getRatingsByUser(req.params.userId);
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user ratings" });
    }
  });

  // Admin routes
  app.get("/api/admin/users", requireAuth, requireRole(["admin"]), async (req, res) => {
    try {
      const users = Array.from((storage as any).users.values());
      res.json(users.map(user => ({ ...user, password: undefined })));
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
