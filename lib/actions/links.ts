'use server';

import { headers } from "next/headers";
import { auth } from "../auth";
import { generateId } from "better-auth";
import { db } from "../db";
import { links } from "../schema/schema";
import { toSafeSlug } from "../toSafeSlug";
import { and, eq } from "drizzle-orm";

export async function createLink({destination, slug, expiresAt}: {destination: string, slug?: string, expiresAt?: Date | null}){
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (expiresAt && expiresAt < new Date()){
        throw new Error("Expiry date must be in the future");
    }
    const payload = {
        id: generateId(12),
        userId: session?.user?.id || null,
        destination,
        slug: slug ? toSafeSlug(slug) : "",
        aliases: [],
        expiresAt: expiresAt || null,
    }
    if (!session || !session.user){
        payload.slug = toSafeSlug(generateId(6));
    }
    if (!payload.slug){
        throw new Error("Slug is required");
    }
    await db.insert(links).values(payload);
}

export async function updateLink({id, destination, slug, expiresAt}: {id: string, destination?: string, slug?: string, expiresAt?: Date | null}){
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (!session || !session.user){
        throw new Error("You must be logged in to update a link");
    }
    const [link] = await db.select().from(links).where(and(eq(links.id, id), eq(links.userId, session.user.id)))
    if (!link){
        throw new Error("Link not found or you do not own it.");
    }
    if (expiresAt && expiresAt < new Date()){
        throw new Error("Expiry date must be in the future");
    }
    const payload = {
        destination: destination || link.destination,
        slug: slug ? toSafeSlug(slug) : link.slug,
        expiresAt: expiresAt || link.expiresAt,
    }
    await db.update(links).set(payload).where(eq(links.id, id));
    return payload;
}