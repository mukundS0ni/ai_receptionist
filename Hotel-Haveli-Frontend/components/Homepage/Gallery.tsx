// src/pages/index.tsx
import React from 'react';
import ParticleComponent from '@/components/ParticleComponent';
import Link from 'next/link';

const Gallery = () => {
  const imageFileNames = [
    '/Location/3.jpg',
    '/Location/1 (1).jpeg',
    '/Location/1 (2).jpeg',
    '/Location/1 (3).jpeg',
    '/Location/1 (5).jpeg',
    '/Location/1 (6).jpeg',
    '/Location/1 (7).jpeg',
    '/Location/1 (9).jpeg',
    '/Location/1 (10).jpeg',
    '/Location/1 (11).jpeg',
    '/Location/1 (12).jpeg',
    '/Location/1 (13).jpeg',
    '/Location/1 (14).jpeg',
    '/Location/1 (15).jpeg',
    '/Location/1 (16).jpeg',
    '/Location/1 (17).jpeg',
    '/Location/1 (18).jpeg',
    '/Location/1 (19).jpeg',
    '/Location/1 (4).jpeg',
    '/Location/1 (20).jpeg',
    '/Location/1 (21).jpeg',
    '/Location/1 (22).jpeg',
    '/Location/1 (23).jpeg',
    '/Location/1 (24).jpeg',
    '/Location/1 (25).jpeg',
    '/Location/1 (26).jpeg',
    '/Location/1 (27).jpeg',
    '/Location/1 (28).jpeg',
    '/Location/1 (29).jpeg',
    '/Location/1 (30).jpeg',
    '/Location/1 (31).jpeg',
    '/Location/1 (32).jpeg',
    '/Location/1 (33).jpeg',
    '/Location/1 (34).jpeg',
    '/Location/1 (35).jpeg',
    '/Location/2 (1).jpeg',
    '/Location/2 (2).jpeg',
    '/Location/2 (3).jpeg',
    '/Location/2 (4).jpeg',
    '/Location/2 (5).jpeg',
    '/Location/2 (6).jpeg',
    '/Location/2 (7).jpeg',
    '/Location/2 (8).jpeg',
    '/Location/2 (9).jpeg',
    '/Location/2 (10).jpeg',
    '/Location/2 (11).jpeg',
    '/Location/2 (12).jpeg',

  ];

  return (
    <section className="-mt-24 text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col w-full mb-20 text-center">
          <h1 className="mb-4 text-2xl font-medium text-gray-900 sm:text-3xl title-font">
            Party Perfection with Rooms and Banquet Elegance
          </h1>
          <p className="mx-auto text-base leading-relaxed lg:w-2/3">
            "The Haweli Resort & Restaurant: Capturing Joy in Every Moment. Experience the magic of weddings at The Haweli through our enchanting gallery. From exquisitely adorned venues to candid snapshots of joyous faces, we showcase the unique charm and romance that defines our celebrations. Let these images kindle your imagination for your dream day.
            </p>
          <p className="mx-auto text-base leading-relaxed lg:w-2/3">
            Stay with us! Explore our inviting rooms for a night of comfort and luxury. Create unforgettable memories both in celebration and relaxation at The Haweli Resort & Restaurant."
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center w-full -mt-4">
          {imageFileNames.map((fileName, index) => (
            <div key={index} className="m-4 hover:scale-90">
              <img
                src={fileName}
                alt={`Image`}
                className="object-cover w-[300px] h-[200px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
