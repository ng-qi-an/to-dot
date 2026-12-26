import LinkCard from "@/components/LinkCard"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { Link } from "lucide-react"
import { headers } from "next/headers"

export default async function LinksGrid(){
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const data = await db.query.links.findMany({
        where: {
            userId: session?.user.id
        },
        with: {
            visitors: {
                orderBy: {
                    createdAt: "desc"
                }
            }
        },
        orderBy: {
            updatedAt: "desc"
        }
    })
    return data.length > 0 ? 
    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map(link=>{
            return <LinkCard key={link.id} link={link}/>
        })}
    </div> 
    :   <Empty className="h-full max-h-[400px]">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Link/>
                </EmptyMedia>
                <EmptyTitle>No links yet</EmptyTitle>
                <EmptyDescription>Paste a URL in the input below to create your first link.</EmptyDescription>
            </EmptyHeader>
        </Empty>
}