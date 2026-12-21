'use client';
import { useTheme } from "next-themes";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { LaptopMinimal, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

export default function ThemeToggle(){
    const {theme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(()=>{
        setMounted(true);
    }, [])
    return mounted && <DropdownMenu>
        <DropdownMenuTrigger render={
            <Button variant="ghost" size="icon">
                {theme == "system" ? <LaptopMinimal/> : theme == "light" ? <Sun/> : <Moon/>}
            </Button>}
        />
        <DropdownMenuContent>
            <DropdownMenuCheckboxItem checked={theme == "system"} onCheckedChange={(checked)=>checked && setTheme("system")}>
                <LaptopMinimal className="mr-2"/>
                System
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={theme == "light"} onCheckedChange={(checked)=>checked && setTheme("light")}>
                <Sun className="mr-2"/>
                Light
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={theme == "dark"} onCheckedChange={(checked)=>checked && setTheme("dark")}>
                <Moon className="mr-2"/>
                Dark
            </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
    </DropdownMenu>
}