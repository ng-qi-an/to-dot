import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import HomePage from "./HomePage";
import { redirect } from "next/navigation";

export const instant = false;

export default async function Index(){
  const session  = await auth.api.getSession({
    headers: await headers()
  })
  if (session && session.user){
    return redirect("/dashboard")
  } else {
    return <HomePage/>
  }
}