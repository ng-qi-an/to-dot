'use client';

import { toast } from "@/components/ui/toast";
import { convertGuestLinkToUserLink } from "@/lib/actions/links";
import revalidateData from "@/lib/actions/revalidateData";
import { authClient } from "@/lib/auth-client";
import { links } from "@/lib/schema/schema";
import localforage from "localforage";
import { useEffect } from "react";

export default function SaveGuestLinks(){
    useEffect(()=>{
        (async()=>{
            console.log("Checking for guest links to save...")
            const recentLinks = await localforage.getItem("recentLinks") as typeof links.$inferSelect[] || []
            if (recentLinks.length > 0){
                try {
                    await convertGuestLinkToUserLink(recentLinks.map(link=>link.id));
                    await localforage.removeItem("recentLinks")
                    toast.add({
                        title: "Guest links saved",
                        description: "Your guest links have been synced to your account.",
                        type: "success"
                    })
                    await revalidateData(window.location.pathname)
                } catch (error) {
                    console.error("Error converting guest links to user links:", error);
                }
            }
        })();
    }, [])
    return <></>;
}