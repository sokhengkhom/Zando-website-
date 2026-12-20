import React from 'react';
import { CreditCard } from 'lucide-react';

const PromoteCode = () => {
  return (
    <div className="w-full bg-white py-12 md:py-20 font-khmer">
      {/* 
        max-w-7xl keeps the content centered and constrained on ultra-wide monitors,
        while grid-cols-1 md:grid-cols-2 creates the side-by-side layout 
      */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
        
        {/* Left Promo Code */}
        <div className="flex flex-col items-center justify-center text-center">
          {/* Credit Card Icon */}
          <CreditCard className="w-16 h-16 md:w-20 md:h-20 text-black stroke-[1] mb-6" />
          
          {/* Promo Text */}
          <p className="text-black font-bold text-sm md:text-base tracking-wide">
            <span className="text-green-500 text-lg mr-1">💸</span>
            សន្សំ $6 ប្រើកូដ "1212SAVE6" ចំណាយអស់ $40
            <span className="text-green-500 text-lg ml-1">💸</span>
          </p>
        </div>

        {/* Right Promo Code */}
        <div className="flex flex-col items-center justify-center text-center">
          {/* Credit Card Icon */}
          <CreditCard className="w-16 h-16 md:w-20 md:h-20 text-black stroke-[1] mb-6" />
          
          {/* Promo Text */}
          <p className="text-black font-bold text-sm md:text-base tracking-wide">
            <span className="text-green-500 text-lg mr-1">💸</span>
            សន្សំ $12 ប្រើកូដ "1212SAVE12" ចំណាយអស់ $40
            <span className="text-green-500 text-lg ml-1">💸</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default PromoteCode;