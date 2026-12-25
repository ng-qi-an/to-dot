'use client';
import { links } from "@/lib/schema/schema";
import { useDashboard } from "./dashboard-provider";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "./ui/item";
import { ChevronRight, Copy, CornerDownRight } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { toast } from "./ui/toast";
import LinkDetailsDrawer from "./LinkDetailsDrawer";
import { useState } from "react";

export default function LinkCard({ link }: { link: typeof links.$inferSelect }) {
    const { hostname } = useDashboard();
    const [openDetails, setOpenDetails] = useState(false);
    const [linkData, setLinkData] = useState(link);
    return <>
        <Item variant="outline" className="flex w-full min-w-0 items-center justify-between gap-3 overflow-hidden bg-card raised">
            <ItemContent className="min-w-0 flex-1 overflow-hidden">
                <ItemTitle className="block w-full min-w-0 cursor-pointer tracking-wide truncate" onClick={()=> setOpenDetails(true)}><span className="text-foreground/70">{hostname}</span><span>/{linkData.slug}</span></ItemTitle>
                <ItemDescription className="block w-full min-w-0 overflow-hidden hover:underline">
                    <Link href={linkData.destination} target="_blank" rel="noopener noreferrer" title={linkData.destination} className="flex w-full min-w-0 items-center gap-1 text-xs cursor-pointer hover:text-foreground!">
                        <CornerDownRight className="size-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">
                            {linkData.destination}
                        </span>
                    </Link>
                </ItemDescription>
            </ItemContent>
            <ItemActions className="flex shrink-0 items-center">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    onClick={() => {
                        navigator.clipboard.writeText(`${hostname}/${linkData.slug}`);
                        toast.add({
                            title: "Link copied to clipboard",
                            type: "info",
                        });
                    }}
                >
                    <Copy />
                </Button>
                <Button variant="ghost" size="icon-sm" className="text-muted-foreground" onClick={()=> setOpenDetails(true)}>
                    <ChevronRight />
                </Button>
            </ItemActions>
        </Item>
        <LinkDetailsDrawer linkData={linkData} setLinkData={setLinkData} open={openDetails} onOpenChange={setOpenDetails} />
    </>;
}