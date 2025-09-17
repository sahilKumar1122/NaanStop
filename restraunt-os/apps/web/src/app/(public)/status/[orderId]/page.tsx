"use client"

import { useMemo } from "react"

type OrderItem = { name: string; quantity: number }

export default function OrderStatusPage({ params }: { params: { orderId: string } }) {
  // Mocked order data to match the Figma structure
  const timeline = useMemo(
    () => [
      { title: "Order Received", time: "10:00 AM" },
      { title: "Preparing", time: "10:15 AM" },
      { title: "Ready for Pickup", time: "10:30 AM" },
      { title: "On its way", time: "10:45 AM" },
      { title: "Delivered", time: "11:00 AM" },
    ],
    []
  )

  const items: OrderItem[] = [
    { name: "Spicy Chicken Sandwich", quantity: 1 },
    { name: "Fries", quantity: 2 },
    { name: "Coke", quantity: 1 },
  ]

  // Progress width in px (of 928px track) to approximate the Figma example (742px)
  const progressPx = 742

  return (
    <div className="bg-[#FAFAFA] min-h-[1535px]">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Top bar */}
        <div className="h-[65px] border-b border-[#E6E8EB]">
          <div className="h-full flex items-center justify-between px-10">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-[#141414]" />
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">DineSmart</div>
            </div>
            <div className="flex items-center gap-8">
              <nav className="flex items-center gap-9 text-[14px] leading-[21px] text-[#141414]">
                <a className="font-medium" href="#">Menu</a>
                <a className="font-medium" href="#">Reviews</a>
                <a className="font-medium" href="#">About</a>
              </nav>
              <button className="w-10 h-10 bg-[#EDEDED] rounded-[8px]" aria-label="Action" />
              <button className="w-10 h-10 bg-[#EDEDED] rounded-[8px]" aria-label="Action" />
              <div className="w-10 h-10 rounded-full bg-gray-300" />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-[160px]">
          <div className="py-5">
            <div className="p-4">
              <div className="space-y-3">
                <h1 className="text-[32px] leading-10 font-bold text-[#141414]">Order Tracking</h1>
                <p className="text-[14px] leading-[21px] text-[#737373]">Order #{params.orderId}</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="px-4 space-y-2" style={{ height: 360 }}>
              {timeline.map((entry, idx) => (
                <div key={entry.title} className="flex items-start gap-2">
                  <div className="w-10 flex flex-col items-center" style={{ height: 65.6 }}>
                    {idx === 0 ? (
                      <div className="mt-3" />
                    ) : (
                      <div className="w-[2px] h-2 bg-[#DBDBDB]" />
                    )}
                    <div className="w-6 h-6 bg-[#141414] rounded-sm" />
                    <div className="w-[2px] h-8 bg-[#DBDBDB]" />
                  </div>
                  <div className="flex-1 py-3">
                    <div className="text-[16px] leading-6 font-medium text-[#141414]">{entry.title}</div>
                    <div className="text-[16px] leading-6 text-[#737373]">{entry.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Progress */}
            <div className="pt-2">
              <div className="px-4 py-4 space-y-2">
                <div className="text-[16px] leading-6 font-medium text-[#141414]">Order Progress</div>
                <div className="w-[928px] h-2 rounded-[4px] bg-[#DBDBDB] overflow-hidden">
                  <div className="h-2 bg-[#141414]" style={{ width: progressPx }} />
                </div>
                <div className="text-[14px] leading-[21px] text-[#737373]">Estimated delivery: 11:00 AM</div>
              </div>
            </div>

            {/* Order Details */}
            <div className="px-4 pt-4">
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">Order Details</div>
            </div>
            <div className="px-4 py-4 space-y-6">
              <div className="flex gap-6" style={{ width: 928 }}>
                <div className="w-[186px] pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Order Time</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">10:00 AM</div>
                </div>
                <div className="flex-1 pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Delivery Address</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">123 Elm Street, Anytown</div>
                </div>
              </div>

              <div className="flex gap-6" style={{ width: 928 }}>
                <div className="w-[186px] pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Payment Method</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">Credit Card</div>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="px-4 pt-4">
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">Items</div>
            </div>
            {items.map((it) => (
              <div key={it.name} className="px-4">
                <div className="flex items-center gap-4 bg-[#FAFAFA] min-h-[72px] h-[72px] px-4 py-2">
                  <div className="w-14 h-14 rounded-[8px] bg-gray-200" />
                  <div>
                    <div className="text-[16px] leading-6 font-medium text-[#141414]">{it.name}</div>
                    <div className="text-[14px] leading-[21px] text-[#737373]">Quantity: {it.quantity}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Order Summary */}
            <div className="px-4 pt-4">
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">Order Summary</div>
            </div>
            <div className="px-4 py-4 space-y-6">
              <div className="flex gap-6" style={{ width: 928 }}>
                <div className="w-[186px] pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Subtotal</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">$15.00</div>
                </div>
                <div className="flex-1 pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Delivery Fee</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">$2.00</div>
                </div>
              </div>
              <div className="flex gap-6" style={{ width: 928 }}>
                <div className="w-[186px] pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Tax</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">$1.50</div>
                </div>
                <div className="flex-1 pt-5 border-t border-[#E6E8EB]">
                  <div className="text-[14px] leading-[21px] text-[#737373]">Total</div>
                  <div className="text-[14px] leading-[21px] text-[#141414]">$18.50</div>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="px-4 py-3">
              <div className="w-[480px] h-10 bg-[#EDEDED] rounded-[8px] flex items-center justify-center">
                <span className="text-[14px] leading-[21px] font-bold text-[#141414]">Contact Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
