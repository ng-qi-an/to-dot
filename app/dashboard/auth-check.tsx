import DashboardProvider from "@/components/dashboard-provider"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function DashboardAuthCheck({children}: {children: React.ReactNode}) {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session || !session.user) {
        return redirect("/auth/sign-in")
    } else {
        return <DashboardProvider user={session.user}>
            {children}
        </DashboardProvider>
    }
}