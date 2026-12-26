import { db } from "@/lib/db"
import { getClientIp } from "@/lib/getClientIp"
import { links, visitors } from "@/lib/schema/schema"
import { generateId } from "better-auth"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"
import { after, NextRequest } from "next/server"


export async function GET(req: NextRequest, {params}: {params: Promise<{slug: string}>}){
    const { slug } = await params
    const [data] = await db.select().from(links).where(eq(links.slug, slug))
    const h = req.headers
    const userAgent = h.get('user-agent')
    if (data){
        if (data.expiresAt && new Date(data.expiresAt) < new Date()){
            if (data.deleteAutomatically){
                await db.delete(links).where(eq(links.id, data.id))
            }
            return redirect('/link-not-found')
        }
        after(async()=>{
            console.log("[LINK ANALYTICS]: Logging visitor data for link:", data.id);
            const ip = await getClientIp({
                headers: h
            });
            if (!ip){
                await db.insert(visitors).values({
                    id: generateId(16),
                    linkId: data.id,
                    userAgent: userAgent || "Unknown"
                })
                return
            }
            try {
                const response = await fetch(`http://ip-api.com/json/${ip}`)
                if (!response.ok){
                    console.error("[LINK ANALYTICS]: Failed to fetch geolocation data:", response.statusText);
                    await db.insert(visitors).values({
                        id: generateId(16),
                        linkId: data.id,
                        ipAddress: ip,
                        userAgent: userAgent || "Unknown"
                    })
                    return;
                }
                const geoData = await response.json();
                if (geoData.status != "success"){
                    console.error("[LINK ANALYTICS]: Failed to fetch geolocation data:", geoData.message);
                    await db.insert(visitors).values({
                        id: generateId(16),
                        linkId: data.id,
                        ipAddress: ip,
                        userAgent: userAgent || "Unknown"
                    })
                    return;
                }
                const { country, city, countryCode, timezone } = geoData;
                await db.insert(visitors).values({
                    id: generateId(16),
                    linkId: data.id,
                    ipAddress: ip,
                    country,
                    city,
                    countryCode,
                    timezone,
                    userAgent: userAgent || "Unknown"
                })
            } catch (error) {
                console.error("[LINK ANALYTICS]: Error fetching geolocation data:", error);
                await db.insert(visitors).values({
                    id: generateId(16),
                    linkId: data.id,
                    ipAddress: ip,
                    userAgent: userAgent || "Unknown"
                })
            }
        })
        return redirect(data.destination)
    } else {
        return redirect('/link-not-found') 
    }
}