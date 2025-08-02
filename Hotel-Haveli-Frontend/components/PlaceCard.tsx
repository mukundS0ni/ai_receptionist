import React from 'react';

interface PlaceCardProps {
  name: string;
  image: string;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ name, image }) => {
  return (
    <div className="relative justify-center w-auto bg-gray-400 rounded-xl hover:scale-90">
      <img src={image} alt={name} className='sm:h-[320px] h-[150px] rounded-xl object-cover w-[200px] sm:w-[400px]' />
      <h3 className='absolute bottom-0 w-full mb-4 text-[10px] font-bold text-center text-gray-200 bg-yellow-600 sm:p-2 sm:text-[18px]'>{name}</h3>
    </div>
  );
};

export default PlaceCard;
