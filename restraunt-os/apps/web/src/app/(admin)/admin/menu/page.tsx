"use client"

import { useState } from "react"
import { Search } from "lucide-react"

type SimpleItem = {
  name: string
  category: string
}

export default function AdminMenuPage() {
  const [query, setQuery] = useState("")

  const items: SimpleItem[] = [
    { name: "Spicy Chicken Wings", category: "Appetizer" },
    { name: "Grilled Salmon", category: "Main Course" },
    { name: "Chocolate Lava Cake", category: "Dessert" },
    { name: "Iced Tea", category: "Beverage" },
  ]

  const visibleItems = items.filter((i) =>
    `${i.name} ${i.category}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="bg-[#FAFAFA] min-h-[800px]">
      {/* Content frame (1280 wide, inner 960) */}
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Title block */}
        <div className="px-[160px] pt-4">
          <div className="p-4">
            <div className="space-y-3">
              <h1 className="text-[32px] leading-10 font-bold text-[#141414]">Menu Management</h1>
              <p className="text-[14px] leading-[21px] text-[#737373]">Add, edit, or remove dishes from your digital menu.</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-[160px]">
          <div className="py-3 px-4">
            <div className="w-full min-w-[160px] h-12 flex rounded-[8px] overflow-hidden">
              <div className="w-10 h-12 bg-[#EDEDED] flex items-center justify-center">
                <Search className="w-6 h-6 text-[#737373]" />
              </div>
              <div className="flex-1 h-12 bg-[#EDEDED] flex items-center">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search  for a dish"
                  className="w-full bg-transparent outline-none px-4 text-[16px] leading-6 text-[#737373] placeholder:text-[#737373]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Current Menu heading */}
        <div className="px-[160px]">
          <div className="px-4 pt-5 pb-3">
            <h2 className="text-[22px] leading-7 font-bold text-[#141414]">Current Menu</h2>
          </div>
        </div>

        {/* Items grid (4 columns fixed) */}
        <div className="px-[160px]">
          <div className="p-4 space-y-3">
            <div className="flex gap-3 w-full">
              {visibleItems.map((item) => (
                <div key={item.name} className="w-[223px] h-[292px] flex flex-col">
                  <div className="w-[223px] h-[223px] bg-gray-200 rounded-[8px]" />
                  <div className="pt-3">
                    <div className="text-[16px] leading-6 font-medium text-[#141414]">{item.name}</div>
                    <div className="text-[14px] leading-[21px] text-[#737373]">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add New Dish button */}
        <div className="px-[160px] pb-4">
          <div className="px-4 py-3 flex justify-end">
            <button className="h-10 px-4 rounded-[8px] bg-[#141414] text-[#FAFAFA] text-[14px] leading-[21px] font-bold">
              Add New Dish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
