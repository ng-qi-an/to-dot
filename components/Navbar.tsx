import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Button } from "./ui/button";
import AccountDropdown from "./AccountDropdown";

export default function Navbar({inDashboard}: {inDashboard?: boolean}) {
    return <div className="flex items-center w-full px-4 shrink-0 h-16 gap-2">
        <Link href={inDashboard ? "/dashboard" : "/"}>
            <h1 className="text-primary text-lg font-bold">To.</h1>
        </Link>
        <div className="flex-1"/>
        <ThemeToggle/>
        {inDashboard ? 
            <AccountDropdown/>
        : <>
            <Button
                raised
                variant="secondary"
                nativeButton={false}
                render={<Link href="/sign-in" />}
            >
                Sign in
            </Button>
            <Button raised nativeButton={false} render={<Link href="/sign-up" />}>
                Get started
            </Button>
        </>}
    </div>
}