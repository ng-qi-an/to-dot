import { links, visitors as visitorsSchema } from "@/lib/schema/schema";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "./ui/drawer";
import { useDashboard } from "./dashboard-provider";
import { Button } from "./ui/button";
import { Clock, CopyIcon, DicesIcon, User, Users, X } from "lucide-react";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "./ui/field";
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
import { deleteLink, updateLink } from "@/lib/actions/links";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { UAParser } from 'ua-parser-js';
import { getRelativeTime } from "@/lib/getRelativeTime";
import revalidateData from "@/lib/actions/revalidateData";

export default function LinkDetailsDrawer({linkData, setLinkData, open, visitors, onOpenChange}: {linkData: typeof links.$inferSelect, setLinkData: (linkData: typeof links.$inferSelect) => void, visitors: typeof visitorsSchema.$inferSelect[], open: boolean, onOpenChange: (open: boolean) => void}) {
    const { hostname } = useDashboard();
    const isMobile = useIsMobile();
    const [destination, setDestination] = useState(linkData.destination);
    const [slug, setSlug] = useState(linkData.slug);
    const [expires, setExpires] = useState(!!linkData.expiresAt);
    const [expiryDate, setExpiryDate] = useState(linkData.expiresAt ? new Date(linkData.expiresAt) : new Date());
    const [deleteAutomatically, setDeleteAutomatically] = useState(linkData.deleteAutomatically);
    const relativeExpiryDate = getRelativeTime(expiryDate);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const uniqueVisitors = Array.from(new Set(visitors.map(visitor => visitor.ipAddress))).filter(ip => ip !== null);
    return <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle={isMobile} swipeDirection={isMobile ? "down" : "right"}>
        <DrawerContent className={cn("", !isMobile ? "max-h-[calc(100vh-20px)] w-[50vw] max-w-[800px] min-w-[500px] mt-[10px]" : "")}>
            <DrawerHeader>
                <DrawerTitle>Manage link</DrawerTitle>
                <DrawerDescription>Viewing for <a href={`${hostname}/${linkData.slug}`} target="_blank" rel="noopener noreferrer" className="font-semibold tracking-wide hover:underline cursor-pointer">{hostname}/{linkData.slug}</a></DrawerDescription>
                <Button size="icon" className="absolute right-4" variant="ghost" onClick={()=>{
                    onOpenChange(false)
                }}><X/></Button>
            </DrawerHeader>
            <div className="flex-1 overflow-y-auto p-4 py-0 my-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div className="rounded-md bg-secondary flex justify-between py-2 px-3 items-center">
                        <span className="flex items-center text-muted-foreground"><Users className="size-3.5 text-muted-foreground mr-1.5"/>Visitors</span>
                        <span className="font-medium tracking-wide">{visitors.length}</span>
                    </div>
                    <div className="rounded-md  bg-secondary flex justify-between py-2 px-3 items-center">
                        <span className="flex items-center text-muted-foreground"><User className="size-3.5 text-muted-foreground mr-1.5"/>Unique <span className="ml-1">visits</span></span>
                        <span className="font-medium tracking-wide">{uniqueVisitors.length}</span>
                    </div>
                    <div className="rounded-md  bg-secondary flex justify-between py-2 px-3 items-center col-span-2 sm:col-span-1">
                        <span className="flex items-center text-muted-foreground"><Clock className="size-3.5 text-muted-foreground mr-1.5"/>Recent</span>
                        <span className="font-medium tracking-wide">{visitors.filter((visitor)=> visitor.createdAt >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}</span>
                    </div>
                </div>
                <form className="p-4 rounded-md border mt-4" onSubmit={async(e)=>{
                    e.preventDefault();
                    if (!destination || !slug || (expires && !expiryDate)){
                        return toast.add({
                            title: "Missing fields",
                            description: "Please fill out all required fields.",
                            type: "error"
                        })
                    };
                    if (expires && expiryDate < new Date()){
                        return toast.add({
                            title: "Invalid expiry date",
                            description: "Expiry date must be in the future.",
                            type: "error"
                        })
                    }
                    setSaving(true);
                    try {
                        await updateLink({id: linkData.id, destination, slug, expiresAt: expires ? expiryDate : null, deleteAutomatically: expires ? deleteAutomatically : false});
                        setSaving(false);
                        setLinkData({
                            ...linkData,
                            destination,
                            slug,
                            deleteAutomatically: expires ? deleteAutomatically : false,
                            expiresAt: expires ? expiryDate : null
                        });
                        toast.add({
                            title: "Link updated",
                            description: "Your link has been updated successfully.",
                            type: "success"
                        })
                    } catch (e) {
                        toast.add({
                            title: "Error updating link",
                            description: e instanceof Error ? e.message : "There was an error updating your link. Please try again.",
                            type: "error"
                        })
                    }
                }}>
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
                                            Generate a random slug for your linkData.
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
                            <FieldDescription className={!expires ? "opacity-50" : ""}>This link {relativeExpiryDate.direction == "past" ? "expired" : "will expire"} {relativeExpiryDate.formatted}.</FieldDescription>
                        </Field>
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <FieldLabel className={!expires ? "text-muted-foreground" : ""}>Delete automatically?</FieldLabel>
                                <Switch checked={deleteAutomatically} onCheckedChange={(e) => setDeleteAutomatically(e)} disabled={!expires}/>
                            </div>
                            <FieldDescription className={!expires ? "opacity-50" : ""}>The link will be deleted if expired on the next visit.</FieldDescription>
                        </div>
                    </FieldGroup>
                    <Button className="w-full mt-4" variant="secondary" type="submit" disabled={saving}>Save changes</Button>
                </form>
                <div className="p-4 rounded-md border mt-4">
                    <p className="text-base mb-1 font-medium">Visitors</p>
                    <p className="mb-4 text-muted-foreground">See who visited your link.</p>
                    {visitors.length > 0 ? <Table className="max-h-[300px] overflow-y-auto">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date visited</TableHead>
                                <TableHead>IP address</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Timezone</TableHead>
                                <TableHead>Browser</TableHead>
                                <TableHead>Operating system</TableHead>
                                <TableHead>Device</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {visitors.map((visitor)=>{
                                const ua = new UAParser(visitor.userAgent);
                                const device = ua.getDevice()
                                return <TableRow key={visitor.id}>
                                    <TableCell>{visitor.createdAt.toLocaleString(undefined, {dateStyle: "long", timeStyle: "short"})}</TableCell>      
                                    <TableCell>{visitor.ipAddress || "Unknown"}</TableCell>
                                    <TableCell>{visitor.city || "Unknown"}, {visitor.country || "Unknown"}</TableCell>
                                    <TableCell>{visitor.timezone || "Unknown"}</TableCell>
                                    <TableCell>{ua.getBrowser().name || "Unknown"}</TableCell>
                                    <TableCell>{ua.getOS().name || "Unknown"}</TableCell>
                                    <TableCell>{device.type || "Unknown"}({device.vendor || "Unknown vendor"})</TableCell>
                                </TableRow>
                            })}
                        </TableBody>
                    </Table>
                    :<Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <Users/>
                            </EmptyMedia>
                            <EmptyTitle>No visitors yet</EmptyTitle>
                            <EmptyDescription>Once your link is shared, you'll see a list of visitors here.</EmptyDescription>
                        </EmptyHeader>
                    </Empty>}
                </div>
                <Button className="w-full mt-4" variant="secondary">Show QR Code</Button>
            </div>
            <DrawerFooter className="flex flex-row">
                <Button variant="destructive" className="flex-1" onClick={async()=>{
                    setDeleting(true);
                    try {
                        await deleteLink(linkData.id);
                        onOpenChange(false);
                        toast.add({
                            title: "Link deleted",
                            description: "Your link has been deleted successfully.",
                            type: "success"
                        })
                        revalidateData("/dashboard");
                    } catch (e) {
                        toast.add({
                            title: "Error deleting link",
                            description: e instanceof Error ? e.message : "There was an error deleting your link. Please try again.",
                            type: "error"
                        })
                    } finally {
                        setDeleting(false);
                    }
                }}>Delete</Button>
                <Button variant="secondary" className="flex-1" onClick={()=>{
                    onOpenChange(false)
                }}>Dismiss</Button>
            </DrawerFooter>
        </DrawerContent>
    </Drawer>
}