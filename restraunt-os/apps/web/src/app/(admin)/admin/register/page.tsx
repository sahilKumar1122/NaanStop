"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function AdminRegisterPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the unified signup page
    router.replace('/signup')
  }, [router])

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-600">Redirecting to signup page...</p>
      </div>
    </div>
  )
}
