import { jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export * from "./auth-schema";

export const links = pgTable("links", {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    aliases: jsonb("aliases").$type<string[]>().notNull(),
    destination: text("destination").notNull(),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow()
})