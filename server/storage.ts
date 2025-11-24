import { type Link, type InsertLink } from "@shared/schema";

export interface IStorage {
  getAllLinks(): Promise<Link[]>;
  getLinkByCode(code: string): Promise<Link | undefined>;
  createLink(link: InsertLink): Promise<Link>;
  deleteLink(code: string): Promise<void>;
  incrementClicks(code: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private links: Map<string, Link> = new Map();
  private idCounter = 1;

  async getAllLinks(): Promise<Link[]> {
    const allLinks = Array.from(this.links.values());
    return allLinks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getLinkByCode(code: string): Promise<Link | undefined> {
    return this.links.get(code);
  }

  async createLink(insertLink: InsertLink): Promise<Link> {
    let code = insertLink.code;
    if (!code || code === "") {
      code = this.generateRandomCode();
      let attempts = 0;
      while (attempts < 10) {
        const existing = await this.getLinkByCode(code);
        if (!existing) break;
        code = this.generateRandomCode();
        attempts++;
      }
    }

    let targetUrl = insertLink.targetUrl;
    if (!targetUrl.match(/^https?:\/\//i)) {
      targetUrl = `https://${targetUrl}`;
    }

    const link: Link = {
      id: `${this.idCounter++}`,
      code,
      targetUrl,
      clicks: 0,
      lastClickedAt: null,
      createdAt: new Date(),
    };

    this.links.set(code, link);
    return link;
  }

  async deleteLink(code: string): Promise<void> {
    this.links.delete(code);
  }

  async incrementClicks(code: string): Promise<void> {
    const link = this.links.get(code);
    if (link) {
      link.clicks++;
      link.lastClickedAt = new Date();
    }
  }

  private generateRandomCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const length = 6;
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}

/*
// DatabaseStorage - Uncomment when switching to Neon database
// Add these imports at the top: import { links } from "@shared/schema"; import { db } from "./db"; import { eq, sql } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  async getAllLinks(): Promise<Link[]> {
    return await db.select().from(links).orderBy(sql`${links.createdAt} DESC`);
  }

  async getLinkByCode(code: string): Promise<Link | undefined> {
    const [link] = await db.select().from(links).where(eq(links.code, code));
    return link || undefined;
  }

  async createLink(insertLink: InsertLink): Promise<Link> {
    let code = insertLink.code;
    if (!code || code === "") {
      code = this.generateRandomCode();
      let attempts = 0;
      while (attempts < 10) {
        const existing = await this.getLinkByCode(code);
        if (!existing) break;
        code = this.generateRandomCode();
        attempts++;
      }
    }

    let targetUrl = insertLink.targetUrl;
    if (!targetUrl.match(/^https?:\/\//i)) {
      targetUrl = `https://${targetUrl}`;
    }

    const [link] = await db
      .insert(links)
      .values({ ...insertLink, code, targetUrl })
      .returning();
    return link;
  }

  async deleteLink(code: string): Promise<void> {
    await db.delete(links).where(eq(links.code, code));
  }

  async incrementClicks(code: string): Promise<void> {
    await db
      .update(links)
      .set({
        clicks: sql`${links.clicks} + 1`,
        lastClickedAt: new Date(),
      })
      .where(eq(links.code, code));
  }

  private generateRandomCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const length = 6;
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}
*/

// Using in-memory storage for now - switch to DatabaseStorage when Neon DB is configured
export const storage = new MemStorage();

// To use Neon database later, uncomment the line below and comment the line above:
// export const storage = new DatabaseStorage();
