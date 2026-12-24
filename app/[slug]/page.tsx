import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { links } from "@/lib/schema/schema"
import { eq } from "drizzle-orm"
import { ArrowRight, Home, LinkBroken } from "lucide-react"
import { headers } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"

export const instant = false;

export default async function CatchAllPage({params}: {params: Promise<{slug: string}>}){
    const { slug } = await params
    const [data] = await db.select().from(links).where(eq(links.slug, slug))
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (data){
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