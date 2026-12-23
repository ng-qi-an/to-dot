import Navbar from "@/components/Navbar";
import DashboardAuthCheck from "./auth-check";
import { Suspense } from "react";

export default function DashboardLayout({children}: {children: React.ReactNode}) {
    return <Suspense>
        <DashboardAuthCheck>
            <div className="h-screen flex flex-col">
                <Navbar inDashboard/>
                {children}
            </div>
        </DashboardAuthCheck>
    </Suspense>
}