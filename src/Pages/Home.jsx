import React, { useState, useMemo } from "react";
import Navbar from "../Components/Navbar/Navbar";
import Login from "../Components/Modal/Login";
import Sell from "../Components/Modal/Sell";
import Card from "../Components/Card/Card";
import Footer from "../Components/Footer/Footer";
import { useAuth } from "../Contexts/useAuth";
import { useItems } from "../Contexts/ItemContext";

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSell, setShowSell] = useState(false);

  const { user } = useAuth();
  const { items } = useItems();
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map(i => i.category).filter(Boolean)));
    return ['All Categories', ...cats];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All Categories') return items;
    return items.filter(i => i.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div className="bg-[#f2f4f5] min-h-screen">
      <Navbar setShowLogin={setShowLogin} setShowSell={setShowSell} />

      {showLogin && <Login setShowLogin={setShowLogin} />}

      {showSell && user && <Sell setShowSell={setShowSell} />}

      <div className="max-w-6xl mx-auto p-4 md:p-10">
        <h1 className="text-2xl font-bold text-olx-blue mb-4">Fresh recommendations</h1>

        <div className="flex gap-3 mb-6 flex-wrap items-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full border transition-all duration-200 
        ${selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-md'  
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-800' 
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 md:gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <Card key={item.id} item={item} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              No products found for {selectedCategory}.
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;