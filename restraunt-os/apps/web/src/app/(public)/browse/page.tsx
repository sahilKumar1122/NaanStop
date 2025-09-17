"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import Link from "next/link"

type Restaurant = {
	slug: string
	name: string
	description: string
}

const RESTAURANTS: Restaurant[] = [
	{ slug: "italian-corner", name: "The Italian Corner", description: "Authentic Italian cuisine with a modern twist." },
	{ slug: "sushi-haven", name: "Sushi Haven", description: "Fresh and innovative sushi creations." },
	{ slug: "burger-joint", name: "Burger Joint", description: "Classic burgers and shakes done right." },
	{ slug: "taco-fiesta", name: "Taco Fiesta", description: "A vibrant celebration of Mexican flavors." },
	{ slug: "vegan-spot", name: "The Vegan Spot", description: "Plant-based dishes that are both healthy and delicious." },
	{ slug: "dessert-dreams", name: "Dessert Dreams", description: "Indulge in a world of sweet treats and desserts." },
	{ slug: "curry-house", name: "Curry House", description: "Spices from around the world in every bowl." },
	{ slug: "bbq-smoke", name: "BBQ Smoke", description: "Slow-cooked meats and signature sauces." },
	{ slug: "seafood-shack", name: "Seafood Shack", description: "Coastal classics and fresh catches daily." },
	{ slug: "pasta-plaza", name: "Pasta Plaza", description: "Handmade pastas with seasonal flavors." },
]

export default function BrowseRestaurantsPage() {
	const [headerQuery, setHeaderQuery] = useState("")
	const [query, setQuery] = useState("")

	const visible = useMemo(() => {
		const q = (query || headerQuery).toLowerCase().trim()
		if (!q) return RESTAURANTS
		return RESTAURANTS.filter(r => `${r.name} ${r.description}`.toLowerCase().includes(q))
	}, [query, headerQuery])

	return (
		<div className="bg-[#FAFAFA] min-h-[834px]">
			<div className="w-full max-w-[1280px] mx-auto">
				{/* Top bar */}
				<div className="h-[65px] border-b border-[#E6E8EB]">
					<div className="h-full flex items-center justify-between px-10">
						<div className="flex items-center gap-4">
							<div className="w-4 h-4 bg-[#141414]" />
							<div className="text-[18px] leading-[23px] font-bold text-[#141414]">DineSmart</div>
						</div>
						<div className="flex items-center gap-8">
							{/* compact search */}
							<div className="w-[160px] min-w-[160px] max-w-[256px] h-10 flex rounded-[8px] overflow-hidden">
								<div className="w-10 h-10 bg-[#EDEDED] flex items-center justify-center rounded-l-[8px]">
									<Search className="w-6 h-6 text-[#737373]" />
								</div>
								<div className="flex-1 h-10 bg-[#EDEDED] flex items-center rounded-r-[8px]">
									<input
										value={headerQuery}
										onChange={(e) => setHeaderQuery(e.target.value)}
										placeholder="Search"
										className="w-full bg-transparent outline-none px-4 text-[16px] leading-6 text-[#737373] placeholder:text-[#737373]"
									/>
								</div>
							</div>
							{/* square action button */}
							<button className="w-10 h-10 bg-[#EDEDED] rounded-[8px] flex items-center justify-center" aria-label="Open menu">
								<div className="w-5 h-5 bg-[#141414]" />
							</button>
						</div>
					</div>
				</div>

				{/* Inner content */}
				<div className="px-[160px]">
					{/* big search */}
					<div className="py-3 px-4">
						<div className="w-full min-w-[160px] h-12 flex rounded-[8px] overflow-hidden">
							<div className="w-10 h-12 bg-[#EDEDED] flex items-center justify-center rounded-l-[8px]">
								<Search className="w-6 h-6 text-[#737373]" />
							</div>
							<div className="flex-1 h-12 bg-[#EDEDED] flex items-center rounded-r-[8px]">
								<input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Search for Restaurants"
									className="w-full bg-transparent outline-none px-4 text-[16px] leading-6 text-[#737373] placeholder:text-[#737373]"
								/>
							</div>
						</div>
					</div>

					{/* heading */}
					<div className="px-4 pt-5 pb-3">
						<h2 className="text-[22px] leading-7 font-bold text-[#141414]">Featured Restaurants</h2>
					</div>

					{/* cards grid: 5 per row (176px + 12px gap) within 928px */}
					<div className="p-4 space-y-3">
						<div className="flex flex-wrap gap-3" style={{ width: 928 }}>
							{visible.map((r) => (
								<Link key={r.slug} href={`/takeaway/${encodeURIComponent(r.slug)}`} className="w-[176px]">
									<div className="w-[176px] h-[176px] bg-gray-200 rounded-[8px]" />
									<div className="pt-3">
										<div className="text-[16px] leading-6 font-medium text-[#141414]">{r.name}</div>
										<div className="text-[14px] leading-[21px] text-[#737373]" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
											{r.description}
										</div>
									</div>
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}


