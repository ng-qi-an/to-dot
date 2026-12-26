import StatCards from "./StatCards";
import LinksGrid from "./LinksGrid";
import { Suspense } from "react";
import NewLinkForm from "./NewLinkForm";

export default function DashboardPage(){
    return <div className="flex-1 min-h-0 w-full flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex-1 overflow-auto px-4 pt-4 pb-24 sm:pt-12">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <Suspense>
                <StatCards/>
            </Suspense>
            <p className="font-semibold mt-6">Your links</p>
            <Suspense>
                <LinksGrid/>
            </Suspense>
        </div>
        <NewLinkForm/>
    </div>
}