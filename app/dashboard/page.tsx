import StatCards from "./StatCards";
import LinksGrid from "./LinksGrid";
import { Suspense } from "react";
import NewLinkForm from "./NewLinkForm";

export default function DashboardPage(){
    return <div className="h-full w-full flex flex-col items-center">
        <div className="w-full max-w-[1200px] h-full overflow-auto px-4 pt-12">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <StatCards/>
            <p className="font-semibold mt-6">Your links</p>
            <Suspense>
                <LinksGrid/>
            </Suspense>
        </div>
        <NewLinkForm/>
    </div>
}