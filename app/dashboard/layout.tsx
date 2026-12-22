import Navbar from "@/components/Navbar";
import DashboardAuthCheck from "./auth-check";

export default function DashboardLayout({children}: {children: React.ReactNode}) {
    return <DashboardAuthCheck>
        <div>
            <Navbar/>
            {children}
        </div>
    </DashboardAuthCheck>
}