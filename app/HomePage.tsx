'use client';
import Navbar from "@/components/Navbar";
import ShapeGrid from "@/components/ShapeGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { createLink } from "@/lib/actions/links";
import { links } from "@/lib/schema/schema";
import { ArrowDown, ArrowRight, Clock, Copy, LinkIcon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";
import localForage from "localforage";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getRelativeTime } from "@/lib/getRelativeTime";
export default function HomePage(){
  const [hostname, setHostname] = useState("");
  const [mounted, setMounted] = useState(false);
  const [creating, setCreating] = useState(false);
  const [destination, setDestination] = useState("");
  const [newLinkDetails, setNewLinkDetails] = useState<typeof links.$inferSelect | null>(null);
  const [recentLinks, setRecentLinks] = useState<typeof links.$inferSelect[]>([]);
  const [showRecents, setShowRecents] = useState(false);
  const { resolvedTheme } = useTheme();
  useEffect(()=>{
    setHostname(window.location.host);
    setMounted(true);
    (async()=>{
      const recentLinks = await localForage.getItem("recentLinks") as typeof links.$inferSelect[] || []
      await localForage.setItem("recentLinks", recentLinks.filter((link)=>link.expiresAt === null || link.expiresAt > new Date()));
      setRecentLinks(recentLinks.filter((link)=>link.expiresAt === null || link.expiresAt > new Date()));
    })();
  }, [])
  const isDark = resolvedTheme === "dark";
  return <div className="flex flex-col items-center h-screen">
    <div className="fixed top-0 left-0 w-screen h-screen -z-1">
      {mounted && <ShapeGrid
        shape="square"
        direction="down"
        lineColor={isDark ? "#2a2734" : "#dcdce49d"}
        hoverColor={isDark ? "#93c5fd" : "#60a5fa"}
        hoverFillColor={isDark ? "#93c5fd" : "#60a5fa"}
        fillOpacity={0.15}
        cellSize={44}
        speed={0.6}
        tiltX={0}
        tiltY={0}
        rainbow={false}
        lineWidth={1}
        radius={2}
        trail={0.9}
        glow={0}
        twinkle={0.2}
        fade={1}
        dpr={1}
        clickCascade={false}
        intro={false}
      />}
    </div>
    <Navbar/>
    <div className="w-full max-w-[1200px] h-full">
      <div className="h-full flex items-center px-20 gap-10">
        <div className="flex flex-col basis-[60%] min-w-0">
          <div className="flex items-end">
            <h1 className="text-primary text-6xl font-black">To.</h1>
            <p className="mb-0.5 text-muted-foreground">(to-dot)</p>
          </div>
          <p className="text-lg mt-2 ml-3.5">A straightforward URL shortener.</p>
          <form className="ml-3.5 mt-4 rounded-lg h-max flex" onSubmit={async(e)=>{
            e.preventDefault();
            setNewLinkDetails(null);
            if (!destination) return;
            setCreating(true);
            try {
              const data = await createLink({destination})
              setNewLinkDetails(data);
              setShowRecents(false);
              setDestination("");
              const recentLinks = await localForage.getItem("recentLinks") as typeof links.$inferSelect[] || []
              recentLinks.push(data);
              await localForage.setItem("recentLinks", recentLinks);
              setRecentLinks(recentLinks);
              toast.add({
                title: "Link created",
                description: `Your link has been created.`,
                type: "success"
              })
            } catch (e){
              toast.add({
                title: "Error creating link",
                description: e instanceof Error ? e.message : "There was an error creating your link. Please try again.",
                type: "error"
              })
            } finally {
              setCreating(false);
            }
          }}>
            <Input className="w-full h-12 px-4 text-base! bg-background!" placeholder="Paste your URL here" value={destination} onChange={(e)=>setDestination(e.target.value)} raised/>
            <Button className="ml-2 size-12" size="icon-lg" raised disabled={creating}>
              <ArrowRight className="size-5"/>
            </Button>
          </form>
          {newLinkDetails && <div className="ml-3.5 mt-2 flex flex-col p-3 bg-background border-2 rounded-lg raised">
            <span className="text-sm font-medium">Your link has been created:</span>
            <p className="text-sm text-muted-foreground">Your link expires in 24 hours. Create an account for permanent links.</p>
            <div className="flex items-center mt-1">
              <Link href={`${hostname}/${newLinkDetails.slug}`} target="_blank" rel="noopener noreferrer" className="flex group items-center gap-1  min-w-0 flex-1 overflow-hidden text-sm text-primary dark:text-foreground hover:underline">
                <LinkIcon className="size-3 shrink-0"/>
                <p className="text truncate hidden group-hover:block min-w-0 flex-1">{newLinkDetails.destination}</p>
                <p className="text truncate block group-hover:hidden min-w-0 flex-1">https://{hostname}/{newLinkDetails.slug}</p>
              </Link>
              <Button size="icon-xs" variant="ghost" className="ml-1 shrink-0 text-muted-foreground" onClick={()=>{
                navigator.clipboard.writeText(`${hostname}/${newLinkDetails.slug}`);
                toast.add({
                  title: "Link copied to clipboard",
                  type: "info",
                })
              }}>
                <Copy/>
              </Button>
            </div>
          </div>}
          {showRecents && <div className="ml-3.5 mt-2 flex flex-col p-3 bg-background border-2 rounded-lg raised">
            <span className="text-sm font-medium">Recent links</span>
            {recentLinks.length === 0 ? <p className="text-sm text-muted-foreground mt-1">No recent links.</p>
            : <div className="gap-0.5 flex flex-col max-h-[150px] mt-1 overflow-auto">
              {recentLinks.map((link)=>{
                const relativeExpiryDate = link.expiresAt && getRelativeTime(link.expiresAt);
                return <div className="flex items-center w-full min-w-0" key={link.id}>
                  <Link href={`${hostname}/${link.slug}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 min-w-0 flex-1 overflow-hidden text-sm text-primary dark:text-foreground hover:underline group">
                    <LinkIcon className="size-3 shrink-0 text-muted-foreground"/>
                    <p className="text truncate text-muted-foreground hidden group-hover:block min-w-0 flex-1">{link.destination}</p>
                    <p className="text truncate text-muted-foreground block group-hover:hidden min-w-0 flex-1">https://{hostname}/{link.slug}</p>
                  </Link>
                  {link.expiresAt && <Tooltip>
                    <TooltipTrigger>
                        <Clock className={`size-3 shrink-0 ${link.expiresAt < new Date() ? 'text-destructive' : 'text-muted-foreground'}`}/>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>This link {relativeExpiryDate?.direction == "past" ? "expired" : "will expire"} {relativeExpiryDate?.formatted}</p>
                    </TooltipContent>
                  </Tooltip>
                  }
                  <Button size="icon-xs" variant="ghost" className="ml-1 shrink-0 text-muted-foreground" onClick={()=>{
                    navigator.clipboard.writeText(`${hostname}/${link.slug}`);
                    toast.add({
                      title: "Link copied to clipboard",
                      type: "info",
                    })
                  }}>
                    <Copy/>
                  </Button>
                </div>
              })}
            </div>}
            
          </div>}
          <Button className="ml-3.5 mt-2 text-muted-foreground hover:bg-transparent! hover:underline" variant="ghost" onClick={()=>{
            setShowRecents(!showRecents);
            setNewLinkDetails(null);
          }}>
            {showRecents ? "Hide" : "Show"} recents
          </Button>
        </div>
        <div className="flex flex-col basis-[40%] min-w-0 items-center justify-center">
          <div className="p-2 rounded-md flex items-center border max-w-full raised bg-background!">
            <LinkIcon className="size-3 shrink-0 text-muted-foreground"/>
            <p className="text-sm ml-1 truncate text-muted-foreground">https://ridiculouslylonglink.com/superlonglink</p>
          </div>
          <ArrowDown className="my-4 text-muted-foreground" strokeWidth={1.5}/>
          <div className="p-3 rounded-md flex items-center border border-primary dark:border-border max-w-full raised raised-primary dark:raised-secondary bg-background!">
            <LinkIcon className="size-4 shrink-0 text-primary "/>
            <p className="text ml-2 truncate text-primary dark:text-foreground">https://{hostname}/shortened</p>
          </div>
        </div>
      </div>
    </div>
  </div>
}