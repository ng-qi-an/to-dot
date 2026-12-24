import { links } from "@/lib/schema/schema";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "./ui/drawer";
import { useDashboard } from "./dashboard-provider";
import { Button } from "./ui/button";
import { Clock, CopyIcon, DicesIcon, User, Users, X } from "lucide-react";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "./ui/field";
import { Input } from "./ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useState } from "react";
import { generateId } from "better-auth";
import { Switch } from "./ui/switch";
import toLocalDateTimeString from "@/lib/toLocalDateTimeString";
import { toast } from "./ui/toast";
import { toSafeSlug } from "@/lib/toSafeSlug";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./ui/empty";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "cn";

export default function LinkDetailsDrawer({link, open, onOpenChange}: {link: typeof links.$inferSelect, open: boolean, onOpenChange: (open: boolean) => void}) {
    const { hostname } = useDashboard();
    const isMobile = useIsMobile();
    const [destination, setDestination] = useState(link.destination);
    const [slug, setSlug] = useState(link.slug);
    const [expires, setExpires] = useState(!!link.expiresAt);
    const [expiryDate, setExpiryDate] = useState(link.expiresAt ? new Date(link.expiresAt) : new Date());
    return <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle={isMobile} swipeDirection={isMobile ? "down" : "right"}>
        <DrawerContent className={cn("", !isMobile ? "max-h-[calc(100vh-20px)] w-full max-w-[600px] mt-[10px]" : "")}>
            <DrawerHeader>
                <DrawerTitle>Manage link</DrawerTitle>
                <DrawerDescription>Viewing for <a href={`${hostname}/${link.slug}`} target="_blank" rel="noopener noreferrer" className="font-semibold tracking-wide hover:underline cursor-pointer">{hostname}/{link.slug}</a></DrawerDescription>
                <Button size="icon" className="absolute right-4" variant="ghost" onClick={()=>{
                    onOpenChange(false)
                }}><X/></Button>
            </DrawerHeader>
            <div className="flex-1 overflow-y-auto p-4 py-0 my-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div className="rounded-md bg-secondary flex justify-between py-2 px-3 items-center">
                        <span className="flex items-center text-muted-foreground"><Users className="size-3.5 text-muted-foreground mr-1.5"/>Visitors</span>
                        <span className="font-medium tracking-wide">12</span>
                    </div>
                    <div className="rounded-md  bg-secondary flex justify-between py-2 px-3 items-center">
                        <span className="flex items-center text-muted-foreground"><User className="size-3.5 text-muted-foreground mr-1.5"/>Unique <span className="ml-1">visits</span></span>
                        <span className="font-medium tracking-wide">12</span>
                    </div>
                    <div className="rounded-md  bg-secondary flex justify-between py-2 px-3 items-center col-span-2 sm:col-span-1">
                        <span className="flex items-center text-muted-foreground"><Clock className="size-3.5 text-muted-foreground mr-1.5"/>Recent</span>
                        <span className="font-medium tracking-wide">12</span>
                    </div>
                </div>
                <div className="p-4 rounded-md border mt-4">
                    <p className="text-base mb-1 font-medium">Link details</p>
                    <p className="mb-4 text-muted-foreground">Edit your link's configurations.</p>
                    <FieldGroup>
                        <Field>
                            <FieldLabel>Slug</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">{hostname} /</InputGroupAddon>
                                <InputGroupInput value={slug} onChange={(e) => setSlug(toSafeSlug(e.target.value))}/>
                                <InputGroupAddon align="inline-end">
                                <Tooltip>
                                        <TooltipTrigger render={<InputGroupButton onClick={()=>{
                                            window.navigator.clipboard.writeText(`${hostname}/${slug}`);
                                            toast.add({
                                                title: "Copied to clipboard",
                                                type: "info"
                                            })
                                        }}>
                                            <CopyIcon/>
                                        </InputGroupButton>}/>
                                        <TooltipContent>
                                            Copy the shortened URL to your clipboard.
                                        </TooltipContent>
                                    </Tooltip>
                                    <Tooltip>
                                        <TooltipTrigger render={<InputGroupButton onClick={()=>{
                                            setSlug(generateId(6));
                                        }}>
                                            <DicesIcon/>
                                        </InputGroupButton>}/>
                                        <TooltipContent>
                                            Generate a random slug for your link.
                                        </TooltipContent>
                                    </Tooltip>
                                </InputGroupAddon>
                            </InputGroup>
                            <FieldDescription>What your shortened URL should look like.</FieldDescription>
                        </Field>
                        <Field>
                            <FieldLabel>Destination URL</FieldLabel>
                            <Input placeholder="Paste your URL here" value={destination} onChange={(e) => setDestination(e.target.value)} type="url"/>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldLabel>Expires?</FieldLabel>
                            <Switch checked={expires} onCheckedChange={(e) => setExpires(e)}/>
                        </Field>
                        <Field>
                            <FieldLabel className={!expires ? "text-muted-foreground" : ""}>Expiry Date</FieldLabel>
                            <Input type="datetime-local" value={toLocalDateTimeString(expiryDate)} onChange={(e) => setExpiryDate(new Date(e.target.value))} disabled={!expires} required/>
                            <FieldDescription className={!expires ? "opacity-50" : ""}>This link is expiring in ... .</FieldDescription>
                        </Field>
                    </FieldGroup>
                    <Button className="w-full mt-4" variant="secondary">Save changes</Button>
                </div>
                <div className="p-4 rounded-md border mt-4">
                    <p className="text-base mb-1 font-medium">Visitors</p>
                    <p className="mb-4 text-muted-foreground">See who visited your link.</p>
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <Users/>
                            </EmptyMedia>
                            <EmptyTitle>No visitors yet</EmptyTitle>
                            <EmptyDescription>Once your link is shared, you'll see a list of visitors here.</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                </div>
                <Button className="w-full mt-4" variant="secondary">Show QR Code</Button>
            </div>
            <DrawerFooter className="flex flex-row">
                <Button variant="destructive" className="flex-1">Delete</Button>
                <Button variant="secondary" className="flex-1" onClick={()=>{
                    onOpenChange(false)
                }}>Dismiss</Button>
            </DrawerFooter>
        </DrawerContent>
    </Drawer>
}