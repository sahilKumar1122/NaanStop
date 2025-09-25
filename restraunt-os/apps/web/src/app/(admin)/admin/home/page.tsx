"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminHomePage() {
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
    <div className="w-full max-w-[1280px] mx-auto px-10 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Restaurant Operating System</h1>
        <p className="text-gray-600 mt-2">Quick access to all restaurant functions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg">Customer Access</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium text-sm mb-2">Takeaway Orders</h3>
              <form onSubmit={onSubmitTakeaway} className="space-y-3">
                <Input name="restaurant" placeholder="Restaurant slug (e.g. naanstop)" className="h-10" />
                <Button type="submit" className="w-full">Launch Takeaway</Button>
              </form>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg">Dine-in Service</h2>
          <form onSubmit={onSubmitDineIn} className="space-y-3">
            <Input name="restaurant" placeholder="Restaurant slug" className="h-10" />
            <Input name="table" placeholder="Table number" className="h-10" />
            <Input name="code" placeholder="Optional table code" className="h-10" />
            <Button type="submit" className="w-full">Open Table</Button>
          </form>
        </div>

        <div className="bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg">Order Tracking</h2>
          <form onSubmit={onSubmitStatus} className="space-y-3">
            <Input name="orderId" placeholder="Order ID" className="h-10" />
            <Button type="submit" className="w-full">Track Order</Button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <Link href="/browse" className="text-blue-600 hover:underline text-sm">Browse All Restaurants</Link>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={(e) => {
                e.preventDefault()
                router.push('/admin/orders')
              }}
            >
              View All Orders
            </Button>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={(e) => {
                e.preventDefault()
                router.push('/admin/menu')
              }}
            >
              Manage Menu
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
