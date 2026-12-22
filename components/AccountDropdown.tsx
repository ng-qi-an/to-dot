'use client';
import { authClient } from "@/lib/auth-client";
import { useDashboard } from "./dashboard-provider";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { LogOut, Settings } from "lucide-react";

export default function AccountDropdown() {
    const { user } = useDashboard();
    const router = useRouter();
    if (!user){
        return <p>Loading...</p>
    }
    return <DropdownMenu>
        <DropdownMenuTrigger>
            <Avatar>
                <AvatarFallback>{user.name.split(" ")[0]?.charAt(0)+user.name.split(" ")[1]?.charAt(0)}</AvatarFallback>
            </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem><Settings/> Settings</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={async ()=>{
                await authClient.signOut();
                router.push("/");
            }}><LogOut/> Sign out</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
}