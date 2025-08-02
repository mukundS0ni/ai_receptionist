import FacilitiesOffered from '@/components/Homepage/FacilitiesOffered'
import RoomAmenities from '@/components/Homepage/RoomAmenities'
import React from 'react'

export default function index() {
  return (
    <div className='flex flex-col items-center justify-center w-full'>
        <div className=' mt-[72px] w-full'>
        <RoomAmenities/>
            <FacilitiesOffered/>
    </div>
    </div>
  )
}
