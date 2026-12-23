import LinkCard from "@/components/LinkCard"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { db } from "@/lib/db"
import { links } from "@/lib/schema/schema"
import { desc } from "drizzle-orm"
import { Link } from "lucide-react"

export default async function LinksGrid(){
    const data = await db.select().from(links).orderBy(desc(links.updatedAt))
    return data.length > 0 ? 
    <div className="mt-2 grid grid-cols-2 gap-4">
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