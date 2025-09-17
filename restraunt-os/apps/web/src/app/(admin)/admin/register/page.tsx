"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AdminRegisterPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // TODO: call API for owner registration
    setTimeout(() => setIsLoading(false), 1200)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Content */}
      <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Restaurant name</label>
              <Input placeholder="e.g. NaanStop" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Owner name</label>
              <Input placeholder="Full name" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Phone</label>
              <Input placeholder="+1 555 000 0000" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Email</label>
              <Input type="email" placeholder="you@restaurant.com" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">City</label>
              <Input placeholder="City" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Address</label>
              <textarea placeholder="Street, area" className="h-24 w-full rounded-md border border-[#DBDBDB] bg-white px-3 py-3 text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Password</label>
              <Input type="password" placeholder="••••••••" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Confirm password</label>
              <Input type="password" placeholder="••••••••" className="h-14 border-[#DBDBDB] bg-white" required />
            </div>
            <div className="md:col-span-2 pt-2">
              <Button type="submit" className="w-full h-10 bg-neutral-900 text-white hover:bg-neutral-800" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
              <p className="text-center text-sm text-neutral-600 mt-3">
                Already have an account? {" "}
                <Link href="/admin/login" className="text-neutral-900 font-medium hover:underline">Sign in</Link>
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
