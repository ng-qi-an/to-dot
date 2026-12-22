'use client';
import Link from "next/link"
import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { useState } from "react"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <div className="flex flex-1 items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <Card>
            <CardHeader>
              <CardTitle>Create an account</CardTitle>
              <CardDescription>
                Enter your email below to create your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={async(e)=>{
                e.preventDefault();
                setLoading(true);
                try {
                  const { data, error } = await authClient.signUp.email({email, password, name});
                  if (data){
                    router.push("/dashboard");
                  } else if (error){
                    console.log(error);
                    toast.add({
                      title: "Sign up failed",
                      description: error.message,
                      type: "error",
                    })
                  }
                } catch (error) {
                  console.error("Error during sign up:", error);
                  toast.add({
                    title: "Sign up failed",
                    description: "An error occurred during sign up. Please try again.",
                    type: "error",
                  })
                }
                setLoading(false);
              }}>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      autoComplete="name"
                      value={name}
                      onChange={(e)=>setName(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john-doe@example.com"
                      autoComplete="email"
                      value={email}
                      onChange={(e)=>setEmail(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="new-password"
                      value={password}
                      onChange={(e)=>setPassword(e.target.value)}
                      required
                    />
                    <FieldDescription>
                      You can add a passkey to your account after signing up.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <Button type="submit" raised disabled={loading}>
                      Create account
                    </Button>
                    <FieldDescription className="text-center">
                      Already have an account?{" "}
                      <Link href="/sign-in">Sign in</Link>
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
