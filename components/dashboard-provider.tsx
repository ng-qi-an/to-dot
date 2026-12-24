'use client';
import { User } from "better-auth";
import { cn } from "cn";
import { createContext, useContext, useEffect, useState } from "react";

export type DashboardContextType = {
    user: User | null;
    hostname: string;
}

const DashboardContext = createContext({} as DashboardContextType);

export const useDashboard: () => DashboardContextType = ()=> useContext(DashboardContext);

export default function DashboardProvider({children, user}: {children: React.ReactNode, user: User | null}) {
    const [hostname, setHostname] = useState("");
    const [loaded, setLoaded] = useState(false);
    useEffect(()=>{
        setHostname(window.location.protocol + "//" + window.location.host);
        setLoaded(true);
    }, [])
    return <DashboardContext.Provider value={{user: user, hostname}}>
        <div className={cn("flex h-screen w-screen items-center justify-center bg-background z-20 fixed top-0 left-0 transition-all", loaded && "opacity-0 pointer-events-none")}>
            
        </div>
        {children}
    </DashboardContext.Provider>
}