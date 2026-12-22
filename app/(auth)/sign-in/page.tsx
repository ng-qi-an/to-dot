'use client';
import Link from "next/link"
import { KeyRound } from "lucide-react"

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
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

export default function SignInPage() {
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
              <CardTitle>Sign in to your account</CardTitle>
              <CardDescription>
                Enter your email below or use a passkey to sign in
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={async(e)=>{
                e.preventDefault();
                setLoading(true);
                try {
                  const { data, error } = await authClient.signIn.email({email, password});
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
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john-doe@example.com"
                      autoComplete="username webauthn"
                      value={email}
                      onChange={(e)=>setEmail(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password webauthn"
                      value={password}
                      onChange={(e)=>setPassword(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <Button type="submit" raised>
                      Sign in
                    </Button>
                    <Button variant="secondary" type="button" raised>
                      <KeyRound />
                      Sign in with Passkey
                    </Button>
                    <FieldDescription className="text-center">
                      Don&apos;t have an account?{" "}
                      <Link href="/sign-up">Sign up</Link>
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
