'use client';
import { links } from "@/lib/schema/schema";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useDashboard } from "./dashboard-provider";
import { Item, ItemActions, ItemContent, ItemDescription, ItemHeader, ItemTitle } from "./ui/item";
import { ChevronRight, CornerDownRight, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

export default function LinkCard({link}: {link: typeof links.$inferSelect}){
    const { hostname } = useDashboard();
    return <Item variant="outline" className="w-full bg-card">
        <ItemContent>
            <ItemTitle className="w-full cursor-pointer">{hostname}/{link.slug}</ItemTitle>
            <ItemDescription className="hover:underline">
                <Link href={link.destination} target="_blank" rel="noopener noreferrer" className="flex gap-1 items-center hover:text-foreground! cursor-pointer text-xs">
                    <CornerDownRight className="size-4"/>{link.destination}
                </Link>
            </ItemDescription>
        </ItemContent>
        <ItemActions>
            <Link href={hostname+"/"+link.slug} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
                    <ExternalLink/>
                </Button>
            </Link>
            <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
                <ChevronRight/>
            </Button>
        </ItemActions>
    </Item>
}