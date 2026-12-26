'use client';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUp, DicesIcon } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { useDashboard } from "@/components/dashboard-provider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";
import { generateId } from "better-auth";
import toLocalDateTimeString from "@/lib/toLocalDateTimeString";
import { toast } from "@/components/ui/toast";
import { createLink } from "@/lib/actions/links";
import revalidateData from "@/lib/actions/revalidateData";
import { toSafeSlug } from "@/lib/toSafeSlug";

export default function NewLinkForm(){
    const [destination, setDestination] = useState("");
    const [slug, setSlug] = useState("");
    const [expires, setExpires] = useState(false);
    const [expiryDate, setExpiryDate] = useState<Date>(new Date());
    const [deleteAutomatically, setDeleteAutomatically] = useState(false);
    const [openCreateDialog, setOpenCreateDialog] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const { hostname } = useDashboard();
    return <>
        <Dialog open={openCreateDialog} onOpenChange={setOpenCreateDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a new link</DialogTitle>
                    <DialogDescription>Fill out the form below to create a new link.</DialogDescription>
                </DialogHeader>
                <form className="contents" onSubmit={async(e)=>{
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
                    setSubmitting(true);
                    try {
                        const payload = await createLink({destination, slug, expiresAt: expires ? expiryDate : null, deleteAutomatically: expires ? deleteAutomatically : false});
                        await revalidateData("/dashboard");
                        setSubmitting(false);
                        setOpenCreateDialog(false);
                        setDestination("");
                        setSlug("");
                        setExpires(false);
                        setExpiryDate(new Date());
                        setDeleteAutomatically(false);
                        toast.add({
                            title: "Link created",
                            description: "Your link has been created successfully.",
                            type: "success"
                        })
                    } catch (e) {
                        setSubmitting(false);
                        toast.add({
                            title: "Error creating link",
                            description: e instanceof Error ? e.message : "There was an error creating your link. Please try again.",
                            type: "error"
                        })
                    }
                }}>
                    <FieldGroup>
                        <Field>
                            <FieldLabel>Destination URL</FieldLabel>
                            <Input placeholder="Paste your URL here" value={destination} onChange={(e) => setDestination(e.target.value)} type="url"/>
                        </Field>
                        <Field>
                            <FieldLabel>Slug</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon align="inline-start">{hostname} /</InputGroupAddon>
                                <InputGroupInput autoFocus value={slug} onChange={(e) => setSlug(toSafeSlug(e.target.value))}/>
                                <InputGroupAddon align="inline-end">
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
                        <Field orientation="horizontal">
                            <FieldLabel>Expires?</FieldLabel>
                            <Switch checked={expires} onCheckedChange={(e) => setExpires(e)}/>
                        </Field>
                        <Field>
                            <FieldLabel className={!expires ? "text-muted-foreground" : ""}>Expiry Date</FieldLabel>
                            <Input type="datetime-local" value={toLocalDateTimeString(expiryDate)} onChange={(e) => setExpiryDate(new Date(e.target.value))} disabled={!expires} required/>
                            <FieldDescription className={!expires ? "opacity-50" : ""}>The link is unreachable past this date.</FieldDescription>
                        </Field>
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <FieldLabel className={!expires ? "text-muted-foreground" : ""}>Delete automatically?</FieldLabel>
                                <Switch checked={deleteAutomatically} onCheckedChange={(e) => setDeleteAutomatically(e)} disabled={!expires}/>
                            </div>
                            <FieldDescription className={!expires ? "opacity-50" : ""}>The link will be deleted if expired on the next visit.</FieldDescription>
                        </div>
                    </FieldGroup>
                    <DialogFooter>
                        <Button variant="secondary" raised>Cancel</Button>
                        <Button disabled={!destination || !slug || submitting} raised type="submit">Submit <ArrowRight/></Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
        <form className="fixed bottom-6 w-[calc(100vw-32px)] max-w-[450px] -translate-x-1/2 left-1/2 flex items-center gap-2" onSubmit={(e)=>{
            e.preventDefault();
            setOpenCreateDialog(true);
        }}>
            <Input placeholder="Paste your URL here" value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full h-10 px-3 bg-background!" type="url" raised/>
            <Button size="icon-lg" className="size-10" type="submit" variant={destination ? "default" : "secondary"} disabled={!destination} raised>
                <ArrowUp className="size-4"/>
            </Button>
        </form>
    </>
}