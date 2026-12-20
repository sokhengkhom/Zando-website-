import React from 'react';

const Banner = () => {
  return (
    <div className="w-full bg-white font-khmer">
      
      {/* Top Header */}
      <div className="w-full px-6 md:px-12 py-5 md:py-6 bg-white border-b border-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          ប្រូម៉ូសិនថ្មីៗ
        </h2>
      </div>

      {/* Banner Container - Just the image */}
      <div className="relative w-full overflow-hidden">
        <img
          // Using the URL you provided
          src="https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Sale/Big%20Sale/2026/ABA/1ABA.png"
          alt="iPhone Duo Promotion"
          className="w-full h-auto object-cover block"
        />
      </div>

    </div>
  );
};

export default Banner;