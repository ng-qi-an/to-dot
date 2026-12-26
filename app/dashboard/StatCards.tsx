import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Clock, Link, User, Users } from "lucide-react";
import { headers } from "next/headers";

export default async function StatCards(){
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const data = await db.query.links.findMany({
        where: {
            userId: session?.user.id
        },
        columns: {},
        with: {
            visitors: {
                orderBy: {
                    createdAt: "desc"
                },
                columns: {
                    ipAddress: true,
                    createdAt: true
                }
            }
        }
    })
    const allVisitors = data.flatMap(link => link.visitors);
    const uniqueVisitors = Array.from(new Set(allVisitors.map(visitor => visitor.ipAddress))).filter(ip => ip !== null);
    return <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Total links</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">{data.length}</CardTitle>
                <CardAction>
                    <Link className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Number of links you have.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Total visits</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">{allVisitors.length}</CardTitle>
                <CardAction>
                    <Users className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Times your links has been used.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Unique visitors</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">{uniqueVisitors.length}</CardTitle>
                <CardAction>
                    <User className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>Unique visits across your links.</CardDescription>
            </CardHeader>
        </Card>
        <Card className="rounded-lg" size="sm">
            <CardHeader>
                <CardDescription>Recent visits</CardDescription>
                <CardTitle className="text-2xl! font-semibold my-2">{allVisitors.filter((visitor)=> visitor.createdAt >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}</CardTitle>
                <CardAction>
                    <Clock className="size-4 text-muted-foreground"/>
                </CardAction>
                <CardDescription>All visits in the past 7 days.</CardDescription>
            </CardHeader>
        </Card>
    </div>
}