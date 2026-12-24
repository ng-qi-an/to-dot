import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Link, User, Users } from "lucide-react";

export default function StatCards(){
    return <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Total links</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">123</CardTitle>
                <CardAction>
                    <Link className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Number of links you have.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Total visitors</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">123</CardTitle>
                <CardAction>
                    <Users className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Times your links has been used.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Unique visitors</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">10</CardTitle>
                <CardAction>
                    <User className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Unique visits across your links.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Recent visits</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">10</CardTitle>
                <CardAction>
                    <Clock className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Visits in the past week.</CardDescription>
            </CardHeader>
        </Card>
    </div>
}