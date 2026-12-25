import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { getClientIp } from "@/lib/getClientIp"
import { links, visitors } from "@/lib/schema/schema"
import { generateId } from "better-auth"
import { eq } from "drizzle-orm"
import { ArrowRight } from "lucide-react"
import { headers } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"
import { after } from "next/server"

export const instant = false;

export default async function CatchAllPage({params}: {params: Promise<{slug: string}>}){
    const { slug } = await params
    const [data] = await db.select().from(links).where(eq(links.slug, slug))
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const h = await headers()
    const userAgent = h.get('user-agent')

    if (data){
        after(async()=>{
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
        return <Empty className="h-screen">
            <EmptyHeader>
                <EmptyMedia>
                    <img src="/not-found-dog.svg" className="h-[300px]"/>
                </EmptyMedia>
                <EmptyTitle>Link not found</EmptyTitle>
                <EmptyDescription>The link you're trying to access does not exist or has expired. Try again later.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex flex-row justify-center gap-2">
                {!session?.user ? 
                <Link href='/'>
                    <Button variant="secondary" raised>Back to Home <ArrowRight/></Button>
                </Link>
                :
                <Link href='/dashboard'>
                    <Button variant="secondary" raised>Back to Dashboard <ArrowRight/></Button>
                </Link>}
            </EmptyContent>
        </Empty>
    }
}