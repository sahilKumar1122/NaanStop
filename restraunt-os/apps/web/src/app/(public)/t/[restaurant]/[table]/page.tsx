"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Search,
  Filter,
  Star
} from "lucide-react"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl?: string
  rating: number
  isAvailable: boolean
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

export default function TableOrderPage({ params, searchParams }: any) {
  const { restaurant, table } = params
  const code = searchParams.code as string
  
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: "1",
      name: "Margherita Pizza",
      description: "Classic tomato sauce with mozzarella cheese and fresh basil",
      price: 14.99,
      category: "Pizza",
      rating: 4.5,
      isAvailable: true
    },
    {
      id: "2",
      name: "Pepperoni Pizza",
      description: "Spicy pepperoni with melted cheese and tomato sauce",
      price: 16.99,
      category: "Pizza",
      rating: 4.7,
      isAvailable: true
    },
    {
      id: "3",
      name: "Chicken Burger",
      description: "Grilled chicken breast with lettuce, tomato, and special sauce",
      price: 12.50,
      category: "Burgers",
      rating: 4.3,
      isAvailable: true
    },
    {
      id: "4",
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with caesar dressing and parmesan",
      price: 8.99,
      category: "Salads",
      rating: 4.2,
      isAvailable: true
    },
    {
      id: "5",
      name: "Coca Cola",
      description: "Refreshing carbonated soft drink",
      price: 2.99,
      category: "Drinks",
      rating: 4.0,
      isAvailable: true
    }
  ])

  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const categories = ["all", "Pizza", "Burgers", "Salads", "Drinks", "Desserts"]

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory && item.isAvailable
  })

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === item.id)
      if (existing) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === itemId)
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.id === itemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      }
      return prev.filter(item => item.id !== itemId)
    })
  }

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0)

  const placeOrder = async () => {
    if (cart.length === 0) return
    
    const orderData = {
      type: 'DINE_IN',
      restaurant,
      tableCode: code,
      items: cart.map(item => ({
        menuItemId: item.id,
        quantity: item.quantity
      }))
    }
    
    // TODO: Implement order creation
    console.log('Placing order:', orderData)
    setCart([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{restaurant}</h1>
              <p className="text-sm text-gray-600">Table {table}</p>
            </div>
            <div className="relative">
              <Button 
                variant="outline" 
                className="relative"
                onClick={() => document.getElementById('cart')?.scrollIntoView()}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart ({cartItemCount})
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-4">
          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-300'
                  }`}
                >
                  {category === "all" ? "All" : category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <div className="flex">
                  <div className="w-24 h-24 bg-gray-200 flex-shrink-0">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Image</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="font-bold text-lg text-green-600">${item.price}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                          {item.rating}
                        </div>
                      </div>
                    </div>
                    <Button 
                      onClick={() => addToCart(item)}
                      className="w-full"
                      size="sm"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div 
          id="cart"
          className="w-80 bg-white border-l border-gray-200 p-4 h-screen overflow-y-auto sticky top-0"
        >
          <h2 className="text-lg font-bold mb-4">Your Order</h2>
          
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Your cart is empty</p>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-600">${item.price} each</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addToCart(menuItems.find(m => m.id === item.id)!)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-lg">${cartTotal.toFixed(2)}</span>
                </div>
                <Button 
                  onClick={placeOrder}
                  className="w-full"
                  size="lg"
                >
                  Place Order
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
