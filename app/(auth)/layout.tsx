import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

export default async function AuthLayout({children}: {children: React.ReactNode}) {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session || !session.user) {
        return children
    } else {
        return redirect("/dashboard")
    }
}