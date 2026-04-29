function PromoBar() {
  return (
    <div className="fixed inset-x-0 top-[72px] z-40 border-b border-[#7d5f24] bg-gradient-to-r from-[#ba8a34] via-[#E7C873] to-[#ba8a34] text-center shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
      <div className="promo-texture mx-auto max-w-7xl px-4 py-2">
        <p className="font-['Inter'] text-xs font-semibold tracking-wide text-[#102033] sm:text-sm">
          10% OFF for New Customers | Same Week Availability
        </p>
      </div>
    </div>
  )
}

export default PromoBar
