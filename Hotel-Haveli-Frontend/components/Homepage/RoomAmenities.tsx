// pages/room-amenities.tsx
import React from 'react';

const RoomAmenities = () => {
  return (
    <div className="w-full p-8 bg-yellow-400">
      <div className="max-w-4xl mx-auto ">
        <h1 className="mb-8 text-3xl font-bold text-center">ALL OF OUR ROOMS OFFER THE FOLLOWING AMENITIES</h1>

        <div className="flex flex-row ju">
          {/* Left Column */}
          <div className="w-full pr-4 md:w-1/2">
            <ul className="flex flex-col justify-between h-full list-disc">
              <li>Tea/Coffee maker</li>
              <li>Daily housekeeping & turndown service</li>
              <li>Electronic safe</li>
              <li>24-hr in-room dining</li>
              <li>Complimentary wifi</li>
              <li>Free Pick up and Drop available</li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="w-full pl-4 md:w-1/2">
            <ul className="list-disc">
              <li>24-hr laundry service</li>
              <li>Complimentary breakfast buffet in coffee shop</li>
              <li>24-hr on-call-doctor facility</li>
              <li>Access to swimming pool & fitness centre</li>
              <li>Extra beds available on request additional per night charge</li>
              <li>Cab facility available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomAmenities;
