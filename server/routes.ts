import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLinkSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

// Track server start time for uptime calculation
const serverStartTime = Date.now();

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/healthz", (req, res) => {
    const uptimeSeconds = Math.floor((Date.now() - serverStartTime) / 1000);
    res.status(200).json({
      ok: true,
      version: "1.0.0",
      uptime: uptimeSeconds,
      timestamp: new Date().toISOString(),
    });
  });

  // API Routes

  // Get all links
  app.get("/api/links", async (req, res) => {
    try {
      const links = await storage.getAllLinks();
      res.json(links);
    } catch (error) {
      console.error("Error fetching links:", error);
      res.status(500).json({ error: "Failed to fetch links" });
    }
  });

  // Get link by code
  app.get("/api/links/:code", async (req, res) => {
    try {
      const { code } = req.params;
      const link = await storage.getLinkByCode(code);
      
      if (!link) {
        return res.status(404).json({ error: "Link not found" });
      }
      
      res.json(link);
    } catch (error) {
      console.error("Error fetching link:", error);
      res.status(500).json({ error: "Failed to fetch link" });
    }
  });

  // Create new link
  app.post("/api/links", async (req, res) => {
    try {
      const validation = insertLinkSchema.safeParse(req.body);
      
      if (!validation.success) {
        const errorMessage = fromZodError(validation.error).message;
        return res.status(400).json({ error: errorMessage });
      }

      const data = validation.data;

      // Check if custom code already exists
      if (data.code) {
        const existing = await storage.getLinkByCode(data.code);
        if (existing) {
          return res.status(409).json({ error: "This code is already taken" });
        }
      }

      const link = await storage.createLink(data);
      res.status(201).json(link);
    } catch (error: any) {
      console.error("Error creating link:", error);
      
      // Handle unique constraint violation
      if (error.code === '23505') {
        return res.status(409).json({ error: "This code is already taken" });
      }
      
      res.status(500).json({ error: "Failed to create link" });
    }
  });

  // Delete link
  app.delete("/api/links/:code", async (req, res) => {
    try {
      const { code } = req.params;
      
      const link = await storage.getLinkByCode(code);
      if (!link) {
        return res.status(404).json({ error: "Link not found" });
      }
      
      await storage.deleteLink(code);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting link:", error);
      res.status(500).json({ error: "Failed to delete link" });
    }
  });

  // Redirect route - must be last to not interfere with other routes
  app.get("/:code", async (req, res, next) => {
    try {
      const { code } = req.params;
      
      // Skip if it's a special route or Vite development path
      if (code === "healthz" || code === "api" || code === "code" || code.startsWith("@") || code.startsWith("src") || code.includes(".")) {
        return next();
      }

      const link = await storage.getLinkByCode(code);
      
      if (!link) {
        return res.status(404).send("Link not found");
      }
      
      // Increment click count asynchronously
      storage.incrementClicks(code).catch(err => {
        console.error("Error incrementing clicks:", err);
      });
      
      // Ensure targetUrl has a protocol to prevent infinite redirect loops
      let targetUrl = link.targetUrl;
      if (!targetUrl.match(/^https?:\/\//i)) {
        targetUrl = `https://${targetUrl}`;
      }
      
      // Perform 302 redirect
      res.redirect(302, targetUrl);
    } catch (error) {
      console.error("Error redirecting:", error);
      res.status(500).send("Internal server error");
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
