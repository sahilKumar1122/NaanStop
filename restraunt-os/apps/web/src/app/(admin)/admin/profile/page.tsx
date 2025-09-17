"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function OwnerProfilePage() {
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    // TODO: call API to save profile
    setTimeout(() => setIsSaving(false), 1200)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <form onSubmit={handleSave} className="w-full max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Restaurant name</label>
              <Input placeholder="NaanStop" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Description</label>
              <textarea placeholder="Short description" className="h-24 w-full rounded-md border border-[#DBDBDB] bg-white px-3 py-3 text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Contact email</label>
              <Input type="email" placeholder="contact@naanstop.com" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Phone</label>
              <Input placeholder="+1 555 000 0000" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">City</label>
              <Input placeholder="City" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-800">Postal code</label>
              <Input placeholder="Zip / Postal" className="h-14 border-[#DBDBDB] bg-white" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Address</label>
              <textarea placeholder="Street, area" className="h-24 w-full rounded-md border border-[#DBDBDB] bg-white px-3 py-3 text-sm" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-neutral-800">Logo (optional)</label>
              <input type="file" className="block w-full text-sm text-neutral-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-neutral-900 file:text-white hover:file:bg-neutral-800" />
            </div>
            <div className="md:col-span-2 pt-2">
              <Button type="submit" className="w-full h-10 bg-neutral-900 text-white hover:bg-neutral-800" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save profile"}
              </Button>
              <p className="text-center text-sm text-neutral-600 mt-3">
                You can update these details later in Settings.
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
