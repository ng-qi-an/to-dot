import { boolean, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export * from "./auth-schema";

export const links = pgTable("links", {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => user.id),
    slug: text("slug").notNull(),
    aliases: jsonb("aliases").$type<string[]>().notNull(),
    destination: text("destination").notNull(),
    expiresAt: timestamp("expires_at"),
    deleteAutomatically: boolean("delete_automatically").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow()
})

export const visitors = pgTable("visitors", {
    id: text("id").primaryKey(),
    linkId: text("link_id").references(() => links.id),
    ipAddress: text("ip_address"),
    country: text("country"),
    city: text("city"),
    countryCode: text("country_code"),
    timezone: text("timezone"),
    userAgent: text("user_agent").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow()
})