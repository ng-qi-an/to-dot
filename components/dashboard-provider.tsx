'use client';
import { User } from "better-auth";
import { createContext, useContext } from "react";

export type DashboardContextType = {
    user: User | null;
}

const DashboardContext = createContext({} as DashboardContextType);

export const useDashboard: () => DashboardContextType = ()=> useContext(DashboardContext);

export default function DashboardProvider({children, user}: {children: React.ReactNode, user: User | null}) {
    return <DashboardContext.Provider value={{user: user}}>
        {children}
    </DashboardContext.Provider>
}