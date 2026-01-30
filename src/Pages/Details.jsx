import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar/Navbar';

const Details = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { item } = location.state || {};

  if (!item) {
    return (
      <div className="text-center mt-20">
        <p>No product selected.</p>
        <button onClick={() => navigate('/')} className="text-blue-500 underline">Go Home</button>
      </div>
    );
  }

  return (
    <div className="bg-[#f2f4f5] min-h-screen pb-10">
      <Navbar />

      <div className="max-w-6xl mx-auto mt-6 p-4">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center gap-2 text-olx-blue font-bold hover:underline"
        >
          ← Back
        </button>

        <div className="flex flex-col md:flex-row gap-6">

          <div className="flex-1">
            <div className="bg-white p-4 rounded shadow-sm border border-gray-200">
              <div className="bg-black flex justify-center items-center h-100 rounded overflow-hidden">
                <img
                  src={item.imageURL}
                  alt={item.title}
                  className="max-h-full object-contain"
                />
              </div>
              <div className="mt-6">
                <h2 className="text-xl font-bold text-olx-blue mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-100 flex flex-col gap-4">

            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <h1 className="text-3xl font-bold text-olx-blue">₹ {item.price}</h1>
              <p className="text-lg text-gray-600 mt-1">{item.title}</p>
              <div className="flex justify-between text-xs text-gray-400 mt-6 uppercase">
                <span>{item.category}</span>
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <h2 className="text-lg font-bold text-olx-blue mb-4">Seller Description</h2>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                  {item.userName ? item.userName[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <p className="font-bold text-olx-blue">{item.userName || "User"}</p>
                  <p className="text-sm text-gray-500">Member since 2024</p>
                </div>
              </div>
              <button className="w-full border-2 border-olx-blue text-olx-blue font-bold py-3 rounded mt-6 hover:bg-slate-50 transition">
                Chat with Seller
              </button>
            </div>

            {/* Safety Tips Box */}
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200 text-sm">
              <h2 className="font-bold mb-2">Posted In</h2>
              <p className="text-gray-500">India, Kerala</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;