import Navbar from "@/components/Navbar";
import DashboardAuthCheck from "./auth-check";
import { Suspense } from "react";
import SaveGuestLinks from "./SaveGuestLinks";

export default function DashboardLayout({children}: {children: React.ReactNode}) {
    return <Suspense>
        <DashboardAuthCheck>
            <div className="h-screen flex flex-col">
                <Navbar inDashboard/>
                <SaveGuestLinks/>
                {children}
            </div>
        </DashboardAuthCheck>
    </Suspense>
}