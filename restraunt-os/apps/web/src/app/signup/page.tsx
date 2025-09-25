"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState<'owner' | 'customer'>('customer')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // TODO: call API for registration
    // For now, redirect based on role after fake loading
    setTimeout(() => {
      setIsLoading(false)
      if (selectedRole === 'owner') {
        router.push('/admin/dashboard')
      } else {
        router.push('/browse') // Customer browse page
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <div className="w-full max-w-[1280px] mx-auto">
        <div className="h-[65px] border-b border-[#E6E8EB]">
          <div className="h-full flex items-center justify-between px-10">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-[#141414]" />
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">NaanStop</div>
            </div>
            <nav className="flex items-center gap-8 text-[14px] leading-[21px] text-[#141414]">
              <a href="/" className="font-medium">Home</a>
              <a href="/about" className="font-medium">About</a>
              <a href="/contact" className="font-medium">Contact</a>
              <Link href="/" className="font-medium bg-neutral-900 text-white px-4 py-2 rounded-md hover:bg-neutral-800">
                Sign In
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8">
        <form onSubmit={handleSubmit} className="w-full max-w-xl">
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h1>
              <p className="text-gray-600">Join NaanStop today</p>
            </div>
            
            {/* Role Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-neutral-800">I am a:</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRole('customer')}
                  className={`flex-1 p-4 border-2 rounded-lg text-center transition-all ${
                    selectedRole === 'customer'
                      ? 'border-neutral-900 bg-neutral-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-bold text-black">Customer</div>
                  <div className="text-sm text-neutral-700 font-medium">Order food & browse restaurants</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('owner')}
                  className={`flex-1 p-4 border-2 rounded-lg text-center transition-all ${
                    selectedRole === 'owner'
                      ? 'border-neutral-900 bg-neutral-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-bold text-black">Restaurant Owner</div>
                  <div className="text-sm text-neutral-700 font-medium">Manage your restaurant</div>
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium text-neutral-800">Full Name</label>
              <Input 
                id="fullName" 
                type="text" 
                placeholder={selectedRole === 'owner' ? "Restaurant Owner Name" : "Your full name"} 
                className="h-14 border-[#DBDBDB] bg-white" 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-neutral-800">Email</label>
              <Input 
                id="email" 
                type="email" 
                placeholder={selectedRole === 'owner' ? "owner@restaurant.com" : "your@email.com"} 
                className="h-14 border-[#DBDBDB] bg-white" 
                required 
              />
            </div>
            
            {selectedRole === 'owner' && (
              <div className="space-y-2">
                <label htmlFor="restaurantName" className="text-sm font-medium text-neutral-800">Restaurant Name</label>
                <Input 
                  id="restaurantName" 
                  type="text" 
                  placeholder="Your restaurant name" 
                  className="h-14 border-[#DBDBDB] bg-white" 
                  required 
                />
              </div>
            )}
            
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-neutral-800">Password</label>
              <Input 
                id="password" 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                className="h-14 border-[#DBDBDB] bg-white" 
                required 
              />
              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 text-sm text-neutral-600">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300" 
                    onChange={(e) => setShowPassword(e.target.checked)} 
                  />
                  Show password
                </label>
              </div>
            </div>
            
            <div className="pt-2">
              <Button 
                type="submit" 
                className="w-full h-12 bg-neutral-900 text-white hover:bg-neutral-800" 
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : `Sign Up as ${selectedRole === 'owner' ? 'Restaurant Owner' : 'Customer'}`}
              </Button>
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-sm text-neutral-600">
                Already have an account? {" "}
                <Link href="/" className="text-neutral-900 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
              
              <div className="flex items-center gap-4 mt-4">
                <hr className="flex-1 border-gray-300" />
                <span className="text-sm text-black font-bold">Or continue with</span>
                <hr className="flex-1 border-gray-300" />
              </div>
              
              <div className="flex gap-3 mt-4">
                <Button type="button" variant="outline" className="flex-1 h-12 gap-2 border-gray-300 text-black font-medium hover:bg-gray-50">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-black font-medium">Sign up with Google</span>
                </Button>
                <Button type="button" variant="outline" className="flex-1 h-12 gap-2 border-gray-300 text-black font-medium hover:bg-gray-50">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <span className="text-black font-medium">Sign up with Apple</span>
                </Button>
              </div>
              
              <p className="text-xs text-gray-500 mt-4">
                By signing up, you agree to our{" "}
                <Link href="/terms" className="underline">Terms of Service</Link>
                {" "}and{" "}
                <Link href="/privacy" className="underline">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
