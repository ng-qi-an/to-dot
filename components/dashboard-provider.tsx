'use client';
import { User } from "better-auth";
import { createContext, useContext, useEffect, useState } from "react";

export type DashboardContextType = {
    user: User | null;
    hostname: string;
}

const DashboardContext = createContext({} as DashboardContextType);

export const useDashboard: () => DashboardContextType = ()=> useContext(DashboardContext);

export default function DashboardProvider({children, user}: {children: React.ReactNode, user: User | null}) {
    const [hostname, setHostname] = useState("");
    useEffect(()=>{
        setHostname(window.location.protocol + "//" + window.location.host);
    }, [])
    return <DashboardContext.Provider value={{user: user, hostname}}>
        {children}
    </DashboardContext.Provider>
}