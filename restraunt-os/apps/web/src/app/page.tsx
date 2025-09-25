"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState<'owner' | 'customer'>('customer')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // TODO: call API for authentication
    // For now, redirect based on role after fake loading
    setTimeout(() => {
      setIsLoading(false)
      if (selectedRole === 'owner') {
        router.push('/admin/dashboard')
      } else {
        router.push('/browse') // Customer browse page
      }
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-white flex" style={{ zoom: '0.8' }}>
      {/* Left side - Minimalist Image Section */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden bg-black">
        {/* High-quality restaurant image with overlay */}
        <div className="absolute inset-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-70"
            style={{
              backgroundImage: `url('data:image/svg+xml;base64,${btoa(`
                <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#2d2d2d;stop-opacity:1" />
                      <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
                    </linearGradient>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grad)"/>
                  <circle cx="100" cy="80" r="20" fill="#404040" opacity="0.3"/>
                  <rect x="200" y="150" width="100" height="60" fill="#333" opacity="0.4"/>
                  <circle cx="320" cy="200" r="15" fill="#404040" opacity="0.2"/>
                  <rect x="50" y="200" width="80" height="40" fill="#2a2a2a" opacity="0.5"/>
                </svg>
              `)}')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>
        </div>
        
        {/* Minimal content overlay */}
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <div className="max-w-md">
            <div className="text-sm font-medium mb-2 tracking-wider uppercase opacity-80">
              NaanStop Restaurant
            </div>
            <h1 className="text-4xl font-light mb-4 leading-tight">
              Authentic cuisine,<br />modern experience
            </h1>
            <p className="text-lg opacity-90 font-light">
              Where traditional flavors meet contemporary dining
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Minimal Login Form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex flex-col bg-white">
        {/* Minimal Header */}
        <div className="flex items-center justify-between p-8 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-sm"></div>
            <span className="text-xl font-medium text-black">NaanStop</span>
          </div>
          <Link href="/signup" className="text-sm text-gray-500 hover:text-black transition-colors">
            Sign up
          </Link>
        </div>

        {/* Login Form */}
        <div className="flex-1 flex items-center justify-center p-6">
          <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-black mb-2">Sign in to your account</h2>
              <p className="text-gray-600">Please enter your details to continue</p>
            </div>
            
            {/* Role Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">I am a:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRole('customer')}
                  className={`p-3 border-2 rounded-lg text-center transition-all ${
                    selectedRole === 'customer'
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="font-semibold">Customer</div>
                  <div className="text-xs mt-1">Order & Browse</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('owner')}
                  className={`p-3 border-2 rounded-lg text-center transition-all ${
                    selectedRole === 'owner'
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="font-semibold">Owner</div>
                  <div className="text-xs mt-1">Manage Restaurant</div>
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder={selectedRole === 'owner' ? "owner@restaurant.com" : "your@email.com"} 
                  className="h-11 border-gray-300 focus:border-black focus:ring-black" 
                  required 
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  className="h-11 border-gray-300 focus:border-black focus:ring-black" 
                  required 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-black focus:ring-black" 
                    onChange={(e) => setShowPassword(e.target.checked)} 
                  />
                  Show password
                </label>
                <Link href="/forgot-password" className="text-sm text-black hover:underline">
                  Forgot password?
                </Link>
              </div>
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-11 bg-black text-white hover:bg-gray-800 font-medium" 
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <hr className="flex-1 border-gray-300" />
                <span className="text-sm text-gray-500 font-medium">Or continue with</span>
                <hr className="flex-1 border-gray-300" />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button type="button" variant="outline" className="h-11 gap-2 border-gray-300 text-gray-700 hover:bg-gray-50">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </Button>
                <Button type="button" variant="outline" className="h-11 gap-2 border-gray-300 text-gray-700 hover:bg-gray-50">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  Apple
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
