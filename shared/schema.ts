import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const links = pgTable("links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 8 }).notNull().unique(),
  targetUrl: text("target_url").notNull(),
  clicks: integer("clicks").notNull().default(0),
  lastClickedAt: timestamp("last_clicked_at"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertLinkSchema = createInsertSchema(links).omit({
  id: true,
  clicks: true,
  lastClickedAt: true,
  createdAt: true,
}).extend({
  code: z.string().min(6, "Code must be at least 6 characters").max(8, "Code must be at most 8 characters").regex(/^[A-Za-z0-9]+$/, "Code must contain only letters and numbers").optional().or(z.literal("")),
  targetUrl: z.string().min(1, "URL is required")
    .transform((val) => {
      // Add https:// if no protocol is present
      if (!val.match(/^https?:\/\//i)) {
        return `https://${val}`;
      }
      return val;
    })
    .pipe(z.string().url("Must be a valid URL")),
});

export type InsertLink = z.infer<typeof insertLinkSchema>;
export type Link = typeof links.$inferSelect;
