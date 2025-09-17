"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  const router = useRouter()

  const onSubmitTakeaway = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const restaurant = String(data.get("restaurant") || "").trim()
    if (!restaurant) return
    router.push(`/takeaway/${encodeURIComponent(restaurant)}`)
  }

  const onSubmitDineIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const restaurant = String(data.get("restaurant") || "").trim()
    const table = String(data.get("table") || "").trim()
    const code = String(data.get("code") || "").trim()
    if (!restaurant || !table) return
    const path = `/t/${encodeURIComponent(restaurant)}/${encodeURIComponent(table)}${code ? `?code=${encodeURIComponent(code)}` : ""}`
    router.push(path)
  }

  const onSubmitStatus = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const orderId = String(data.get("orderId") || "").trim()
    if (!orderId) return
    router.push(`/status/${encodeURIComponent(orderId)}`)
  }

  return (
    <div className="min-h-[calc(100vh-56px)] bg-gray-50">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Restaurant Operating System</h1>
          <p className="text-gray-600 mt-2">Quick links and launchers for all app sections</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <h2 className="font-semibold mb-2">Admin</h2>
            <div className="flex flex-col gap-2">
              <Link href="/admin/login" className="text-blue-600 hover:underline">Login</Link>
              <Link href="/admin/register" className="text-blue-600 hover:underline">Register</Link>
              <Link href="/admin/profile" className="text-blue-600 hover:underline">Profile</Link>
              <Link href="/admin/dashboard" className="text-blue-600 hover:underline">Dashboard</Link>
              <Link href="/admin/menu" className="text-blue-600 hover:underline">Menu Management</Link>
              <Link href="/admin/orders" className="text-blue-600 hover:underline">Orders</Link>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <h2 className="font-semibold mb-4">Takeaway</h2>
            <form onSubmit={onSubmitTakeaway} className="space-y-3">
              <Input name="restaurant" placeholder="Restaurant slug (e.g. naanstop)" className="h-10" />
              <Button type="submit" className="w-full">Go to Takeaway</Button>
            </form>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <h2 className="font-semibold mb-4">Dine-in</h2>
            <form onSubmit={onSubmitDineIn} className="space-y-3">
              <Input name="restaurant" placeholder="Restaurant slug" className="h-10" />
              <Input name="table" placeholder="Table number" className="h-10" />
              <Input name="code" placeholder="Optional table code" className="h-10" />
              <Button type="submit" className="w-full">Open Table</Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-lg border p-6">
            <h2 className="font-semibold mb-4">Order Status</h2>
            <form onSubmit={onSubmitStatus} className="space-y-3">
              <Input name="orderId" placeholder="Order ID" className="h-10" />
              <Button type="submit" className="w-full">Track Order</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
