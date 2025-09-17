"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // TODO: call API
    setTimeout(() => setIsLoading(false), 1200)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Content */}
      <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <form onSubmit={handleSubmit} className="w-full max-w-xl">
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-neutral-800">Email</label>
              <Input id="email" type="email" placeholder="you@restaurant.com" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-neutral-800">Password</label>
              <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="h-14 border-[#DBDBDB] bg-white" required />
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-sm text-neutral-600">
                  <input type="checkbox" className="rounded border-gray-300" onChange={(e) => setShowPassword(e.target.checked)} />
                  Show password
                </label>
                <Link href="#" className="text-sm text-neutral-700 hover:underline">Forgot password?</Link>
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" className="w-full h-10 bg-neutral-900 text-white hover:bg-neutral-800" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>
            <p className="text-center text-sm text-neutral-600">
              Don&apos;t have an account? {" "}
              <Link href="/admin/register" className="text-neutral-900 font-medium hover:underline">Create one</Link>
            </p>
          </div>
        </form>
      </main>
    </div>
  )
}
