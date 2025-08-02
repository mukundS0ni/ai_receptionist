import SpecialOffers from '@/components/Homepage/SpecialOffers'
import React from 'react'

export default function specialoffers() {
  return (
    <div className='flex flex-row items-start justify-center h-full bg-yellow-100'>
    <div className="flex items-center justify-center bg-yellow-400 bg-opacity-50 mt-[73px] w-screen">
      <div className="flex flex-col items-center justify-center h-full sm:flex-row">
        {/* Left Column */}
        <div className="flex-1 w-full p-8">
          <h2 className="mb-4 text-2xl font-semibold">Current Promotions</h2>
          <p className="w-full text-gray-600">Stay tuned for current promotions information…</p>
        </div>

        {/* Center Column */}
        <div className="flex-shrink-0 sm:p-8">
          {/* Your logo goes here */}
          <img src="/logo.jpg" alt="Logo" className="w-32 h-32 sm:w-[20rem] sm:h-[20rem] rounded-full" />
        </div>

        {/* Right Column */}
        <div className="flex-1 w-full p-8">
          <h2 className="mb-4 text-2xl font-semibold">Special Offers</h2>
          <p className="text-gray-600">
            Avail last-minute discounts, early bird offers, long stay offers when you book directly with us.
          </p>
        </div>
      </div>
    </div>
    </div>
  )
}
