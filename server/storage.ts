import { links, type Link, type InsertLink } from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getAllLinks(): Promise<Link[]>;
  getLinkByCode(code: string): Promise<Link | undefined>;
  createLink(link: InsertLink): Promise<Link>;
  deleteLink(code: string): Promise<void>;
  incrementClicks(code: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getAllLinks(): Promise<Link[]> {
    return await db.select().from(links).orderBy(sql`${links.createdAt} DESC`);
  }

  async getLinkByCode(code: string): Promise<Link | undefined> {
    const [link] = await db.select().from(links).where(eq(links.code, code));
    return link || undefined;
  }

  async createLink(insertLink: InsertLink): Promise<Link> {
    // Generate random code if not provided
    let code = insertLink.code;
    if (!code || code === "") {
      code = this.generateRandomCode();
      // Ensure uniqueness
      let attempts = 0;
      while (attempts < 10) {
        const existing = await this.getLinkByCode(code);
        if (!existing) break;
        code = this.generateRandomCode();
        attempts++;
      }
    }

    // Normalize target URL to ensure it has a protocol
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

export const storage = new DatabaseStorage();
