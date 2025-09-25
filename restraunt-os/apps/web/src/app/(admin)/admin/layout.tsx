import { ReactNode } from "react"
import { Search } from "lucide-react"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <div className="w-full max-w-[1280px] mx-auto">
        <div className="h-[65px] border-b border-[#E6E8EB]">
          <div className="h-full flex items-center justify-between px-10">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-[#141414]" />
              <div className="text-[18px] leading-[23px] font-bold text-[#141414]">NaanStop</div>
            </div>
            <div className="flex items-center gap-8">
              <nav className="flex items-center gap-9 text-[14px] leading-[21px] text-[#141414]">
                <a href="/admin/home" className="font-medium">Home</a>
                <a href="/admin/dashboard" className="font-medium">Dashboard</a>
                <a href="/admin/orders" className="font-medium">Orders</a>
                <a href="/admin/menu" className="font-medium">Menu</a>
                <a href="#" className="font-medium">Tables</a>
                <a href="#" className="font-medium">Reports</a>
              </nav>
              <button className="w-10 h-10 bg-[#EDEDED] rounded-[8px] flex items-center justify-center">
                <Search className="w-5 h-5 text-[#141414]" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gray-300" />
                <a href="/" className="text-sm text-neutral-700 hover:underline">Logout</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}


