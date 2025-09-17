"use client"

import { Search } from "lucide-react"

export default function AdminOrdersPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-[800px]">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Title */}
        <div className="px-[160px] pt-4">
          <div className="p-4">
            <div className="space-y-3">
              <h1 className="text-[32px] leading-10 font-bold text-[#141414]">Orders Dashboard</h1>
              <p className="text-[14px] leading-[21px] text-[#737373]">Manage incoming orders in real-time</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-[160px]">
          <div className="pb-3">
            <div className="flex items-start gap-8 px-4 h-[54px] border-b border-[#DBDBDB]">
              <div className="h-[53px] border-b-[3px] border-[#E6E8EB] flex items-center justify-center">
                <span className="text-[14px] leading-[21px] font-bold text-[#141414]">All Orders</span>
              </div>
              <div className="h-[53px] border-b-[3px] border-[#E6E8EB] flex items-center justify-center">
                <span className="text-[14px] leading-[21px] font-bold text-[#737373]">Takeaway</span>
              </div>
            </div>
          </div>
        </div>

        {/* Orders table-like list */}
        <div className="px-[160px]">
          <div className="p-3">
            <div className="bg-[#FAFAFA] border border-[#DBDBDB] rounded-[8px] overflow-hidden">
              {/* Header row */}
              <div className="flex bg-[#FAFAFA]" style={{ height: 46 }}>
                <div className="flex items-center px-4" style={{ width: 143 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#141414]">Order #</span>
                </div>
                <div className="flex items-center px-4" style={{ width: 190 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#141414]">Customer/Table</span>
                </div>
                <div className="flex items-center px-4" style={{ width: 147 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#141414]">Items</span>
                </div>
                <div className="flex items-center px-4" style={{ width: 144 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#141414]">Total</span>
                </div>
                <div className="flex items-center px-4" style={{ width: 189 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#141414]">Status</span>
                </div>
                <div className="flex items-center px-4" style={{ width: 114 }}>
                  <span className="text-[14px] leading-[21px] font-medium text-[#737373]">Actions</span>
                </div>
              </div>

              {/* Row */}
              <Row id="#12345" who="Table 7" items="2x Burger, 1x Fries" total="$25.00" status="Pending" action="Update" />
              <Row id="#12346" who="Sarah Miller" items="1x Salad, 1x Drink" total="$15.00" status="In Progress" action="Update" />
              <Row id="#12347" who="Table 3" items="1x Pizza, 2x Drinks" total="$30.00" status="Ready for Pickup" action="Update" />
              <Row id="#12348" who="David Lee" items="1x Pasta, 1x Dessert" total="$20.00" status="Completed" action="View" />
              <Row id="#12349" who="Table 5" items="3x Burgers, 2x Fries" total="$40.00" status="Pending" action="Update" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

type RowProps = {
  id: string
  who: string
  items: string
  total: string
  status: "Pending" | "In Progress" | "Ready for Pickup" | "Completed"
  action: "Update" | "View"
}

function Row({ id, who, items, total, status, action }: RowProps) {
  const statusLabel = (
    <div className="h-8 px-4 bg-[#EDEDED] rounded-[8px] flex items-center justify-center">
      <span className="text-[14px] leading-[21px] font-medium text-[#141414] text-center">
        {status}
      </span>
    </div>
  )

  return (
    <div className="flex border-t border-[#E6E8EB]" style={{ height: 72 }}>
      <div className="flex items-center justify-center px-4" style={{ width: 143 }}>
        <span className="text-[14px] leading-[21px] text-[#141414]">{id}</span>
      </div>
      <div className="flex items-center justify-center px-4" style={{ width: 190 }}>
        <span className="text-[14px] leading-[21px] text-[#737373]">{who}</span>
      </div>
      <div className="flex items-center justify-center px-4" style={{ width: 147 }}>
        <span className="text-[14px] leading-[21px] text-[#737373] max-w-[115px] overflow-hidden text-ellipsis whitespace-nowrap">{items}</span>
      </div>
      <div className="flex items-center justify-center px-4" style={{ width: 144 }}>
        <span className="text-[14px] leading-[21px] text-[#737373]">{total}</span>
      </div>
      <div className="flex items-center justify-center px-4" style={{ width: 189 }}>
        {statusLabel}
      </div>
      <div className="flex items-center justify-center px-4" style={{ width: 114 }}>
        <span className="text-[14px] leading-[21px] font-bold text-[#737373]">{action}</span>
      </div>
    </div>
  )
}
