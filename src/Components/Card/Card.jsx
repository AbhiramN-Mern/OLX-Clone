import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate('/details', { state: { item } })}
      className="bg-white border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-200"
    >
      <div className="relative bg-gray-100">
        <img
          src={item.imageURL || 'https://via.placeholder.com/300x200'}
          alt={item.title}
          loading="lazy"
          className="w-full h-40 object-cover"
        />
        {item.featured && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-xs text-black font-semibold px-2 py-1 rounded">
            Featured
          </div>
        )}
        <div className="absolute top-2 right-2 bg-white/90 rounded-full p-1 shadow">
          <span className="text-sm text-gray-600">♡</span>
        </div>
      </div>
        
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-bold text-lg text-olx-blue">₹ {item.price}</h2>
          <div className="text-xs text-gray-400">{item.postedAt || ''}</div>
        </div>

        <p className="text-sm text-gray-700 truncate mt-1">{item.title}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <span className="bg-olx-blue/10 text-olx-blue border border-olx-blue/20 text-xs font-medium px-2 py-0.5 rounded-full">
              {item.category}
            </span>
            <span className="text-xs text-gray-400">{item.location || ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;