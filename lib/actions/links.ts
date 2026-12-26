'use server';

import { headers } from "next/headers";
import { auth } from "../auth";
import { generateId } from "better-auth";
import { db } from "../db";
import { links } from "../schema/schema";
import { toSafeSlug } from "../toSafeSlug";
import { and, eq, inArray, isNull } from "drizzle-orm";

export async function createLink({destination, slug, deleteAutomatically, expiresAt}: {destination: string, slug?: string, deleteAutomatically?: boolean, expiresAt?: Date | null}){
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
        deleteAutomatically: deleteAutomatically !== undefined ? deleteAutomatically : false,
        createdAt: new Date(),
        updatedAt: new Date()
    }
    if (!session || !session.user){
        payload.slug = toSafeSlug(generateId(6));
        payload.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        payload.deleteAutomatically = true;
    }
    if (!payload.slug){
        throw new Error("Slug is required");
    }
    await db.insert(links).values(payload);
    return payload;
}

export async function updateLink({id, destination, slug, deleteAutomatically, expiresAt}: {id: string, destination?: string, slug?: string, deleteAutomatically?: boolean, expiresAt?: Date | null}){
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
        deleteAutomatically: deleteAutomatically !== undefined ? deleteAutomatically : link.deleteAutomatically,
        expiresAt: expiresAt || link.expiresAt,
        updastedAt: new Date()
    }
    await db.update(links).set(payload).where(eq(links.id, id));
    return payload;
}

export async function deleteLink(id: string){
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (!session || !session.user){
        throw new Error("You must be logged in to delete a link");
    }
    await db.delete(links).where(and(eq(links.id, id), eq(links.userId, session.user.id)));
}

export async function convertGuestLinkToUserLink(linkIds: string[]){
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (!session || !session.user){
        throw new Error("You must be logged in to convert a guest link to a user link");
    }
    await db.update(links).set({
        userId: session.user.id,
        deleteAutomatically: false,
        expiresAt: null
    }).where(and(isNull(links.userId), inArray(links.id, linkIds)));
}