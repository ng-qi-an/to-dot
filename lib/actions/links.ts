'use server';

import { headers } from "next/headers";
import { auth } from "../auth";
import { generateId } from "better-auth";
import { db } from "../db";
import { links } from "../schema/schema";

export async function createLink({destination, slug, expiresAt}: {destination: string, slug?: string, expiresAt?: Date | null}){
    const session = await auth.api.getSession({
        headers: await headers()
    });
    const payload = {
        id: generateId(12),
        userId: session?.user?.id || null,
        destination,
        slug: slug || "",
        aliases: [],
        expiresAt: expiresAt || null,
    }
    if (!session || !session.user){
        payload.slug = generateId(6);
    }
    if (!payload.slug){
        throw new Error("Slug is required");
    }
    await db.insert(links).values(payload);
}